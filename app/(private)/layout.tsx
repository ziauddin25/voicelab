import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isAuthenticated } from "@/lib/auth/session";
import { getConfigurationStatus } from "@/lib/config/env";

export const instant = false;

export default async function PrivateLayout({ children }: { children: ReactNode }) {
  await connection();
  if (!(await isAuthenticated())) {
    redirect("/login");
  }

  const config = getConfigurationStatus();
  if (!config.ok) {
    return (
      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <h1 className="text-2xl font-semibold tracking-tight">My Voice Lab</h1>
          <p className="mt-4 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
            {config.message}
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
