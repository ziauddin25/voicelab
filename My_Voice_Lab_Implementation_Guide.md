# My Voice Lab --- Project Architecture & AI Agent Implementation Guide

**Project:** My Voice Lab\
**Purpose:** A private, single-owner Bangla + English text-to-speech
studio powered by ElevenLabs.\
**Owner:** Personal use only.\
**Hosting:** Private online deployment (password-protected).\
**Budget:** ElevenLabs Free tier; no paid services should be assumed.

------------------------------------------------------------------------

## 1. Product goal

Build a small, reliable web app where the owner can:

1.  Choose Bangla or English.
2.  Choose from a small, curated list of voices that are actually
    available to the owner's ElevenLabs API key.
3.  Enter or paste text.
4.  Adjust speaking speed and supported voice settings.
5.  Generate speech.
6.  Listen to the result in the browser.
7.  Download the generated audio as MP3.

This is a personal tool, not a public SaaS product.

### Explicitly out of scope

Do not build: - Public registration, user accounts, roles, teams, or
multi-tenancy. - Subscription, billing, payment, or usage plans. - Admin
dashboard or analytics dashboard. - Database, ORM, or migrations. -
Voice cloning, voice uploads, or custom voice training. - Chatbot,
speech-to-text, dubbing, translation, or audio editing. - Public voice
marketplace. - Job queues, Redis, background workers, or complex
storage. - Unrequested features.

Keep the UI compact and the architecture easy to maintain.

------------------------------------------------------------------------

## 2. Important ElevenLabs Free-tier constraints

Before implementation, verify the current limits in the owner's
ElevenLabs account and official pricing/docs.

-   Free API usage is limited. Current published API pricing lists
    **10,000 characters/credits per month for standard models** and
    **20,000 for Turbo-class models**; exact credit deduction depends on
    model and plan.
-   Free plan access to API voices is restricted: **Voice Library voices
    are not available through the API on Free**. Do not assume every
    voice visible on the ElevenLabs website can be used by this app.
-   Use only voice IDs returned by the authenticated account's API and
    confirmed usable on the Free plan. If the API returns only a limited
    set, show only those.
-   Bengali is supported by ElevenLabs' newer v4 model family. Do not
    assume older Multilingual v2 supports Bengali; verify with a real
    Bangla test.
-   Free plan is intended for personal, non-commercial use and requires
    ElevenLabs attribution under its current terms. Do not use generated
    audio commercially unless the account's licence permits it.
-   Never claim that the app provides unlimited free generation. Display
    a clear note that generation consumes the owner's ElevenLabs quota.
-   Never scrape or automate the ElevenLabs website to bypass API or
    plan restrictions.

Official references: - Pricing: https://elevenlabs.io/pricing/api - TTS
overview and supported languages:
https://elevenlabs.io/docs/overview/capabilities/text-to-speech - API
quickstart:
https://elevenlabs.io/docs/eleven-api/guides/cookbooks/text-to-speech -
General pricing: https://elevenlabs.io/pricing

**Model strategy:** Make the model ID configurable through
`ELEVENLABS_MODEL_ID`. Start with a current v4 model documented as
supporting Bengali (for example `eleven_v4` if enabled for the account).
If the account does not permit it, show a useful configuration error and
let the owner change the env var. Do not silently switch to a model that
does not support Bengali.

------------------------------------------------------------------------

## 3. Recommended stack

Use the owner's familiar Windows + VS Code + PowerShell workflow.

-   Next.js App Router (use the existing installed stable version;
    compatible with Next.js 16).
-   TypeScript.
-   Tailwind CSS.
-   React.
-   Official ElevenLabs REST API through server-side `fetch`.
-   Zod for request validation.
-   No database.
-   No client-side ElevenLabs SDK/API key.
-   Deploy to Vercel or another Node-compatible host with environment
    variables.

Use `pnpm` only if it is already working in the project environment.
Otherwise use `npm`; do not waste time fighting a blocked package
manager.

------------------------------------------------------------------------

## 4. High-level architecture

``` text
Browser
  |
  | HTTPS + password-protected session
  v
Next.js App
  |
  +-- UI: language, voice, script, settings, player, download
  |
  +-- POST /api/tts
  |      1. Verify private app session
  |      2. Validate text, voice ID, language and settings
  |      3. Enforce per-request length limit
  |      4. Call ElevenLabs API from server only
  |      5. Return audio/mpeg bytes to browser
  |
  +-- GET /api/voices
  |      1. Verify private app session
  |      2. Fetch usable voices from ElevenLabs API
  |      3. Return a safe, minimal voice list
  |
  +-- POST /api/auth/login
  |      1. Compare password securely
  |      2. Set signed, HttpOnly session cookie
  |
  +-- POST /api/auth/logout
         1. Clear session cookie

Server environment:
  ELEVENLABS_API_KEY
  ELEVENLABS_MODEL_ID
  APP_ACCESS_PASSWORD
  SESSION_SECRET
```

