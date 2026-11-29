# Crypto Signal Bot — Telegram Mini App

A **Telegram Mini App for crypto trading signals**. Subscribers browse long/short signals with
entry, take-profit and stop-loss levels, follow them live, and manage their subscription, all
inside Telegram.

The API is [`crypto-signal-bot-backend`](https://github.com/aligulmaliyev/crypto-signal-bot-backend).

## Features

- **Telegram sign-in** – authenticates with Telegram Mini App init data; no separate account.
- **Signals** – active and past signals with entry, take-profit and stop-loss levels and their
  results.
- **Subscription** – compare tiers and create a TON payment link.
- **Profile** – the user's plan and trading stats (win rate and results).
- **Notifications** – an in-app notification bell.
- **Languages** – Azerbaijani, English and Russian.
- Mobile layout with bottom navigation, built for the Telegram in-app browser.

## Tech stack

- React 18, TypeScript, Vite
- Tailwind CSS
- React Router 6, Zustand, Axios
- Telegram Web App SDK

## Getting started

Requirements: Node.js 20+, Yarn 1, and a running
[`crypto-signal-bot-backend`](https://github.com/aligulmaliyev/crypto-signal-bot-backend).

```bash
cp .env.example .env
yarn install
yarn dev            # http://localhost:5173
```

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Base URL of the API, e.g. `http://localhost:3001/api` |

The app needs Telegram's init data, so outside Telegram it shows a sign-in notice. To use it,
serve it over HTTPS (for example through a tunnel) and set that URL as your bot's Mini App URL in
[@BotFather](https://t.me/BotFather).

## Scripts

| Command | Description |
|---------|-------------|
| `yarn dev` | Development server |
| `yarn build` | Type-check and build to `dist/` |
| `yarn preview` | Serve the production build locally |

## Disclaimer

This software is provided for educational purposes. Trading signals are not financial advice.

## License

[MIT](LICENSE)
