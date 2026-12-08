# MalliMarket

MalliMarket is a college-assignment demo marketplace connecting farmers and buyers in Udupi and Dakshina Kannada. Farmers can publish local produce listings, and buyers can browse listings and place demo orders.

**GitHub repository:** [https://github.com/thushara-bajimar/MalliMarket](https://github.com/thushara-bajimar/MalliMarket)  
**Live application:** Deployment pending; no verified live URL is available yet.

## Main features

- **Farmer:** dashboard with listing and order insights, create/edit/delete produce listings, view weather forecasts, and manage buyer orders and pre-order requests.
- **Buyer:** browse and filter listings, view product details, place regular orders or simulated pre-order requests, and review order history.
- **Admin:** read-only directory of demo Farmer and Buyer accounts (name, email, and role).
- **Malli Assistant:** Gemini-powered flower listing description help, general flower handling and farming guidance, and marketplace/pricing-factor answers.
- Listings, accounts and orders use browser `localStorage` for this demonstration; they are not shared across browsers or devices.

All prices and marketplace records are demo data, not verified market rates. Pre-orders are simulated, are not legally binding and do not reserve stock. Gemini suggestions are general guidance, not verified prices or a substitute for local agricultural expertise.

## Technologies

- React with Vite and React Router
- Tailwind CSS
- React Context API, hooks, and browser `localStorage`
- Fetch API with Open-Meteo weather service
- Google Gemini API using Google's `@google/genai` SDK, through a server-side Vercel Function
- Oxlint

## Requirements

- Node.js and npm

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local development URL after startup. Its development-only middleware exposes `/api/assistant` and uses the same handler as the Vercel Function.

## Demo accounts and authentication notice

Use the following seeded accounts on the login page:

| Role | Email |
|---|---|
| Farmer | `farmer@mallimarket.com` |
| Buyer | `buyer@mallimarket.com` |
| Admin | `admin@mallimarket.com` |

The shared demo password is `MalliDemo123!`. These are public demo credentials, not private account credentials. Authentication is frontend demo logic only. Accounts and sessions are stored in this browser; this is not secure authentication or server-side role authorization. Do not enter real/reused passwords or sensitive personal information.

## Gemini API key configuration

1. Create a key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Copy `.env.example` to `.env.local` in the project root.
3. Replace the placeholder with your own `GEMINI_API_KEY` value in `.env.local` and restart the development server.

Keep the key private. `.env.local` is ignored by Git, and the key is read only by the server-side assistant function; do not rename it to a `VITE_` variable. The browser posts the question to `/api/assistant`, which calls Gemini and returns the response. The endpoint uses the `@google/genai` SDK and the Gemini Interactions API. Vite's `npm run preview` serves the built frontend only; use the Vercel deployment below to run the API function with a production build.

## Deploy with Vercel

1. Import the GitHub repository above into Vercel.
2. Use the Vite build command `npm run build` and output directory `dist` (or Vercel's detected Vite settings).
3. In the Vercel project settings, add `GEMINI_API_KEY` as a server-side environment variable for the deployment environments you use. Do not add a `VITE_` prefix.
4. Deploy or redeploy. Vercel runs the root `api/assistant.js` as the `/api/assistant` serverless function.

Static-only hosting does not run this serverless function. Configure a compatible serverless function host if not deploying on Vercel. Deployment is still pending; add the resulting verified live URL here after deployment.

## Available scripts

- `npm run dev` — start the development server.
- `npm run build` — create a production build in `dist/`.
- `npm run preview` — preview the production build locally.
- `npm run lint` — run Oxlint.

There is currently no automated test script. Build and lint checks are available; manually verify the demo workflows and API integration before submission.