No database or persistent audio storage is required for the MVP. Audio
can be returned as a response and held temporarily in browser memory as
a Blob URL. Revoke old Blob URLs when replacing audio or leaving the
page.

------------------------------------------------------------------------

## 5. Private access and security

The deployed app must not be publicly usable by strangers.

Implement a simple single-owner password gate: - `APP_ACCESS_PASSWORD`:
long, unique password. - `SESSION_SECRET`: cryptographically random
secret, at least 32 bytes. - Login endpoint compares the submitted
password on the server. - On success, issue a signed session cookie. -
Cookie flags: `HttpOnly`, `Secure` in production, `SameSite=Strict`,
`Path=/`. - Keep the session short-lived (for example 7 days) and verify
signature and expiry server-side. - Do not store the raw password in a
cookie or localStorage. - Do not expose the password or session secret
to client components. - Protect **every** private page and every API
route. Hiding the UI is not enough. - Add basic login throttling or a
small in-memory rate limit where supported. Document that in-memory
limits reset on serverless cold starts; the password remains the primary
gate. - Avoid logging passwords, API keys, full text scripts, or
generated audio. - Set `Cache-Control: no-store` on private pages and
audio/API responses. - Use HTTPS in deployment. - Add `robots` metadata
to discourage indexing, but do not treat `noindex` as security. - Do not
add public share links.

For a serverless deployment, do not pretend a process-memory session
store is durable. Use a stateless signed cookie or a host-level access
gate. If implementing signed cookies, use Node's `crypto` HMAC with
constant-time signature comparison and validate expiry.

------------------------------------------------------------------------

## 6. Environment variables

Create `.env.example` with placeholders only:

``` env
ELEVENLABS_API_KEY=
ELEVENLABS_MODEL_ID=eleven_v4
APP_ACCESS_PASSWORD=
SESSION_SECRET=
```

Rules: - `.env.local` must be gitignored. - Never put secrets in
`NEXT_PUBLIC_*`. - Never print secrets in logs or agent output. - Never
commit `.env.local`. - Add a startup/configuration check that reports
which variable is missing without printing its value.

------------------------------------------------------------------------

## 7. API design

### `GET /api/voices`

Purpose: Return voices available to the authenticated API key.

Server calls the ElevenLabs voices endpoint using the API key.
Filter/map the result to only the fields the UI needs: - `voice_id` -
`name` - `category` (if present) - `labels` (if present) - optional
preview URL only if the API supplies a valid preview and it is permitted
for this use

Do not expose API key, owner/account details, or raw upstream response.

Voice filtering: - Provide a language selector in the UI. - Do not infer
Bengali support from a voice's gender or name. - If ElevenLabs metadata
does not reliably identify language/accent, show the voice as "Test
voice" or "Language not verified" rather than falsely labelling it
Bangla/English. - Keep a small owner-editable allowlist in a server-side
config file, mapping voice IDs to labels and language tags only after
the owner tests them. - The app should gracefully handle zero available
voices and explain that Free API voice restrictions may apply.

### `POST /api/tts`

Request JSON:

``` json
{
  "text": "Text to speak",
  "voiceId": "VOICE_ID_FROM_ALLOWED_LIST",
  "language": "bn",
  "speed": 1
}
```

Validation: - Require a non-empty trimmed text string. - Set a
conservative maximum input length (initially 2,500 characters; make
configurable). - Accept only voice IDs in the server-side allowlist /
verified voice catalogue. - `language` must be `bn` or `en`. - `speed`
must be within the supported range and clamped/validated (initial UI
range 0.75--1.25). - Reject malformed JSON and invalid values with clear
status codes. - Do not accept arbitrary upstream URLs or arbitrary model
IDs from the browser.

Server behavior: 1. Verify the private session. 2. Validate request
using Zod. 3. Resolve voice ID against server-side permitted voices. 4.
Call ElevenLabs `text-to-speech` endpoint using server-side
`ELEVENLABS_API_KEY`. 5. Send `xi-api-key` header only from the server.
6. Set the chosen model ID from server configuration. 7. Request MP3
output format supported by the account/model. 8. Return the audio bytes
with `Content-Type: audio/mpeg`, `Cache-Control: no-store`, and a safe
`Content-Disposition`. 9. Handle upstream errors without returning
secrets or internal stack traces.

