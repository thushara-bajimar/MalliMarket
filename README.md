# MalliMarket

MalliMarket is built with React, Vite, Tailwind CSS v4 and React Router, with a serverless Gemini-powered farming assistant.

## Requirements

- Node.js and npm

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local development URL after startup. Its development-only middleware exposes the assistant function at `/api/assistant`, using the same handler deployed on Vercel.

## Gemini AI assistant setup

1. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` to your key. Keep the key private; `.env*` files are ignored by Git (except `.env.example`). Restart Vite after changing environment variables.
3. Ask the assistant a question or request a draft listing description. The browser sends only the question to `/api/assistant`; the server function calls Gemini and returns the answer.

For deployment, deploy the Vite app to Vercel. The root `api/assistant.js` file is a Vercel Node.js Function. Set `GEMINI_API_KEY` in the Vercel project's server-side environment variables for each required environment, then redeploy. The key is never a `VITE_` variable and is not included in frontend assets or browser requests. Other static-only hosts do not execute this function; use a host that supports serverless Node.js functions or configure a compatible external function before deploying there.

The function uses Google's official `@google/genai` SDK and the Interactions API with the currently supported `gemini-4-hydrogen` model. AI suggestions are general guidance, not verified market prices or a substitute for local agricultural expertise.

## Available scripts

- `npm run dev` — start the development server.
- `npm run build` — create a production build in `dist/`.
- `npm run preview` — preview the production build locally.
- `npm run lint` — run Oxlint.

## Current scope

The assistant can answer general farming and marketplace questions through Gemini, while account-specific listing and order summaries continue to use local demo data in the browser.
