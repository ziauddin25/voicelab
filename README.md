# My Voice Lab

Private, single-owner Bangla + English text-to-speech studio powered by
ElevenLabs or Sarvam AI (Bulbul preset voices and native voice cloning).
Password-protected, no server database; drafts and generated MP3s are kept locally in the browser for 48 hours.

## Local setup

Requirements: Node.js 20+, npm, and at least one TTS provider account
(ElevenLabs Free tier and/or a Sarvam AI API key).

```powershell
cd C:\workspace\my-voice-lab
npm install
Copy-Item .env.example .env.local
```

Fill in `.env.local` (gitignored; never commit it and never paste secrets into chat):

| Variable | Purpose |
| --- | --- |
| `ELEVENLABS_API_KEY` | Server-only API key from the ElevenLabs dashboard (TTS + voice listing permissions). Required only for the ElevenLabs provider. |
| `ELEVENLABS_MODEL_ID` | ElevenLabs TTS model ID. Default `eleven_v4` (documents Bengali support). |
| `SARVAM_API_KEY` | Server-only Sarvam AI API key. Required for the Sarvam and Sarvam Custom Voice providers. |
| `SARVAM_MODEL_ID` | Sarvam TTS model ID. Use `bulbul:v4-flash` for the curated voice catalog. |
| `APP_ACCESS_PASSWORD` | Long, unique password for the single owner. |
| `SESSION_SECRET` | Cryptographically random secret, at least 32 bytes. Generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. |

Optional ElevenLabs onboarding CLI: `npx -y @elevenlabs/cli@latest onboard init`
can authorize your account and write `ELEVENLABS_API_KEY` into `.env.local`.

Start:

```powershell
npm run dev
```

Open `http://localhost:3000` and sign in.

## Voice verification (required before generating)

Voice selection is provider-specific. For ElevenLabs, the app does **not**
hardcode voice IDs. On the Free plan, ElevenLabs Voice Library voices cannot
be used through the API. Sarvam uses a small curated Bulbul v4 Flash catalog in
`config/sarvam-voices.ts` with official speaker IDs.

1. For ElevenLabs, sign in and open **Voice Library → ElevenLabs** (shown while
   no verified voices are configured). It lists the minimal, safe voice details
   returned by `GET /v2/voices` for your authenticated key and lets you copy IDs.
2. Add a small number of verified IDs to `config/voices.ts`:
   ```ts
   export const VERIFIED_VOICES: VerifiedVoice[] = [
     { voiceId: "YOUR_VERIFIED_ID", label: "Bangla — Male 01", languages: ["bn"] },
   ];
   ```
   Labels are editorial labels you choose after testing, not claims inferred from
   a name or gender. Use `"Test voice"` / `"Language not verified"` until you
   have confirmed pronunciation.
3. Restart the dev server (or redeploy) so the server-side allowlist updates.
4. Test one short Bangla sentence and one short English sentence for each voice,
   and confirm the credit deduction in your ElevenLabs account. Remove any voice
   that fails or sounds wrong.

`POST /api/tts` accepts only IDs in the selected provider's server-side catalog:
`VERIFIED_VOICES` for ElevenLabs or `SARVAM_VOICES` for Sarvam, and only for the
languages listed on that entry. The two custom providers use runtime voice lists
instead (`public/voice` files for ElevenLabs custom clones, `GET /voices` for
Sarvam Custom Voice). Do not use unauthorized voice IDs or scrape provider
websites.

## Custom voices (local audio files)

The **Custom voice** provider clones local audio samples through ElevenLabs
instant voice cloning. For native Sarvam AI cloning, use **Sarvam Custom Voice**
below.