Use official docs to confirm the current endpoint, request fields,
supported model IDs, voice settings, and output format before coding. Do
not invent undocumented parameters.

### Upstream error handling

Map errors to safe user-facing messages: - 401/403: API key invalid or
model/voice not available. - 402 or quota/credit error: monthly quota
exhausted or plan restriction. - 429: too many requests; ask the owner
to wait. - 5xx/network: ElevenLabs temporarily unavailable; retry
later. - Invalid voice: remove it from the allowlist and re-check
account access.

Do not automatically retry generation; retries can consume credits. A
manual retry button is enough.

------------------------------------------------------------------------

## 8. UI requirements

Design direction: - Premium but minimal studio. - Warm off-white or dark
neutral background; one restrained accent colour. - Responsive desktop
and mobile layout. - No marketing landing page. Open directly to the
tool after login. - Clear labels and generous text editor space. -
Bangla-first interface labels are acceptable; support English text
input.

Main screen components: 1. Header: `My Voice Lab` and Logout. 2.
Language tabs: বাংলা / English. 3. Voice selector: only verified
available voices. 4. Optional voice preview if a valid preview audio is
available. 5. Large script textarea. 6. Character counter. 7. Speaking
speed control. 8. Generate button with loading state. 9. Audio player
after generation. 10. Download MP3 button. 11. Small quota/plan notice:
"Generation uses your ElevenLabs monthly credits." 12. Error and empty
states.

Behavior: - Disable Generate when text is empty or generation is
running. - Prevent accidental double submission. - Show a clear loading
indicator. - Keep entered text if generation fails. - On success, show
native audio controls and Download MP3. - Download filename should be
safe and generic, e.g. `my-voice-lab-2026-12-28.mp3`; do not put the
full script in the filename. - When the user changes voice or script, do
not pretend the old audio matches the new settings. - Clear/revoke old
Blob URL when new audio replaces it. - Do not store scripts or audio in
a database. - Do not add history unless requested later.

------------------------------------------------------------------------

## 9. Suggested project structure

``` text
my-voice-lab/
├── app/
│   ├── (private)/
│   │   ├── page.tsx
│   │   └── layout.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   └── logout/route.ts
│   │   ├── voices/route.ts
│   │   └── tts/route.ts
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── voice-lab.tsx
│   ├── language-selector.tsx
│   ├── voice-selector.tsx
│   ├── script-editor.tsx
│   ├── audio-result.tsx
│   └── ui/
├── lib/
│   ├── auth/
│   │   ├── session.ts
│   │   └── password.ts
│   ├── elevenlabs/
│   │   ├── client.ts
│   │   ├── voices.ts
│   │   └── config.ts
│   ├── validation/
│   │   └── tts.ts
│   └── security/
│       └── rate-limit.ts
├── config/
│   └── voices.ts
├── public/
├── .env.example
├── .gitignore
├── README.md
└── package.json
```

Adjust structure to the current Next.js conventions. Do not create empty
abstractions merely to match this tree.

------------------------------------------------------------------------

## 10. Windows / PowerShell setup

From PowerShell:

``` powershell
cd C:\workspace
npx create-next-app@latest my-voice-lab --typescript --tailwind --eslint --app --src-dir=false --import-alias "@/*"
cd my-voice-lab
npm install zod
```

If the current `create-next-app` CLI asks interactive questions,
choose: - TypeScript: Yes - ESLint: Yes - Tailwind CSS: Yes - App
Router: Yes - `src/` directory: No (or adapt paths if Yes) - Import
alias: `@/*`

Create `.env.local` manually and add the four environment variables. Get
the API key from the ElevenLabs account dashboard. Never paste the key
into the AI agent chat; add it directly to `.env.local` or use the
official ElevenLabs onboarding CLI flow.

Start development:

``` powershell
npm run dev
```

Open `http://localhost:3000`.

Before deployment:

``` powershell
npm run lint
npx tsc --noEmit
npm run build
```

Use the scripts actually present in `package.json`; if the project uses
different lint commands, adapt rather than inventing scripts.

------------------------------------------------------------------------

## 11. ElevenLabs onboarding

The official documentation provides an agent-assisted onboarding flow:

``` powershell
npx -y @elevenlabs/cli@latest onboard init
```

This can open a browser for account authorization and save the API key
into the project's environment file. Review the result and verify
`.env.local` is ignored by Git.

