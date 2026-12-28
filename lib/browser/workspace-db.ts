import type { Language } from "@/components/language-selector";
import type { TtsProvider } from "@/lib/tts/types";

export const WORKSPACE_TTL_MS = 48 * 60 * 60 * 1000;

const DB_NAME = "my-voice-lab-workspace";
const DB_VERSION = 1;
const DRAFT_STORE = "drafts";
const GENERATION_STORE = "generations";
const DRAFT_KEY = "current";

export type WorkspaceDraft = {
  id: typeof DRAFT_KEY;
  text: string;
  provider: TtsProvider;
  voiceId: string;
  language: Language;
  speed: number;
  savedAt: number;
};

export type GenerationRecord = {
  id: string;
  text: string;
  provider: TtsProvider;
  providerLabel: string;
  voiceId: string;
  voiceLabel: string;
  language: Language;
  speed: number;
  createdAt: number;
  filename: string;
  audio: Blob;
};

function isAvailable(): boolean {
  return typeof window !== "undefined" && typeof window.indexedDB !== "undefined";
}

function openWorkspaceDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!isAvailable()) {
      reject(new Error("IndexedDB is not available in this browser."));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DRAFT_STORE)) {
        db.createObjectStore(DRAFT_STORE, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(GENERATION_STORE)) {
        const store = db.createObjectStore(GENERATION_STORE, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Unable to open workspace database."));
    request.onblocked = () => reject(new Error("Workspace database is blocked by another tab."));
  });
}

function runTransaction<T>(
  stores: string | string[],
  mode: IDBTransactionMode,
  operation: (transaction: IDBTransaction) => IDBRequest<T>,
): Promise<T> {
  return openWorkspaceDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        let result: T;
        const transaction = db.transaction(stores, mode);
        const request = operation(transaction);
        request.onsuccess = () => {
          result = request.result;
        };
        transaction.oncomplete = () => {
          db.close();
          resolve(result);
        };
        transaction.onerror = () => {
          db.close();
          reject(transaction.error ?? request.error ?? new Error("Workspace database error."));
        };
        transaction.onabort = () => {
          db.close();
          reject(transaction.error ?? new Error("Workspace database transaction aborted."));
        };
      }),
  );
}

export function createGenerationId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export async function saveDraft(
  draft: Omit<WorkspaceDraft, "id" | "savedAt">,
): Promise<void> {
  const record: WorkspaceDraft = { ...draft, id: DRAFT_KEY, savedAt: Date.now() };
  await runTransaction(DRAFT_STORE, "readwrite", (tx) => tx.objectStore(DRAFT_STORE).put(record));
}

export async function loadDraft(): Promise<WorkspaceDraft | null> {
  const draft = await runTransaction<WorkspaceDraft | undefined>(DRAFT_STORE, "readonly", (tx) =>
    tx.objectStore(DRAFT_STORE).get(DRAFT_KEY),
  );
  if (!draft) return null;
  if (Date.now() - draft.savedAt >= WORKSPACE_TTL_MS) {
    await deleteDraft();
    return null;
  }
  return draft;
}

export async function deleteDraft(): Promise<void> {
  await runTransaction(DRAFT_STORE, "readwrite", (tx) =>
    tx.objectStore(DRAFT_STORE).delete(DRAFT_KEY),
  );
}

export async function saveGeneration(record: GenerationRecord): Promise<void> {
  await runTransaction(GENERATION_STORE, "readwrite", (tx) =>
    tx.objectStore(GENERATION_STORE).put(record),
  );
}

export async function listGenerations(): Promise<GenerationRecord[]> {
  const records = await runTransaction<GenerationRecord[]>(GENERATION_STORE, "readonly", (tx) =>
    tx.objectStore(GENERATION_STORE).getAll(),
  );
  return records.sort((a, b) => b.createdAt - a.createdAt);
}

export async function deleteGeneration(id: string): Promise<void> {
  await runTransaction(GENERATION_STORE, "readwrite", (tx) =>
    tx.objectStore(GENERATION_STORE).delete(id),
  );
}

export async function clearGenerations(): Promise<void> {
  await runTransaction(GENERATION_STORE, "readwrite", (tx) =>
    tx.objectStore(GENERATION_STORE).clear(),
  );
}

export async function pruneExpiredWorkspace(now = Date.now()): Promise<number> {
  const cutoff = now - WORKSPACE_TTL_MS;
  const db = await openWorkspaceDb();
  return new Promise<number>((resolve, reject) => {
    let removed = 0;
    const transaction = db.transaction([DRAFT_STORE, GENERATION_STORE], "readwrite");
    const draftStore = transaction.objectStore(DRAFT_STORE);
    const generationStore = transaction.objectStore(GENERATION_STORE);
    const index = generationStore.index("createdAt");

    const draftRequest = draftStore.get(DRAFT_KEY);
    draftRequest.onsuccess = () => {
      const draft = draftRequest.result as WorkspaceDraft | undefined;
      if (draft && draft.savedAt < cutoff) {
        draftStore.delete(DRAFT_KEY);
        removed += 1;
      }
    };

    const cursorRequest = index.openCursor(IDBKeyRange.upperBound(cutoff, true));
    cursorRequest.onsuccess = () => {
      const cursor = cursorRequest.result;
      if (cursor) {
        cursor.delete();
        removed += 1;
        cursor.continue();
      }
    };

    transaction.oncomplete = () => {
      db.close();
      resolve(removed);
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error ?? new Error("Unable to expire old workspace records."));
    };
  });
}