1. Put audio files (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.flac`) in `public/voice/`.
   They are served at `/voice/<filename>` and listed automatically — no code
   change or restart needed for new files.
2. Select **Custom voice** in the provider dropdown. Each file appears as a
   selectable voice with a playable preview of the original sample.
3. On first generation for a file, the app uploads it to
   `POST /v1/voices/add`, caches the returned `voice_id` in
   `data/custom-voice-clones.json` (gitignored), and reuses it afterwards. If
   the file changes (size/mtime), it is re-cloned automatically.
4. Generation then uses the normal ElevenLabs TTS path with your
   `ELEVENLABS_API_KEY`, `ELEVENLABS_MODEL_ID`, language, and speed settings.

Requirements and notes:

- `ELEVENLABS_API_KEY` is required for generation (not for browsing/previewing
  the file list). Voice cloning consumes ElevenLabs quota on supported plans.
- Cloned voices inherit the configured model's language support — Bengali
  requests still require a Bengali-capable `ELEVENLABS_MODEL_ID`.
- Only use audio you have the right to clone.

## Sarvam Custom Voice (native voice cloning)

The **Sarvam Custom Voice** provider uses Sarvam AI's Instant Voice Cloning API
(beta) with the server-side `SARVAM_API_KEY`. Sarvam Bulbul preset voices
(**Sarvam AI**) and the ElevenLabs **Custom voice** provider are unchanged.

1. Select **Sarvam Custom Voice** and open **Custom Voice Manager**.
2. Upload a clean 10–15 second, single-speaker reference clip (at least 5
   seconds; 50 MB max). Supported formats: WAV (recommended), MP3, M4A/AAC,
   FLAC, OPUS, OGG (Opus), AAC, MULAW, ALAW and LINEAR16. The upload must carry
   an audio content type; Sarvam rejects `application/octet-stream` and M4A
   containers may be rejected even though AAC is supported.
3. Enter a voice name (1–100 characters), choose the reference language
   (`bn-IN` or `en-IN`), and confirm the consent checkbox. Consent is enforced
   on the server. Clone only your own voice or one you have explicit permission
   to clone; see Sarvam's commercial licensing terms.
4. `POST /voices/create` sends multipart fields `file`, `name` and `language`
   (never `consent`, which is Studio-only and rejected by the API). The returned
   `voice_id` and metadata are stored locally in `data/sarvam-custom-voices.json`
   (gitignored).
5. Saved voices are fetched live from `GET /voices` and merged with local
   metadata. You can select, preview (reference audio or a short MP3 sample),
   delete via `DELETE /voices/delete/{voice_id}`, and set a local display name.
   Sarvam does **not** expose a rename endpoint; Rename changes only the local
   label.
6. Generation calls `POST /voices/clone` with the saved `voice_id`, `text`,
   `language_code` (`bn-IN`/`en-IN`), `pace`, and `output_audio_codec=mp3`.
   Clones are cross-lingual, so a saved voice can speak Bengali and English
   regardless of the reference clip's language. Results play and download as MP3.

Requirements and limits:

- Voice cloning is billed per character of generated text against Sarvam's
  `text_to_speech_voice_cloning` API; creating or deleting a voice may also
  affect quota/credits. `402`, `403 TIER_LIMIT_REACHED` (50 saved voices on
  Starter), `422 VALIDATION_FAILED` (audio quality checks), `400` (unsupported
  file/codec) and `429` errors are surfaced with actionable messages.
- `POST /voices/clone` accepts at most **1000 characters** per request. This
  provider enforces that limit in the script editor and API; the other
  providers still allow up to 2500 characters.
- Voices created in Content Studio under the same Sarvam organisation also
  appear in `GET /voices` and can be used, but only voices created here have a
  local metadata entry to rename, and no consent confirmation is recorded for
  them.
- No API key is sent to the browser; all Sarvam requests, including preview
  audio proxying, run server-side.

## Voice Studio and local persistence

The premium dark Voice Studio layout uses a deep black and neon lime palette
(`#080B08`, `#0B0F0A` sidebar, `#C5F747` accent). It has a collapsible sidebar
for **Text to Speech**, **Custom Voices**, **Voice Library**, **Generation
History**, and **Settings**, plus a top navigation bar with a sidebar toggle,
current workspace title, provider indicator, and session menu.

The **Text to Speech** workspace is a two-column desktop layout: the left column
holds the script editor, language/provider/voice selectors, voice preview,
supported generation settings, Clear text, and Generate Speech; the right column
is **Recent Results**, listing generated MP3s with script preview, provider,
voice, language, timestamp, a decorative waveform-inspired audio player
(play/pause, progress, current/total time, volume, MP3 download), and delete.
On tablet it remains a responsive two-column layout; on mobile the sidebar
becomes a compact drawer and results stack below the editor.

Previously, scripts and generated MP3 object URLs lived only in React state, so
refreshing the page lost the draft and all generated audio. Server-side JSON files
under `data/` are gitignored and not available on serverless deployments.

Persistence is now browser-side:

- IndexedDB (`my-voice-lab-workspace`) stores the current draft
  (`text`, `provider`, `voiceId`, `language`, `speed`) and generated MP3 `Blob`s.
  Edits autosave after a short debounce and show `Saving…` / `Saved`.
- Object URLs are recreated from stored Blobs on load and revoked when history
  entries are deleted or cleared. Changing the script, provider, voice, language,
  or speed no longer discards previous generations.
- Drafts and generated audio expire automatically after **48 hours** on load and
  via a periodic cleanup. **Saved custom voices, voice IDs, provider
  configurations, and API keys are never removed by this cleanup.**
- `localStorage` is used only for lightweight preferences (active view, player
  volume, sidebar collapsed state). Logout does not clear local workspace data.

Limitations: data is confined to the current browser profile and device; private
browsing or clearing site data removes it, and storage quota errors are reported
in the UI.

## Model and speed notes

- `ELEVENLABS_MODEL_ID` defaults to `eleven_v4`, which supports Bengali (`bn`)
  and English (`en`). Bengali requests are rejected if the configured model is
  not in the documented Bengali-capable set; the app does not silently switch
  models. If your account cannot access `eleven_v4`, change the env var to a
  permitted Bengali-capable model (for example `eleven_v4_turbo`) or check your
  API key permissions.
- Eleven v4 does **not** apply `voice_settings.speed`. Speed control is shown
  only for models that support it; the range is `0.75`–`1.20` (within the
  documented supported range).
- MP3 output uses `output_format=mp3_44100_128` (supported on Free). Higher
  bitrates/formats require paid tiers.
- Sarvam uses `SARVAM_MODEL_ID=bulbul:v4-flash`, `bn-IN`/`en-IN` language codes,
  MP3 output, and official `pace` values from `0.5`–`2.0`.
- Upstream errors are mapped to safe messages; generation is never retried
  automatically because retries consume credits.

## Free-tier limits

- Free API usage is limited: **10,000 characters/month** on Eleven v4, v3 and
  Multilingual v2; **20,000 characters/month** on Turbo/Flash-class models.
  Exact deductions depend on model and plan — verify in your ElevenLabs account.
- Voice Library voices are **not** available via the API on Free.
- Free is for personal, non-commercial use and may require ElevenLabs
  attribution under its current terms.
- Generation is not unlimited and consumes your provider quota.
- Sarvam AI has its own account quota/credits; check your Sarvam dashboard for
  the current balance and limits. Voice cloning (beta) is billed per character
  of generated text and Starter includes 50 saved voices per organisation.

References:
- https://elevenlabs.io/pricing/api
- https://elevenlabs.io/docs/overview/models
- https://elevenlabs.io/docs/overview/capabilities/text-to-speech
- https://elevenlabs.io/docs/api-reference/text-to-speech/convert
- https://elevenlabs.io/docs/api-reference/voices/search
- https://docs.sarvam.ai/api-reference/text-to-speech/convert
- https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/voices
- https://www.sarvam.ai/voice-cloning
- https://docs.sarvam.ai/api/api-guides-tutorials/voice-cloning/overview
- https://docs.sarvam.ai/api-reference/voice-cloning/create-voice
- https://docs.sarvam.ai/api-reference/voice-cloning/clone
- https://docs.sarvam.ai/api-reference/voice-cloning/list-voices
- https://docs.sarvam.ai/api-reference/voice-cloning/get-voice
- https://docs.sarvam.ai/api-reference/voice-cloning/delete-voice

## Security and privacy

- `APP_ACCESS_PASSWORD`, `SESSION_SECRET`, and provider API keys never reach
  the browser. All ElevenLabs and Sarvam requests are made server-side.
- Login compares passwords with a timing-safe SHA-256 digest comparison and
  issues an HMAC-SHA256 signed session cookie (`HttpOnly`, `Secure` in
  production, `SameSite=Strict`, `Path=/`, 7-day expiry, server-side signature
  and expiry verification).
- Every private page and API route verifies the session; unauthenticated API
  requests receive `401`.
- In-memory rate limits throttle login (`8 / 10 min`) and generation
  (`20 / min`) per IP. On serverless cold starts these counters reset; the
  password and signed cookie remain the primary gate.
- Private pages, API responses and generated audio use `Cache-Control: no-store`;
  `app/robots.ts` sets `noindex`. `noindex` is not a security boundary.
- No password, API key, script text, or audio is logged. There is no server-side
  database or history; browser-local drafts and generated MP3s stay on your
  device and expire after 48 hours.

## Verify before deployment

```powershell
npm run lint
npx tsc --noEmit
npm run build
```

Smoke checks locally:

1. Unauthenticated `/` redirects to `/login`; `/api/voices` and `/api/tts` return `401`.
2. Wrong password is rejected; correct password sets the session cookie.
3. With a session, invalid/oversized text, unsupported language, and unapproved
   voice ID are rejected.
4. With verified voices and a real API key, generate short Bangla and English
   samples, play them, and download the MP3.
5. Refresh the page: the script, provider, voice, settings, and generated MP3s
   restore; play a restored MP3 from Studio and from Generation History.
6. Logout clears the cookie.

## Private deployment (Vercel)

1. Push the repository **without `.env.local`** to a private Git repository.
2. Import into Vercel and set the environment variables above in Project
   Settings (at minimum `APP_ACCESS_PASSWORD` and `SESSION_SECRET`, plus the
   provider keys you intend to use).
3. Deploy and test in an incognito browser: login gate, API endpoints without
   cookies, and one short Bangla + English generation.
4. Confirm no API key appears in client bundles or browser network responses.

A deployment URL is still reachable on the internet; "private" means protected
by authentication, not invisible. For stronger protection, place a host-level
access gate (for example Cloudflare Access) in front of the app, and use HTTPS.
Check your host's request-duration limits before relying on serverless TTS; keep
input lengths conservative.
