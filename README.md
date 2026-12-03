# DevOps CV

Personal CV website with an AI chat assistant that answers recruiters' questions about me.

- **Backend:** Node.js + Express (`app.js`, `server.js`)
- **AI:** Google Gemini API (`@google/genai`), answers only from `profile.md`
- **Hosting:** Render, defined as code in `render.yaml`
- **CI:** GitHub Actions (`.github/workflows/ci.yml`) runs tests + a health-check smoke test;
  Render only deploys commits whose checks pass

## Run locally

```powershell
npm install
$env:GEMINI_API_KEY = "your-key"   # from https://aistudio.google.com/apikey
npm run dev
```

Open http://localhost:3000.

## Test

```powershell
npm test
```

## Deploy

1. Push to GitHub.
2. Render → **New → Blueprint** → select this repo.
3. Enter `GEMINI_API_KEY` when prompted.

Every push to `main` that passes CI redeploys automatically.

## Editing the CV

- `public/index.html`: the visible CV page
- `profile.md`: what the chat assistant knows (public, don't put private info here)
