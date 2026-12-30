# GovVerify · End-to-End Insurance eKYC Interactive Demo

An interactive, client-side walkthrough demonstrating **end-to-end digital insurance onboarding and eKYC verification**, powered by **Fill Easy GovVerify**.

---

## Journeys Included (Mobile App & Web Portal)

Switch between **Mobile App** and **Web Portal** (with live cross-device Companion Phone hand-off), and toggle **EN / 繁體 / 简体** at any time:

1. **HK Residents — iAM Smart+ End-to-End**
   - Identity verification, zero-typing e-ME form auto-fill, and legally binding **iAM Smart+ Digital Signing** (ETO Cap. 553) via HKSAR DPO.
2. **MCV Mainland Visitors — China MPS eID NFC End-to-End**
   - Cryptographic contactless reading of 2nd-generation PRC Resident Identity Cards verified against the **MPS Third Research Institute (公安部第三研究所)** Golden Source over an encrypted AWS China ↔ AWS Hong Kong corridor (**GBA Standard Contract #202500031**), complete with 1:1 Face Liveness and an **MPS X.509 RSA-SHA256 Signed PDF Voucher**.
3. **Overseas Visitors (Optional) — Passport OCR + Passive Liveness**
   - Global ICAO 9303 MRZ passport scanning (220+ countries & territories) paired with single-selfie **iBeta Level 1 PAD** passive liveness and 1:1 portrait face matching.
4. **End-to-End Architecture & Compliance Flow**
   - Client-integrated REST API + Mobile NFC SDK model, dedicated siloed AWS Hong Kong tenant (`99.99% SLA`, `ISO/IEC 27001:2022`), zero persistent PII (`≤18 min` encrypted JWE TTL), and HKIA GL14 / PDPO / PIPL readiness.

---

## Local Preview

Pure static HTML, CSS, and JavaScript — no build step or server required. Open `index.html` directly in any modern browser.

Use `←` / `→` keyboard keys or the **Auto-play** button to step through each flow.

> **Disclaimer:** This is a non-production UI/UX and architecture demonstration prepared by Fill Easy Limited. All identities, policy numbers, API tokens, and documents shown (`CHAN Tai Man`, `LI MING`, `ALEXANDER SMITH`) are 100% synthetic sample data. No live API calls or personal data processing occur in this demo.