Alternatively: 1. Sign in to ElevenLabs. 2. Create an API key with only
the permissions needed for TTS and voice listing, if granular
permissions are available. 3. Put it in `.env.local` as
`ELEVENLABS_API_KEY`. 4. Confirm the key is never exposed to browser
code.

Test: - One short Bangla sentence. - One short English sentence. - Each
voice the owner intends to keep. - Confirm actual language pronunciation
and voice availability. - Confirm the API request consumes the expected
credits.

Do not make the app's first test a long script.

------------------------------------------------------------------------

## 12. Voice selection policy

Do not hardcode made-up voice IDs or promise a fixed number of Bangla
male/female voices.

Implementation should: 1. Fetch available voices from the authenticated
account. 2. Present only voices that are actually usable through the API
on the current plan. 3. Let the owner test them with a short sample. 4.
Store the selected, verified voice IDs in a server-side
allowlist/config. 5. Give each voice a manually chosen label such as: -
Bangla --- Male 01 - Bangla --- Female 01 - English --- Male 01 -
English --- Female 01

These labels are editorial labels, not claims inferred from a name. If
the Free plan exposes too few API voices, explain the limitation. Do not
work around it by scraping the web app or using unauthorized voice IDs.

------------------------------------------------------------------------

## 13. Testing checklist

### Authentication

-   Unauthenticated visitor is redirected to login.
-   Direct calls to `/api/tts` and `/api/voices` without a session are
    rejected.
-   Wrong password is rejected.
-   Session expires.
-   Logout clears the cookie.
-   Secrets never appear in browser source, network response, or logs.

### Text-to-speech

-   Empty text rejected.
-   Oversized text rejected.
-   Unsupported language rejected.
-   Unapproved voice ID rejected.
-   Bangla generation works with a verified voice/model.
-   English generation works with a verified voice/model.
-   Audio response is playable.
-   Downloaded MP3 opens correctly.
-   Quota and rate-limit errors are clear.
-   Failed generation does not erase the user's script.
-   Double-click does not trigger duplicate generation.

### Privacy

-   No public registration.
-   No database or script history.
-   No public audio URLs.
-   No sensitive text in logs.
-   API responses use `no-store`.

### Quality

-   Responsive at mobile and desktop widths.
-   Keyboard accessible.
-   Loading, empty, success, and error states work.
-   Bangla Unicode text remains intact.
-   Audio Blob URLs are revoked when no longer needed.

------------------------------------------------------------------------

## 14. Deployment --- private online app

Recommended: Vercel, if the project is compatible with its current
runtime and limits.

1.  Create a private Git repository.
2.  Push code without `.env.local`.
3.  Import the repository into Vercel.
4.  Add these environment variables in Vercel Project Settings:
    -   `ELEVENLABS_API_KEY`
    -   `ELEVENLABS_MODEL_ID`
    -   `APP_ACCESS_PASSWORD`
    -   `SESSION_SECRET`
5.  Deploy.
6.  Test the login gate in a private/incognito browser.
7.  Test API endpoints without cookies; they must reject requests.
8.  Test one short Bangla and English generation.
9.  Confirm no API key appears in client bundles or browser network
    requests.

A deployment URL is still reachable on the internet; "private" means
protected by authentication, not invisible. For stronger protection, use
a host-level access-control product (for example Cloudflare Access) in
front of the app. Do not rely on an obscure URL.

Check current hosting terms and request-duration limits before relying
on a serverless deployment for long audio generation. Keep input length
conservative.

------------------------------------------------------------------------

## 15. AI coding agent --- master implementation prompt

Copy everything inside the prompt below into Cline / Cursor / Claude
Code / another coding agent after opening the project folder.

------------------------------------------------------------------------

### MASTER PROMPT

You are a senior full-stack engineer. Build **My Voice Lab**, a minimal,
private, single-owner Bangla and English text-to-speech web app using
ElevenLabs.

#### User goal

The owner wants to enter Bangla or English text, select a verified
voice, generate speech, listen to it, and download MP3. The app is for
personal use only and must be password-protected when deployed online.

#### Non-negotiable constraints

-   Use Next.js App Router + TypeScript + Tailwind.
-   Use ElevenLabs API from server-side code only.
-   Never expose `ELEVENLABS_API_KEY`, `APP_ACCESS_PASSWORD`, or
    `SESSION_SECRET` to the browser.
