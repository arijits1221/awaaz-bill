# Awaaz Bill — Voice-First Electricity Bill Assistant

A responsive, browser-based hackathon prototype of a voice-first electricity bill assistant designed for Indian households and small shopkeepers (modeled for **Kartik Singh**).

> **Demo Notice:** All consumer data, reminders, and payments are **simulated**. No real utility lookup or money transfer takes place.
>
> **Demo Credentials (Kartik Singh):** Login OTP = `1234` · Payment PIN = `4567` · Home Meter = `4417-223-890` · Shop Meter = `4417-908-112`

## Files

- `index.html` — Single-page accessible layout with large mic hero, response view, quick-question buttons, and secondary text input.
- `styles.css` — High-contrast, mobile-first styles (`>= 20px` body text, `>= 28px` key numbers, `>= 56px` touch targets, single teal accent `#115E59`, responsive down to `360px`).
- `mockBillData.js` — Clearly labelled simulated bill data (`Kartik Singh`, `4417-223-890`, `186` units / `₹1,240` this month, `142` units / `₹890` last month, `dueInDays: 5`).
- `app.js` — Web Speech API (`SpeechRecognition` & `SpeechSynthesis`, `lang: "hi-IN"`), conversation state machine (`haan`/`yes` confirmation gating, `nahi`/`cancel` global reset), and runtime due-date/reminder calculation.
- `DEMO_SCRIPT.md` — Under-60-second live demo walkthrough.

## How to Run

Serve the folder over `localhost` (or HTTPS) so the browser allows microphone access:

```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx serve .
```

Then open `http://localhost:8000` in your browser.

## Browser Notes

- **Chrome on Android gives the most reliable speech recognition** for `hi-IN` (Hindi / Hinglish).
- Desktop Chrome and Edge also support `webkitSpeechRecognition` over `http://localhost` or `https://`.
- Firefox and some iOS/desktop browsers do not support `SpeechRecognition`. When unsupported or if microphone permission is denied, the app displays a Hindi + English notice and remains fully usable via the **3 large question buttons** (`Bill kitna hai?`, `Kab tak dena hai?`, `Reminder lagao`) and the secondary text input at the bottom.
