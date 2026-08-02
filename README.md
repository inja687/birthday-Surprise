# 🎉 Happy Birthday, Madam Salma 👑

A funny, cute, emotional & interactive birthday surprise website, built with
React + Vite + Tailwind CSS + Framer Motion + canvas-confetti.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a GitHub repo (or drag-and-drop it on vercel.com/new).
2. Import the repo in Vercel.
3. Framework preset: **Vite**. Build command: `npm run build`. Output
   directory: `dist`. (Vercel auto-detects all of this.)
4. Deploy 🚀 — `vercel.json` is already included so client-side routing
   behaves correctly.

## What's inside

- **Page 1 — Security Verification**: a typing-animation "are you really
  Madam Salma?" check with a runaway "No" button.
- **Page 2 — Loading & Crash**: a fake progress bar that "crashes" because
  Madam Salma is too beautiful for the server.
- **Page 3 — Celebration**: confetti explosion, floating balloons/hearts/
  sparkles, and an opt-in (never autoplay) music button.
- **Roast Cards**: five flippable "official reports" on the birthday girl.
- **Quiz**: a rigged quiz where the only correct answer is "Everything."
- **Gift Box**: click-to-open animated gift reveal.
- **Memory Wall**: scattered sticky notes with kind, funny messages.
- **Deleting Sadness**: a fake cleanup screen ("Deleting sadness... Success.")
- **Final Letter**: a sincere birthday message.
- **Grand Finale**: fireworks, confetti, and the big birthday banner.

## Notes on assets

No external audio/image files are required — sound effects are generated
on the fly with the Web Audio API (see `src/hooks/useSound.js`), and all
visuals are emoji, CSS gradients, and SVG/canvas confetti. If you'd like to
swap in a real background-music track, drop an `.mp3` into `public/` and
wire it into `Celebration.jsx`'s `toggleMusic` function.

Made with ❤️ for Madam Salma.
