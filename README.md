<div align="center">

# MalliMarket 🌱

### Growing Together. Selling Smarter.

**A local produce marketplace connecting farmers and buyers across Udupi and Dakshina Kannada, Karnataka.**

[Explore the repository](https://github.com/thushara-bajimar/MalliMarket) · [Run it locally](#getting-started) · [See screenshots](#screenshots)

</div>

---

## About

MalliMarket is a full-stack-style demonstration marketplace for local growers and produce buyers. Farmers can share available or upcoming harvests, while buyers can discover produce, compare indicative prices, and submit demo orders or future-harvest requests.

The project is designed as a college assignment/demo. It is not a live trading platform: listings and prices are sample data, authentication is client-side, and pre-orders do not reserve produce or create binding agreements.

## Screenshots

### Home

![MalliMarket home page](public/mallimarket-home.png)

### Marketplace

![MalliMarket marketplace with filters and sample listings](public/mallimarket-marketplace.png)

## Features

### Farmer experience

- Create, edit, and remove produce listings, including upcoming harvests.
- Review listing and order information from a farmer dashboard.
- Manage buyer orders and simulated pre-order requests.
- View weather forecasts for planning.

### Buyer experience

- Browse and search listings; filter by category, district, and price; sort by price or recency.
- View product details, indicative prices, quantities, and expected availability.
- Place demo orders or submit simulated future-harvest requests.
- Review order history from buyer pages.

### Other functionality

- **Malli Assistant:** optional Gemini-powered help with listing copy, flower handling, farming questions, and factors that influence prices.
- **Admin view:** read-only directory of demo accounts and roles.
- **Local persistence:** demo accounts, listings, orders, and sessions are stored in browser `localStorage` and are not synchronized between devices.
- **Weather data:** weather information is retrieved from Open-Meteo.

## Tech stack

| Area | Technology |
| --- | --- |
| UI | React 19, JavaScript, Tailwind CSS 4 |
| Build tooling | Vite 8 |
| Routing | React Router 7 |
| State and persistence | React Context, hooks, browser `localStorage` |
| Assistant | Google Gemini API via `@google/genai` and a server-side API handler |
| Weather | Open-Meteo API |
| Linting | Oxlint |

## Getting started

### Prerequisites

- Node.js (current LTS recommended) and npm
- A Gemini API key if you want to use Malli Assistant

### Install and run

```bash
git clone https://github.com/thushara-bajimar/MalliMarket.git
cd MalliMarket
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). The Vite development server includes a local `/api/assistant` middleware for the assistant endpoint.

### Configure the AI assistant (optional)

1. Create an API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Copy `.env.example` to `.env.local` in the project root.
3. Set `GEMINI_API_KEY` in `.env.local`, then restart the development server.

Keep the key private. `.env.local` is ignored by Git. Do not expose the key through a `VITE_` variable; the browser sends questions to `/api/assistant`, and the server-side handler calls Gemini. Without a configured key, the rest of the application can still be explored, but assistant requests will not work.

## Demo login

Use the seeded credentials on the login page:

| Role | Email | Password |
| --- | --- | --- |
| Farmer | `farmer@mallimarket.com` | `MalliDemo123!` |
| Buyer | `buyer@mallimarket.com` | `MalliDemo123!` |
| Admin | `admin@mallimarket.com` | `MalliDemo123!` |

These are public demo credentials. Authentication and role checks are frontend-only and are **not secure**. Do not use real or reused passwords, or enter sensitive personal information.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create the production frontend in `dist/`. |
| `npm run preview` | Preview the built frontend locally. |
| `npm run lint` | Run Oxlint. |

There is no automated test script configured at this time. `npm run preview` serves the built frontend only; it does not provide the assistant API route.

## Deployment

The app can be deployed to Vercel, which can run the root `api/assistant.js` handler as `/api/assistant`.

1. Import the repository into Vercel.
2. Set the build command to `npm run build` and the output directory to `dist` (or use Vercel's detected Vite settings).
3. Add `GEMINI_API_KEY` as a server-side environment variable in the Vercel project settings. Do not use a `VITE_` prefix.
4. Deploy or redeploy the project.

A static-only host will serve the frontend but will not run the assistant API. No verified live deployment URL is available yet.

## Important demo limitations

- All marketplace records and prices are sample data, not verified or current market rates.
- Data in `localStorage` is specific to the current browser and can be cleared by the user.
- Pre-orders are simulated planning requests; they are not legally binding and do not reserve stock.
- Assistant output is general guidance, not a verified price quote or a substitute for local agricultural expertise. Consult a local agriculture professional for specific or high-stakes crop advice.
