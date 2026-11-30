# ScamSaathi (prototype)

Voice-first scam-safety companion for India. Telugu, Hindi, English.

## Run
Open `index.html` in Chrome (Android or desktop). For the microphone, serve it over localhost or https:
`python3 -m http.server 8000` then visit http://localhost:8000

## Core flow (end to end)
1. Pick a language (changeable anytime from the top-right button).
2. Check tab: paste a message or tap a sample scam.
3. Spoken warning plays in your language, with a red/amber/green banner and plain-language reasons.
4. Red microphone button (always visible): ask "What is KYC?", "OTP kyon nahi batana?", etc. A typing box and a replay button are the fallback.
5. "Did you understand?" Yes/No. "No" gives a simpler everyday-example explanation.
6. High risk: "Tell my family" shows the exact text, then opens WhatsApp. Nothing is sent automatically.
7. Family tab: add contacts and choose what is shared (scam type, message text, link). Stored only in this browser (localStorage).

## What is real and what is simulated
- SIMULATED: scam detection is keyword and URL-pattern rules in `detect()` in app.js. It is not a security scan, does not look up reputation databases, and can never prove a link is safe.
- REAL (browser APIs): speech recognition (Web Speech API; accuracy varies by browser, accent and noise) and speech synthesis (needs a Telugu/Hindi voice installed on the device).
- NOT built: WhatsApp/SMS interception, screenshot analysis, server, accounts. Real versions would need Android share-target or notification integrations the user explicitly enables.

## Voice safeguards
- Low-confidence or empty recognition: "I didn't understand that. Could you please repeat?"
- Digit strings in speech are masked and never repeated or guessed.
- Family alerts need the user to review the text and press Send in WhatsApp.

## Next steps
Real URL reputation (e.g. Google Safe Browsing) via a backend, noise-robust ASR, screenshot OCR, user testing with elders.
Cybercrime helpline 1930 and cybercrime.gov.in are real Indian resources.