-   Free plan only. Respect all API plan and voice restrictions.
-   Do not claim unlimited use.
-   Do not hardcode imaginary voice IDs.
-   Do not scrape ElevenLabs or bypass plan restrictions.
-   No database, ORM, Redis, payments, user registration, teams, admin
    dashboard, analytics, history, voice cloning, or unrelated features.
-   Do not deploy, push, merge, or change external account settings
    without the owner's explicit approval.
-   Do not overwrite existing user files without inspecting them first.

#### Workflow

1.  Inspect the repository, package.json, installed Next.js version,
    existing routes, and project conventions.
2.  Before editing, report a short implementation plan and any important
    compatibility concerns.
3.  Implement in small, reviewable phases.
4.  Use official current ElevenLabs documentation to verify endpoint,
    model IDs, supported Bangla language, voice listing, output formats,
    and Free plan limitations.
5.  If the API key is missing, create `.env.example` and explain how the
    owner can add `.env.local`. Never ask the owner to paste the secret
    into chat.
6.  Do not invent voice IDs. Build a voice discovery/test flow and let
    the owner configure verified IDs in a server-side allowlist.
7.  Run lint, TypeScript checks, tests if present, and production build.
8.  Report exactly what passed, what failed, and what requires the
    owner's API key or manual verification.

#### Required features

-   Single-owner password login for private deployment.
-   Signed, expiring, HttpOnly session cookie.
-   Protect every private page and API endpoint.
-   Bangla and English language selection.
-   Voice selector populated from verified API-available voices.
-   Large text input with character count.
-   Speaking speed setting, within documented supported limits.
-   Generate button, loading state, safe error messages.
-   Audio playback and MP3 download.
-   Preserve script after failures.
-   Clear/revoke old browser Blob URLs.
-   No persistent script/audio history.
-   `Cache-Control: no-store` for private and generated audio responses.

#### Security requirements

-   Secrets only in server environment.
-   Validate all input server-side with Zod.
-   Restrict voice IDs to a server-side allowlist.
-   Restrict language to `bn` or `en`.
-   Enforce a conservative text-length limit.
-   Do not accept model IDs or arbitrary upstream URLs from the client.
-   Use constant-time comparison for password/session signatures where
    appropriate.
-   Set Secure cookies in production, HttpOnly, SameSite=Strict, Path=/,
    and an expiry.
-   Avoid logging user scripts, credentials, or audio.
-   Return safe errors; never leak upstream secrets or stack traces.
-   Add basic rate limiting where compatible with the host; document
    serverless limitations.

#### ElevenLabs integration

-   Use the official REST API or official TypeScript SDK.
-   Keep model ID in `ELEVENLABS_MODEL_ID`.
-   Verify Bengali support for the selected model before claiming it
    works.
-   Query the account's available voices and use only voices permitted
    by the current Free API plan.
-   Free plan may not permit Voice Library voices through the API.
    Handle this honestly and show a helpful message if no suitable voice
    is available.
-   Do not assume older Multilingual v2 supports Bengali.
-   Request MP3 output in a format supported by the selected model and
    account.
-   Avoid automatic retries that may consume credits.
-   Handle authentication, quota, rate-limit, invalid-voice, and
    upstream errors.

#### Design

Create a premium, simple studio UI: - Minimal header with app name and
logout. - Bangla / English tabs. - Clear voice selector. - Optional
preview only when a valid preview exists. - Large text editor. -
Character count. - Speed control. - Generate button. - Native audio
player. - Download MP3. - Small notice that generation consumes monthly
ElevenLabs credits. - Responsive desktop/mobile design. - No marketing
homepage or unnecessary dashboard.

#### Acceptance criteria

The work is complete only when: 1. Login works. 2. Private routes and
APIs reject unauthenticated requests. 3. API key is never present in
client bundles or browser responses. 4. A verified Bangla voice
generates playable audio, or the app clearly reports the exact
account/model/plan restriction preventing it. 5. A verified English
voice generates playable audio. 6. MP3 download works. 7. Invalid and
oversized inputs are rejected. 8. Quota/rate-limit errors are
understandable. 9. Lint, type-check, and production build pass. 10.
README explains local setup, env vars, voice verification, free-tier
limits, and private deployment.

Start by inspecting the project. Do not begin deployment or any external
publishing action.

### END MASTER PROMPT

------------------------------------------------------------------------

## 16. Definition of done

The MVP is finished when you can: - Open your private URL. - Log in with
your own password. - Select a verified Bangla or English voice. - Paste
text. - Generate audio within your Free quota. - Play and download
MP3. - Log out. - Confirm that an unauthenticated visitor cannot use the
app or its API.

Anything beyond this list should wait until the MVP is stable.
