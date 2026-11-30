# VyaparVaani — जय माँ ट्रेडर्स (Indore)

A sleek, sliding, voice-first Indian building-material trade & ledger web application built for **जय माँ ट्रेडर्स (Jai Maa Traders)**, Indore.

- **Shop:** जय माँ ट्रेडर्स (`Jai Maa Traders`)
- **Address:** `C-30, Satellite Junction main road, पानी की टंकी के पास, MR-12, Indore`
- **Proprietor:** `Arjun Singh Yadav`
- **Phones:** `7694816333`, `9340225316`
- **Owner PIN (सेठ जी):** `1234`

---

## Quick Start with Docker (Port 3000)

No `.env` file or secret API keys are required. Run:

```bash
docker compose up --build
```

Then open **http://localhost:3000** in Google Chrome or Microsoft Edge for full Web Speech API (`SpeechRecognition` + `speechSynthesis`) support.

### Run Locally with Node.js (Zero npm Dependencies)

```bash
node server.js
```

Open **http://localhost:3000**.

---

## Key Capabilities

1. **Voice Everywhere (`🎤` & `🔊`):**
   - Large central **Voice Navigator Mic** in the dark depot hero banner.
   - Every text input, textarea, search box, reply field, and form input has a **Mic (`🎤`)** button.
   - Every response, reminder, khata summary, reply, bill, order, FAQ, and profit calculation has a **Listen (`🔊`)** button.
   - Explicit Microphone & Speaker permissions prompt with graceful text/manual fallback.
2. **Multi-Language Support (Indian Languages First):**
   - Supports **हिंदी (`hi-IN`)**, **मराठी (`mr-IN`)**, **तेलुगु (`te-IN`)**, **तमिल (`ta-IN`)**, **गुजराती (`gu-IN`)**, and **English (`en-IN`)**.
   - Updates UI copy, `SpeechRecognition.lang`, and `speechSynthesis.lang`.
3. **Strict Role Access (`प्रिय ग्राहक` vs `सेठ जी` PIN `1234`):**
   - `प्रिय ग्राहक` stays in the customer view (Enquiry, Reminders, Customer Multi-Site Khata, Bill Generator, Depot & FAQ).
   - `सेठ जी` (unlocked with PIN `1234`) unlocks internal **ऑर्डर** (`सप्लायर को ऑर्डर किया` & `दुकान से माल डाला`) and **हिसाब** (`ग्राहक को दिया`, `अपने को मिला`, `भाड़ा`, instant `नेट मुनाफ़ा`).
4. **Customer Multi-Site Khata (`ग्राहक खाता`):**
   - Keeps one contractor header with separate sub-sections for each site (e.g., `विजयनगर साइट` vs `राऊ साइट`), itemized maal entries, `भाड़ा`, `कैश`, `फ़ोनपे`, `बाकी`, and customer replies.
5. **Voice Bill Generator (`बिल बनाएँ`):**
   - Generates a print-ready and downloadable bill with **`|| श्री गणेशाय नमः ||`**, itemized table (`क्र.`, `विवरण`, `मात्रा`, `दर`, `राशि (₹)`), totals, and buyer/seller signatures (`|| धन्यवाद ||`).
6. **Zero-Key & Persistent Storage:**
   - Starts with zero `.env` or secret keys (shows `Key not set` cleanly when no optional AI key is configured).
   - Persists all state in `localStorage` with a **Reset Demo Data** button in **Settings (`⚙`)**.
