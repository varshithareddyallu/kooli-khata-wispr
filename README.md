# Kooli Khata · कूली खाता

**A voice wage diary for India's daily-wage workers.** After work, the worker taps one big button and says one sentence, in their own language, the way they would say it to a friend:

> "राजेश के घर काम किया, 600 बोला था, 200 दिया"
> "రమేష్ మేస్త్రి సైట్ లో రెండు రోజులు పని, రోజుకి 700, ఏమీ ఇవ్వలేదు"
> "Sharma ji ke yahan kaam kiya, rate 650, poora de diya"

Kooli Khata works out the **employer, daily rate, number of days, amount paid and date**, reads it back aloud in the worker's language to confirm, keeps a **running balance per employer**, and produces a **dated, tamper-evident wage statement** that a labour officer, union or NGO can act on.

Built for the *India Runs on Voice* hackathon (Scaler × Wispr Flow), Round 2. Track: Civic services / Small business.

**Live demo:** https://varshithareddyallu.github.io/kooli-khata-wispr/ (open in Chrome, allow the mic)

## Run it

```bash
git clone https://github.com/varshithareddyallu/kooli-khata-wispr.git
cd kooli-khata-wispr
docker compose up --build
```

Open **http://localhost:3000** in **Chrome or Edge** (desktop or Android). Allow the microphone when asked.

- **No API keys and no `.env` are needed.** The app starts and works fully without them. `.env.example` is included only for completeness.
- No mic? Type a sentence in the box under the mic, or tap one of the sample sentences.
- Want a filled diary to look at? Open **Me → Load demo data**.

Without Docker: serve the `public/` folder with any static server, e.g. `npx serve public` or `python3 -m http.server -d public 3000`.

## What it does

| Feature | How |
|---|---|
| Speak in Hindi, Telugu, Kannada, Tamil, English, or a mix | Browser Web Speech API (`SpeechRecognition`) with the chosen Indian locale |
| Understands real phrasing | Our own multilingual parser: native digits (०-९, ౦-౯, ೦-೯), number words ("chhe sau", "ఆరు వందలు", "அறுநூறு"), "2 din / రెండు రోజులు" day counts, "kuch nahi diya / ఏమీ ఇవ్వలేదు" (nothing paid), "poora diya" (paid in full), "kal / నిన్న" (yesterday), and both word orders ("said 600" vs "600 bola") |
| Employer names that don't drift | Pulls names from "X ke ghar", "X's house", "X mestri", "X గారి ఇంట్లో", "X ಅವರ ಮನೆಯಲ್ಲಿ", "X வீட்டில்". Fuzzy-matches against known employers: "Rajes" → *"Is this Rajesh?"* |
| Spoken read-back and confirm | `speechSynthesis` in the worker's language: *"राजेश के यहाँ, आज, 600 रुपये रोज़ का। 200 रुपये मिले। 400 रुपये बाकी। सही है?"* |
| Ask by voice | "राजेश कितना बाकी है?" / "How much does Rajesh owe me?" → spoken balance |
| Balances | Per employer: days worked, earned, paid, still owed |
| Minimum-wage check | Worker sets the notified minimum daily wage; any day promised below it is flagged and the shortfall totalled on the statement |
| Wage statement | Printable / Save-as-PDF / Share. Every entry shows the date, the amounts and **the worker's own words**, recorded at the time |
| Tamper evidence | Each entry is chained to the previous one with SHA-256. Any edit or deletion shows "Record altered" on the statement |
| Private by default | Everything stays on the phone (`localStorage`). No account, no server, no data sent anywhere |

## Code

```
public/
  index.html   UI shell: speak, balances, statement, settings tabs
  app.js       All logic: speech in/out, multilingual parser, fuzzy names, hash chain, statement
  styles.css   Mobile-first styles, light/dark, print layout for statements
Dockerfile, nginx.conf, docker-compose.yml   Serves the app on port 3000
```

All code was written during the hackathon (about 760 lines). No frameworks, no build step.

## Environment variables

None required. See `.env.example`.

## Known limits (prototype)

- Speech recognition quality depends on the browser's engine; it is best in Chrome on Android. Firefox and Safari fall back to typing.
- The same employer spoken in two scripts ("Rajesh" and "राजेश") is treated as two employers.
- Phone-call (IVR) access for workers without smartphones is the next step; see the deck.
