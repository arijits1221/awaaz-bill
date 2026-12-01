# Awaaz Bill — Voice-First Electricity Bill Assistant

A responsive, glassmorphism hackathon prototype of a voice-first electricity bill assistant designed for Indian households and small shopkeepers (modeled for sample user **Kartik Singh**). Supports **Hindi**, **English**, and **Hinglish** with Siri-style voice listening, spoken replies, multi-meter switching, 6-month bill history & trend comparison, smart reminders, and PIN-protected simulated payments.

> **Simulation Notice:** All consumer data, reminders, and payments are **simulated**. No real utility lookup, bank connection, or money transfer takes place.

## Links & Demo Credentials

- **Live App (GitHub Pages):** https://arijits1221.github.io/awaaz-bill/ *(or run locally at `http://localhost:8000`)*
- **Demo Video:** [Watch Awaaz Bill Demo (`awaaz-bill-demo.webm`)](./awaaz-bill-demo.webm)
- **GitHub Repository:** https://github.com/arijits1221/awaaz-bill
- **Demo User:** `Kartik Singh` · **Demo Mobile:** `9876543210`
- **Demo Login OTP:** `1234`
- **Demo Payment PIN:** `4567`
- **Sample Meters:** Home (`4417-223-890`) · Shop (`4417-908-112`)

## Key Features

- **3-Language Voice & UI:** Hindi, English, and Hinglish switcher.
- **Onboarding & Multi-Meter Profile:** Signup (with `?` consumer-number help and voice meter entry), OTP Login (`1234`), and adding extra meters from Profile.
- **Siri-Style Listening:** Live audio waveform, 1.2s silence endpointing, `✕` close button, scrollable AI chat history, and quick-tap fallback buttons.
- **Bill Insights:** Spoken line-by-line walkthrough, 6-month history (supports asking for `last 4 months`, `6 months`, or a specific month), bill comparison (`"Bill zyada hai ya kam hai pichhali bar se?"`), and early high-usage alerts.
- **Safe Actions:** Confirmation-gated reminders, PIN-protected (`4567`) simulated payments with WhatsApp receipt sharing, `1912` outage helpline, subsidy info, and safety tips.

## Files

- `server.js` — Zero-dependency Node.js HTTP backend & REST API (`/api/*`) with persistent JSON storage (`data/db.json`).
- `package.json` — Project manifest (`npm start` runs `node server.js`).
- `index.html` — Single-page layout covering Language Picker, Hero, Signup/OTP Login, Profile, Home Dashboard, Listening, and Conversation screens.
- `styles.css` — Pastel mesh glassmorphism UI (`backdrop-filter`, `>= 56px` touch targets, responsive down to `360px`).
- `mockBillData.js` — Sample simulated bill data (6-month history, usage baselines, outage status, and demo PIN `4567`).
- `app.js` — Web Speech API (`SpeechRecognition` & `SpeechSynthesis`), intent parser, scrollable chat history, backend API sync (with static fallback), and state machine.
- `awaaz-bill-demo.webm` — 2m 27s voice-first demo video with spoken narration.
- `DEMO_SCRIPT.md` — 60-second live pitch script.

## How to Run Locally

Start the Node.js backend + web app on `localhost` (required for microphone access and `/api/*` persistence):

```bash
# Recommended: Node.js backend + frontend (no npm install needed)
node server.js
# or: npm start
```

Then open `http://localhost:8000` in your browser. *(If hosted statically on GitHub Pages, `app.js` gracefully falls back to `mockBillData.js` + `localStorage`.)*

## Browser Notes

- **Chrome on Android gives the most reliable speech recognition** for `hi-IN` (Hindi / Hinglish).
- Desktop Chrome and Edge also support `webkitSpeechRecognition` over `http://localhost` or `https://`.
- When speech recognition is unavailable or in a noisy room, all features remain usable via the **quick-question buttons** and the **Likhein** text drawer.
