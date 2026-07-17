# Scout — city event discovery map

MVP web app for discovering events happening around the city.

## Features

- **Discovery map** — interactive map of Prague with live demo events
- **Save events** — pin events you care about (stored locally)
- **Push reminders** — browser notifications before saved events start
- **Taste profile** — pick interests so matching events glow on the map

## Run

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Demo tip

Onboarding asks for your name and tastes. Save **Sunset Jazz on the Vltava** — it starts a few minutes after load so you can try reminders quickly (allow notifications when prompted).

## Stack

React + TypeScript + Vite + Leaflet (react-leaflet). Profile, saves, and notification state persist in `localStorage`.
