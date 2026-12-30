/* =====================================================================
   GovVerify · End-to-End Insurance eKYC Onboarding Demo — Fill Easy
   data.js — Synthetic sample profiles + Mobile App & Web Portal journeys
   (Zero client names, zero real PII, zero credentials, zero pricing)
   ===================================================================== */

const SAMPLE = {
  hk: {
    nameEn: 'CHAN Tai Man',
    nameZh: '陳大文',
    hkid: 'A123456(7)',
    dob: '1988-05-12',
    gender: 'M',
    address: 'Flat B, 18/F, Taikoo Shing, Hong Kong',
    policy: 'POL-HK-2026-88421'
  },
  mcv: {
    nameEn: 'LI MING',
    nameZh: '李明',
    idNum: '110101199001011234',
    dob: '1990-01-01',
    nation: '漢 (Han)',
    authority: '北京市公安局東城分局',
    validUntil: '2036-08-18',
    policy: 'POL-MCV-2026-50912'
  },
  overseas: {
    name: 'ALEXANDER SMITH',
    nationality: 'GBR · United Kingdom',
    passportNo: 'P01234567',
    dob: '1985-09-21',
    expiry: '2032-11-30',
    policy: 'POL-INT-2026-31048'
  }
};

/* ========================= MOBILE APP JOURNEYS ========================= */
const JOURNEYS_MOBILE = [
  /* ------------------------------------------------------------------ */
  /* 1. HK RESIDENTS — iAM SMART+ END-TO-END                            */
  /* ------------------------------------------------------------------ */
  {
    id: 'hk-iamsmart',
    accent: 'iam',
    icon: 'iam',
    label: 'HK Residents · iAM Smart+',
    blurb: 'eKYC + e-ME Auto-Fill + Digital Signing (6 steps)',
    steps: [
      {
        phase: 'Step 1 · Start Onboarding',
        title: 'Choose iAM Smart on digital policy onboarding',
        user: 'A Hong Kong resident starts a new life policy application in the insurer mobile app and taps "Verify with iAM Smart (智方便)" — no manual typing or HKID photo upload needed.',
        system: 'The insurer backend calls Fill Easy GovVerify to create a signed authentication & e-ME form-filling session and receives a short-lived deep-link token to launch the official HKSAR iAM Smart app.',
        trace: 'POST /iamsmart/v2/request/auth\n→ 200 OK { "businessID": "gv_hk_88421", "scope": ["eidapi_auth", "eidapi_formFilling"], "ttl": "180s" }',
        tags: ['HKSAR DPO iAM Smart', 'Zero Typing', 'Client-Integrated API'],
        screen: { type: 'select', active: 'iam' }
      },
      {
        phase: 'Step 2 · Biometric Consent',
        title: 'Approve attribute sharing in iAM Smart',
        user: 'The iAM Smart app opens seamlessly. The customer reviews the exact fields requested (Full Name, HKID, DOB, Verified Address) and approves with Face ID / Touch ID.',
        system: 'DPO iAM Smart verifies device biometrics against the citizen’s government-issued identity profile and issues a one-time authorisation code back to Fill Easy’s dedicated AWS HK tenant.',
        trace: 'DPO iAM Smart App → Face ID Approved\n→ Callback authCode to GovVerify (AWS ap-east-1 Hong Kong)',
        tags: ['Biometric Auth', 'Explicit Consent', 'PDPO Aligned'],
        screen: { type: 'iam-consent', mode: 'auth' }
      },
      {
        phase: 'Step 3 · Encrypted JWE Retrieval',
        title: 'GovVerify exchanges & decrypts e-ME payload',
        user: 'A brief verification spinner displays while the app retrieves the official government-verified identity profile in under 3 seconds.',
        system: 'Fill Easy exchanges the token with DPO, decrypts the HK Post e-Cert (O_E_S) JWE envelope inside the client’s siloed AWS HK tenant, notifies the insurer callback endpoint, and starts the ≤18-minute auto-purge timer.',
        trace: 'POST /iamsmart/v2/callback/client\n→ JWE (RSA-OAEP-256 / A256GCM) Verified · Transient Cache TTL ≤ 18m',
        tags: ['HK Post e-Cert', 'End-to-End JWE', 'Zero Persistent PII'],
        screen: {
          type: 'process',
          tone: 'iam',
          icon: 'shield-check',
          title: 'Verifying with HKSAR DPO…',
          sub: 'Retrieving government-verified e-ME profile',
          chips: [
            'DPO token verified via AWS HK tenant',
            'JWE decrypted with HK Post e-Cert',
            'Zero persistent PII · auto-purge armed'
          ]
        }
      },
      {
        phase: 'Step 4 · Zero-Typing Auto-Fill',
        title: 'Policy proposal form auto-filled instantly',
        user: 'The customer returns to the insurer app with Name, HKID, Date of Birth, and Verified Residential Address already populated with 100% government accuracy — ready to confirm.',
        system: 'The insurer’s frontend maps the decrypted GovVerify JSON directly into the policy proposal form, eliminating OCR typos, manual review queues, and address-proof upload drop-off.',
        trace: 'GET /iamsmart/v2/profile/gv_hk_88421\n→ { "enName": "CHAN Tai Man", "hkid": "A123456(7)", "addressVerified": true }',
        tags: ['e-ME Form Auto-Fill', '100% Accuracy', 'Higher Conversion'],
        screen: {
          type: 'autofill',
          tone: 'iam',
          banner: 'Verified by HKSAR iAM Smart (e-ME)',
          cta: 'Proceed to iAM Smart+ e-Sign',
          fields: [
            { k: 'English Name', v: SAMPLE.hk.nameEn },
            { k: 'Chinese Name', v: SAMPLE.hk.nameZh },
            { k: 'HKID Number', v: SAMPLE.hk.hkid },
            { k: 'Date of Birth', v: SAMPLE.hk.dob },
            { k: 'Verified Address', v: 'Taikoo Shing, Hong Kong' }
          ]
        }
      },
      {
        phase: 'Step 5 · iAM Smart+ Digital Signing',
        title: 'Sign the policy proposal legally in iAM Smart+',
        user: 'For iAM Smart+ users, the customer reviews the proposal document summary & cryptographic hash and completes a legally binding digital signature inside iAM Smart+.',
        system: 'GovVerify submits the proposal PDF SHA-256 digest to DPO’s Digital Signing API and receives a PKCS#7 / CMS signature backed by a recognised HK Post digital certificate under the Electronic Transactions Ordinance (Cap. 553).',
        trace: 'POST /iamsmart/v2/request/sign\n→ Doc Hash: 9f4e…a81c · ETO Cap. 553 Recognised Digital Signature',
        tags: ['iAM Smart+ e-Sign', 'ETO Cap. 553', 'Non-Repudiation'],
        screen: { type: 'iam-consent', mode: 'sign' }
      },
      {
        phase: 'Step 6 · Policy Issued & Audit Ready',
        title: 'End-to-end HK onboarding complete',
        user: 'The policy application is confirmed immediately with an immutable digital signing receipt. Total elapsed time: under 45 seconds.',
        system: 'The insurer stores the signed proposal & OGCIO/DPO compliance receipt in its core system. Fill Easy purges all personal attributes from transient memory immediately after collection, logging only non-PII billing metadata.',
        trace: 'STATUS: APPROVED · Audit Ref: IAM-20261230-88421\nTransient PII Purged: 0 bytes retained on Fill Easy cloud',
        tags: ['HKIA GL14 Ready', '< 45s End-to-End', 'Zero PII Retained'],
        screen: {
          type: 'success',
          title: 'Application Signed & Verified',
          sub: 'Identity verified & proposal digitally signed via HKSAR iAM Smart+.',
          card: { av: '陳', name: `${SAMPLE.hk.nameEn} · ${SAMPLE.hk.nameZh}`, line: `Policy ${SAMPLE.hk.policy} · iAM Smart+` },
          audit: 'DPO e-ME: VERIFIED · ETO Cap.553 Sig: VALID\nFill Easy Transient Cache: PURGED (0B PII)'
        }
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* 2. MCV MAINLAND VISITORS — CHINA MPS eID NFC END-TO-END            */
  /* ------------------------------------------------------------------ */
  {
    id: 'mcv-china-nfc',
    accent: 'nfc',
    icon: 'nfc',
    label: 'MCV Visitors · China MPS NFC',
    blurb: 'NFC Chip Read + Face Match + Signed Voucher (6 steps)',
    steps: [
      {
        phase: 'Step 1 · Start MCV Onboarding',
        title: 'Select Mainland China ID NFC verification',
        user: 'A Mainland Chinese Visitor (MCV) — or an insurance agent using an iPad with an external Bluetooth NFC reader — selects "China Resident ID NFC (中國居民身份證 NFC)".',
        system: 'The mobile app initialises Fill Easy’s lightweight native NFC SDK (iOS 14.5+ / Android 4.4+) with a one-time session ID issued by GovVerify’s AWS Hong Kong tenant.',
        trace: 'SDK.init({ region: "ap-east-1", channel: "INSURER_APP", mode: "MPS_EID_NFC" })\n→ Session Ready · GBA Contract #202500031 Active',
        tags: ['iOS & Android SDK', 'Agent iPad Bluetooth Ready', 'MCV Onboarding'],
        screen: { type: 'select', active: 'nfc' }
      },
      {
        phase: 'Step 2 · Contactless NFC Chip Tap',
        title: 'Tap 2nd-generation PRC Resident ID card',
        user: 'The customer holds their 2nd-generation PRC Resident Identity Card flat against the back of the phone for ~2 seconds. No manual typing, no glare-prone card photography.',
        system: 'Fill Easy’s native SDK establishes an encrypted ISO/IEC 14443-B contactless link with the government security chip inside the card — detecting forged or tampered cards immediately.',
        trace: 'NFC ISO-14443B Connected → Encrypted Chip APDU Exchange\nAnti-Clone Hardware Security Check: PASS',
        tags: ['2nd-Gen PRC ID Chip', 'Tamper-Proof', '2-Second Read'],
        screen: { type: 'nfc' }
      },
      {
        phase: 'Step 3 · MPS Golden Source & GBA Corridor',
        title: 'Live MPS Third Research Institute verification',
        user: 'The app confirms the card against China’s national identity authority in real time (~2–3 seconds).',
        system: 'Encrypted chip data transits Fill Easy’s private AWS Direct Connect / Transit Gateway (Nansha ↔ Hong Kong — no public internet) to the Ministry of Public Security Third Research Institute (公安部第三研究所), governed by Fill Easy’s filed GBA Standard Contract #202500031 (valid to 2054).',
        trace: 'AWS CN (Nansha) ⇄ AWS Direct Connect ⇄ AWS HK\nPOST /nfc/callback → 200 OK · MPS Golden Source Verified',
        tags: ['MPS 3rd Institute', 'GBA #202500031', 'AWS Private Corridor'],
        screen: {
          type: 'process',
          tone: 'pri',
          icon: 'nfc',
          title: 'Verifying with China MPS eID…',
          sub: 'Private AWS China ↔ HK encrypted corridor',
          chips: [
            'Chip authenticated by MPS Third Research Institute',
            'Cross-border lawful transfer (GBA #202500031)',
            'Signed X.509 RSA-SHA256 PDF voucher generated'
          ]
        }
      },
      {
        phase: 'Step 4 · 1:1 Face Liveness Match',
        title: 'Passive selfie matched against MPS portrait',
        user: 'The customer takes one quick selfie — no awkward head-turning. Liveness and 1:1 portrait match against the official MPS high-res photo complete automatically.',
        system: 'Optional MPS 3FV / Portrait Face Match + CAICT-evaluated Presentation Attack Detection (PAD) prevents deepfakes, screen replays, and printed masks, satisfying HKIA remote onboarding standards.',
        trace: 'POST /kyc/cn/face-match\n→ { "liveness": "PASS", "mpsPortraitScore": 0.984, "pad": "CAICT_OK" }',
        tags: ['1:1 MPS Portrait Match', 'Anti-Spoofing PAD', 'HKIA GL14'],
        screen: {
          type: 'face',
          title: 'Liveness & MPS Face Match',
          sub: 'Comparing live selfie against MPS Golden Source portrait',
          m1k: 'PAD Liveness',
          m1v: 'PASS (Live)',
          m2k: 'MPS Portrait Match',
          m2v: '98.4% Match'
        }
      },
      {
        phase: 'Step 5 · Auto-Fill + MPS Signed PDF Voucher',
        title: 'Verified chip data + cryptographic PDF voucher',
        user: 'All 10 official ID fields populate the onboarding form automatically. A digitally signed MPS PDF voucher is attached as permanent regulatory evidence.',
        system: 'GovVerify returns UTF-8 JWE JSON plus a Base64-ZIP MPS-signed PDF carrying an X.509 v3 certificate (CN=公安部第三研究所, SHA256withRSA) — verifiable by any standard PDF library without SM2/SM3 dependencies.',
        trace: 'Voucher Cert: CN=公安部第三研究所, Issuer=eID OMIC, Alg=SHA256withRSA\nHTTP /nfc/callback codes supported: 200 | 202 | 299 | 410',
        tags: ['Signed PDF Voucher', 'Standard RSA-SHA256', 'Zero Typing'],
        screen: {
          type: 'autofill',
          tone: 'pri',
          banner: 'Verified by China MPS eID Golden Source',
          cta: 'Confirm & Submit MCV Application',
          voucher: {
            title: 'MPS-Signed PDF Voucher Attached',
            meta: 'X.509 v3 · SHA256withRSA · CN=公安部第三研究所',
            tag: 'VALID CERT'
          },
          fields: [
            { k: 'Full Name', v: `${SAMPLE.mcv.nameZh} (${SAMPLE.mcv.nameEn})` },
            { k: 'PRC ID No.', v: '110101•••••••1234' },
            { k: 'DOB / Ethnicity', v: `${SAMPLE.mcv.dob} · ${SAMPLE.mcv.nation}` },
            { k: 'Issuing Authority', v: SAMPLE.mcv.authority },
            { k: 'Valid Until', v: SAMPLE.mcv.validUntil }
          ]
        }
      },
      {
        phase: 'Step 6 · MCV Onboarding Complete',
        title: 'MCV customer verified & audit package archived',
        user: 'The MCV onboarding application is approved immediately — cutting branch/remote KYC time from 10+ minutes to under 30 seconds.',
        system: 'The insurer archives the verified profile & MPS PDF voucher in its own policy repository. Fill Easy immediately purges the transient payload from AWS HK memory (hard TTL ≤ 18 minutes).',
        trace: 'STATUS: APPROVED · Voucher Archived by Insurer\nGBA Audit Log Recorded · 0B PII Retained on GovVerify',
        tags: ['PIPL Art. 38 Compliant', 'PDPO Compliant', 'Zero PII Retained'],
        screen: {
          type: 'success',
          title: 'MCV Identity Verified',
          sub: 'PRC ID chip authenticated with MPS Golden Source & signed voucher archived.',
          card: { av: '李', name: `${SAMPLE.mcv.nameZh} · ${SAMPLE.mcv.nameEn}`, line: `Policy ${SAMPLE.mcv.policy} · MPS eID` },
          audit: 'MPS eID: AUTHENTIC · GBA #202500031: COMPLIANT\nX.509 Voucher: VERIFIED · Cache: PURGED'
        }
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* 3. OVERSEAS VISITORS (OPTIONAL) — PASSPORT OCR + PASSIVE LIVENESS  */
  /* ------------------------------------------------------------------ */
  {
    id: 'overseas-passport',
    accent: 'pass',
    icon: 'passport',
    label: 'Overseas · Passport OCR',
    optBadge: 'Optional',
    blurb: '220+ Countries MRZ + iBeta L1 Liveness (5 steps)',
    steps: [
      {
        phase: 'Step 1 · Overseas Entry',
        title: 'Select Overseas Passport verification',
        user: 'An international visitor or overseas client selects "Overseas Passport (海外護照驗證)" inside the onboarding flow — also available as a non-NFC web fallback.',
        system: 'The insurer invokes Fill Easy GovVerify’s Global Passport module via either a zero-code Hosted Link or Direct REST API on the same dedicated AWS HK tenant.',
        trace: 'POST /idv/passport/session\n→ { "sessionId": "gv_int_31048", "coverage": "220+ countries", "mode": "DIRECT_API" }',
        tags: ['Optional Module', '220+ Countries', 'Hosted Link or API'],
        screen: { type: 'select', active: 'pass' }
      },
      {
        phase: 'Step 2 · Passport & ICAO MRZ Scan',
        title: 'Capture passport biodata page & MRZ',
        user: 'The camera guides the customer to align the passport biodata page. Optical capture extracts all fields and verifies ICAO 9303 MRZ check digits automatically.',
        system: 'Document authenticity checks inspect security features, font consistency, expiry validity, and cross-validate the visual zone against the Machine Readable Zone (MRZ).',
        trace: 'ICAO 9303 MRZ Checksum: PASS · Forgery & Screen-Replay Check: PASS\nExtracted: GBR / SMITH<<ALEXANDER / P01234567',
        tags: ['ICAO 9303 MRZ', 'Tamper Detection', 'Fast Capture'],
        screen: { type: 'passport-scan' }
      },
      {
        phase: 'Step 3 · iBeta L1 Passive Liveness',
        title: 'Single passive selfie + 1:1 face match',
        user: 'The customer takes a single natural selfie with zero head-turn gestures. Passive liveness confirms a real live person is present and matches against the passport photo.',
        system: 'ISO/IEC 30107-3 iBeta Level 1 PAD certified passive liveness (0% IAPAR) evaluates depth, texture, and spoofing cues alongside 1:1 biometric comparison (96.9% similarity).',
        trace: 'POST /idv/passport/verify\n→ { "pad": "iBeta_L1_PASS", "iapar": "0%", "faceSimilarity": 0.969 }',
        tags: ['iBeta Level 1 PAD', 'ISO/IEC 30107-3', '96.9% Face Match'],
        screen: {
          type: 'face',
          title: 'Passive Liveness & Face Match',
          sub: 'Single selfie — ISO/IEC 30107-3 iBeta Level 1 PAD',
          m1k: 'Passive PAD',
          m1v: 'iBeta L1 PASS',
          m2k: 'Passport Match',
          m2v: '96.9% Match'
        }
      },
      {
        phase: 'Step 4 · Review Extracted Data',
        title: 'Auto-filled passport profile ready to confirm',
        user: 'Extracted passport details populate the policy form cleanly for one-tap customer confirmation.',
        system: 'GovVerify returns a structured JSON decision (status: "Approved") with confidence scores, MRZ fields, and expiry validation directly to the insurer’s backend.',
        trace: 'RETURN JSON → { "status": "Approved", "country": "GBR", "expiry": "2032-11-30" }',
        tags: ['Structured JSON', 'Auto-Fill Ready', 'One-Tap Confirm'],
        screen: {
          type: 'autofill',
          tone: 'gold',
          banner: 'Passport & Liveness Approved (GBR)',
          cta: 'Confirm & Complete Onboarding',
          fields: [
            { k: 'Full Name', v: SAMPLE.overseas.name },
            { k: 'Nationality', v: SAMPLE.overseas.nationality },
            { k: 'Passport No.', v: SAMPLE.overseas.passportNo },
            { k: 'Date of Birth', v: SAMPLE.overseas.dob },
            { k: 'Expiry Date', v: SAMPLE.overseas.expiry }
          ]
        }
      },
      {
        phase: 'Step 5 · Approved & Images Purged',
        title: 'Overseas eKYC complete with zero retention',
        user: 'The overseas customer moves straight to policy confirmation without waiting for manual back-office passport checks.',
        system: 'Raw passport and selfie images are discarded immediately after the insurer collects the verified payload, maintaining strict PDPO data minimisation across all three customer segments.',
        trace: 'STATUS: APPROVED · Ref: INT-20261230-31048\nRaw Biometric & Document Images: PURGED IMMEDIATELY',
        tags: ['Global Coverage', 'Zero Image Retention', 'Unified GovVerify API'],
        screen: {
          type: 'success',
          title: 'Overseas Verification Complete',
          sub: 'Passport MRZ and passive liveness approved via GovVerify.',
          card: { av: 'AS', name: SAMPLE.overseas.name, line: `Policy ${SAMPLE.overseas.policy} · GBR Passport` },
          audit: 'MRZ Checksum: VALID · iBeta L1 PAD: PASS (0% IAPAR)\nRaw Images & PII Cache: PURGED'
        }
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* 4. END-TO-END ARCHITECTURE & COMPLIANCE                            */
  /* ------------------------------------------------------------------ */
  {
    id: 'e2e-architecture',
    accent: 'arch',
    icon: 'arch',
    label: 'End-to-End Architecture',
    blurb: '2 APIs · AWS HK Silo · GBA · Zero PII (5 steps)',
    steps: [
      {
        phase: 'Architecture 1 / 5 · Integration Model',
        title: 'Insurer owns UI/UX; Fill Easy powers eKYC APIs',
        user: 'Customers stay inside the insurer’s native Mobile App and Web Portal from start to finish — preserving full brand trust and existing journey controls.',
        system: 'The insurer’s IT team integrates only 2 REST APIs for iAM Smart (Auth/e-ME/Sign) plus Fill Easy’s lightweight Mobile NFC SDK & /nfc/callback webhook for China NFC — no monolithic vendor lock-in.',
        trace: 'Insurer App / Web ──(HTTPS mTLS / JWE)──▶ Fill Easy GovVerify Gateway\n2 REST APIs (iAM Smart) + Native NFC SDK (China eID)',
        tags: ['Client-Integrated', 'Insurer Owns UX', 'Minimal IT Effort'],
        screen: {
          type: 'arch',
          badge: 'Layer 1 · Integration',
          title: 'Client-Integrated API & SDK Model',
          nodes: [
            { ic: 'phone', title: 'Insurer Mobile App & Web Portal', sub: 'Insurer IT owns UI/UX, forms & policy core', cls: 'hi' },
            { ic: 'link', title: '2 REST APIs + Native NFC SDK', sub: 'iAM Smart Auth/e-ME/Sign · /nfc/callback · Passport API', cls: '' },
            { ic: 'shield-check', title: 'Fill Easy GovVerify Middleware', sub: 'Managed certs, DPO/MPS protocols & JWE crypto', cls: 'hi-gold' }
          ],
          foot: ['No UI lock-in', 'Postman & SDK Ready']
        }
      },
      {
        phase: 'Architecture 2 / 5 · Cloud Isolation',
        title: 'Dedicated siloed AWS Hong Kong tenant',
        user: 'Fast sub-5-second responses 24×7×365, engineered for peak insurance launch campaigns and branch traffic.',
        system: 'Each insurer receives an exclusive, isolated AWS Asia Pacific (Hong Kong) sub-account — zero cross-client data mixing, 99.99% contractual SLA, and ISO/IEC 27001:2022 certified controls (valid through Nov 2027).',
        trace: 'AWS Region: ap-east-1 (Hong Kong) · Dedicated Account: insurer-prod\nSLA: 99.99% Uptime · 98% Processing < 5s · ISO/IEC 27001:2022',
        tags: ['AWS Hong Kong', 'Siloed Tenant', '99.99% SLA', 'ISO 27001:2022'],
        screen: {
          type: 'arch',
          badge: 'Layer 2 · Cloud Security',
          title: 'Exclusive Siloed AWS HK Sub-Account',
          nodes: [
            { ic: 'lock', title: 'Dedicated AWS HK (ap-east-1)', sub: 'Single-tenant VPC, KMS keys & IP allow-listing', cls: 'hi' },
            { ic: 'shield-check', title: 'ISO/IEC 27001:2022 Certified', sub: 'Renewed cert valid to Nov 2027 · 24/7 monitoring', cls: 'hi-ok' },
            { ic: 'cog', title: '99.99% SLA · < 5s Processing', sub: '24/7 Critical/High 1-hr response & auto-failover', cls: '' }
          ],
          foot: ['Zero multi-tenant mixing', 'HK Data Residency']
        }
      },
      {
        phase: 'Architecture 3 / 5 · Cross-Border Legal Basis',
        title: 'AWS China ↔ HK corridor under GBA #202500031',
        user: 'Mainland visitors verify seamlessly in Hong Kong or cross-border while meeting both Mainland PIPL and Hong Kong PDPO rules.',
        system: 'Fill Easy operates a private AWS Direct Connect / Transit Gateway between Mainland China (Nansha) and AWS Hong Kong under filed Guangdong CAC GBA Standard Contract No. 202500031 (valid to 2054; PIPL Art. 38 compliant). Per MPS licensing & GBA filing, this transit layer remains Fill Easy–hosted.',
        trace: 'MPS 3rd Institute ⇄ AWS CN (Nansha) ══[Private Direct Connect]══▶ AWS HK\nLegal Basis: GBA Standard Contract #202500031 (Valid to 2054)',
        tags: ['GBA #202500031', 'PIPL Art. 38', 'Fill Easy Hosted Corridor'],
        screen: {
          type: 'arch',
          badge: 'Layer 3 · Cross-Border',
          title: 'Lawful Mainland → HK Data Corridor',
          nodes: [
            { ic: 'id-card', title: 'PRC MPS Third Research Institute', sub: 'Authoritative China eID Golden Source', cls: '' },
            { ic: 'lock', title: 'Private AWS Direct Connect (Nansha ↔ HK)', sub: 'No public internet transit · Fill Easy managed', cls: 'hi' },
            { ic: 'file-check', title: 'GBA Standard Contract #202500031', sub: 'Guangdong CAC filed · Valid to 2054 · PIPL Art. 38', cls: 'hi-gold' }
          ],
          foot: ['No public internet', 'PIPL + PDPO Aligned']
        }
      },
      {
        phase: 'Architecture 4 / 5 · Zero Persistent PII',
        title: 'End-to-end JWE encryption & ≤18-min auto-purge',
        user: 'Personal identity data flows strictly for the customer’s active application — never stored, mined, or retained by a third-party vendor.',
        system: 'Every verified payload is JWE-encrypted (RSA-OAEP-256 + A256GCM), held transiently in memory for at most 18 minutes pending insurer pickup, and permanently purged immediately upon collection. Only non-PII transaction IDs remain for audit & billing.',
        trace: 'JWE Payload → Insurer Pulls Once → Immediate Memory Wipe (Hard TTL 18m)\nPersistent PII Stored on Fill Easy: 0 Bytes',
        tags: ['Zero Persistent PII', '≤18m Hard TTL', 'PDPO Minimisation'],
        screen: {
          type: 'arch',
          badge: 'Layer 4 · Privacy by Design',
          title: 'Zero-Retention Transient Cache Pipeline',
          nodes: [
            { ic: 'lock', title: 'End-to-End JWE Encryption', sub: 'Short-lived encipherment keys · HK Post e-Cert', cls: 'hi' },
            { ic: 'cog', title: 'Transient Cache (Max 18 Min TTL)', sub: 'Deleted immediately on insurer collection', cls: 'hi-gold' },
            { ic: 'check', title: 'Non-PII Audit Metadata Only', sub: 'Timestamp, status & billing ref — zero PII stored', cls: 'hi-ok' }
          ],
          foot: ['0B PII at rest', 'Audit-ready logs']
        }
      },
      {
        phase: 'Architecture 5 / 5 · Delivery & Regulatory Readiness',
        title: 'Standalone or modular go-live in 6–12 weeks',
        user: 'Insurers can launch China MPS NFC first (~6–8 weeks) and/or iAM Smart+ (~3 months) under independent standalone SOWs — with zero wasted upfront commitment.',
        system: 'Mapped directly to HKIA GL14, HKMA AMLO, PDPO, ETO Cap. 553, and DPO SRAA/PIA requirements — proven in live production across leading Hong Kong insurers.',
        trace: 'Timeline: China MPS NFC ~6–8 wks (45 BD) | iAM Smart+ ~3 mos (54 BD)\nCompliance: HKIA GL14 · PDPO · PIPL · DPO SRAA/PIA Ready',
        tags: ['China NFC: 6–8 Wks', 'iAM Smart: ~3 Mos', 'HKIA GL14', 'Proven in HK Insurance'],
        screen: {
          type: 'arch',
          badge: 'Layer 5 · Go-Live Plan',
          title: 'Modular Rollout Roadmap',
          nodes: [
            { ic: 'nfc', title: 'Track A · China MPS eID NFC (~6–8 Wks)', sub: 'Env & SDK (10 BD) → SIT/UAT (21 BD) → Go-Live (14 BD)', cls: 'hi' },
            { ic: 'iam', title: 'Track B · HKSAR iAM Smart+ (~3 Mos)', sub: 'Sandbox (5 BD) → ITE/UAT (21 BD) → DPO Prod (28 BD)', cls: 'hi-gold' },
            { ic: 'shield-check', title: 'HKIA GL14 · DPO · GBA Ready', sub: 'Separate standalone SOWs · 100% annual quota rollover', cls: 'hi-ok' }
          ],
          foot: ['Modular standalone SOWs', 'Dedicated Fill Easy PM']
        }
      }
    ]
  }
];

/* ========================= WEB PORTAL JOURNEYS ========================= */
const JOURNEYS_WEB = [
  {
    id: 'web-hk-iamsmart',
    accent: 'iam',
    icon: 'iam',
    label: 'HK Residents · iAM Smart+',
    blurb: 'Desktop QR → Phone Consent → Auto-Fill & e-Sign (5 steps)',
    steps: [
      {
        phase: 'Web 1 / 5 · Portal Start',
        title: 'Choose iAM Smart on the Web Portal',
        user: 'On desktop (portal.insurer-demo.hk), the Hong Kong applicant selects "Verify with iAM Smart (智方便)" to skip typing personal details.',
        system: 'The insurer Web backend requests a QR authentication & e-ME session from Fill Easy GovVerify on AWS HK.',
        trace: 'POST /iamsmart/v2/request/auth { "channel": "WEB_QR", "scope": ["eidapi_auth", "eidapi_formFilling"] }',
        tags: ['Web Portal', 'Cross-Device QR', 'iAM Smart'],
        screen: { type: 'web-start', active: 'iam' },
        phone: { type: 'idle', hint: 'Open iAM Smart to scan QR' }
      },
      {
        phase: 'Web 2 / 5 · QR Scan & Phone Consent',
        title: 'Scan desktop QR & approve in iAM Smart app',
        user: 'The portal displays an animated iAM Smart QR code. The applicant scans it with their phone and approves sharing verified e-ME attributes via Face ID.',
        system: 'As soon as the customer taps Authorise on the phone, DPO pushes the authorisation token to Fill Easy GovVerify, which decrypts the JWE payload and notifies the browser session.',
        trace: 'Web Poll / Webhook ← DPO Token Confirmed · JWE Decrypted (AWS HK)',
        tags: ['QR Hand-Off', 'Biometric Approval', 'Zero Typing'],
        screen: { type: 'web-qr', mode: 'iam', state: 'waiting' },
        phone: { type: 'iam-consent', mode: 'auth' }
      },
      {
        phase: 'Web 3 / 5 · Desktop Form Auto-Fill',
        title: 'Web proposal auto-filled with verified e-ME data',
        user: 'The browser automatically refreshes with CHAN Tai Man’s official HKID, DOB, and verified HK address locked in.',
        system: 'The insurer Web portal receives the decrypted GovVerify JSON over HTTPS. Fill Easy’s transient cache purges within ≤18 minutes.',
        trace: 'GET /iamsmart/v2/profile/gv_hk_88421 → 200 OK · 5 Verified e-ME Fields',
        tags: ['Instant Auto-Fill', '100% Accuracy', 'Zero PII Stored'],
        screen: {
          type: 'web-autofill',
          tone: 'iam',
          banner: 'Verified by HKSAR iAM Smart (e-ME) — Auto-Filled',
          cta: 'Sign Proposal with iAM Smart+',
          fields: [
            { k: 'English Name', v: SAMPLE.hk.nameEn },
            { k: 'Chinese Name', v: SAMPLE.hk.nameZh },
            { k: 'HKID Number', v: SAMPLE.hk.hkid },
            { k: 'Date of Birth', v: SAMPLE.hk.dob },
            { k: 'Verified Address', v: 'Taikoo Shing, Hong Kong' },
            { k: 'Source Assurance', v: 'HKSAR DPO e-ME' }
          ]
        },
        phone: { type: 'idle', hint: 'Review form on desktop', ok: true }
      },
      {
        phase: 'Web 4 / 5 · iAM Smart+ Digital Sign',
        title: 'Sign desktop proposal on phone via iAM Smart+',
        user: 'The applicant scans the signing QR (or receives a push prompt) and digitally signs the policy proposal in iAM Smart+.',
        system: 'GovVerify validates the ETO Cap. 553 digital signature against the proposal SHA-256 hash and returns the signed proof to the insurer.',
        trace: 'POST /iamsmart/v2/request/sign → ETO Cap. 553 Signature Verified',
        tags: ['iAM Smart+ e-Sign', 'ETO Cap. 553', 'Cross-Device'],
        screen: { type: 'web-qr', mode: 'iam', state: 'confirmed', sign: true },
        phone: { type: 'iam-consent', mode: 'sign' }
      },
      {
        phase: 'Web 5 / 5 · Completed',
        title: 'Web policy signed & verified end-to-end',
        user: 'The Web portal displays immediate confirmation with a downloadable signed policy receipt.',
        system: 'Full DPO audit trail stored in the insurer’s core; zero PII remains on Fill Easy’s AWS HK infrastructure.',
        trace: 'STATUS: APPROVED · Audit Ref: IAM-WEB-88421 · Cache Purged (0B)',
        tags: ['HKIA GL14 Ready', 'End-to-End Web', 'Zero PII Retained'],
        screen: {
          type: 'web-success',
          title: 'Policy Application Signed & Approved',
          sub: 'Verified via HKSAR iAM Smart+ e-ME & Digital Signing on Web Portal.',
          card: { av: '陳', name: `${SAMPLE.hk.nameEn} · ${SAMPLE.hk.nameZh}`, line: `Policy ${SAMPLE.hk.policy} · iAM Smart+` }
        },
        phone: { type: 'idle', hint: 'Signed & completed', ok: true }
      }
    ]
  },
  {
    id: 'web-mcv-nfc',
    accent: 'nfc',
    icon: 'nfc',
    label: 'MCV Visitors · China MPS NFC',
    blurb: 'Web QR Hand-Off → Mobile NFC Tap → Voucher (5 steps)',
    steps: [
      {
        phase: 'Web 1 / 5 · Start MCV Web Flow',
        title: 'Select Mainland China ID NFC on Web Portal',
        user: 'Because web browsers cannot invoke NFC hardware directly, the Web portal seamlessly bridges to the customer’s phone (or agent mobile SDK) via a one-time QR code.',
        system: 'GovVerify creates a cross-device NFC hand-off session bound to the browser tab and the client’s dedicated AWS HK tenant.',
        trace: 'POST /nfc/session/handoff → { "sessionId": "mcv_qr_50912", "bridge": "MOBILE_SDK" }',
        tags: ['Browser-to-Mobile Bridge', 'No Manual Typing', 'MPS eID'],
        screen: { type: 'web-start', active: 'nfc' },
        phone: { type: 'idle', hint: 'Scan QR on Web Portal' }
      },
      {
        phase: 'Web 2 / 5 · QR-to-Phone NFC Tap',
        title: 'Tap PRC ID card on companion phone',
        user: 'The customer scans the QR on screen and taps their 2nd-gen PRC Resident ID card to the back of their phone.',
        system: 'The mobile NFC SDK reads the cryptographic chip and transmits encrypted data across Fill Easy’s AWS China ↔ AWS HK private corridor (GBA #202500031) to the MPS Third Research Institute.',
        trace: 'Mobile NFC SDK → AWS CN ⇄ AWS HK → MPS 3rd Institute Verified',
        tags: ['NFC Chip Read', 'GBA #202500031', 'Private AWS Corridor'],
        screen: { type: 'web-handoff', state: 'waiting' },
        phone: { type: 'nfc' }
      },
      {
        phase: 'Web 3 / 5 · Live Face Match on Phone',
        title: 'Complete 1:1 MPS portrait liveness check',
        user: 'Right after the NFC tap, the phone captures one passive selfie and confirms a 98.4% match with the official MPS portrait while the browser updates live.',
        system: 'GovVerify delivers the verified chip payload + signed MPS PDF voucher back to the waiting desktop session via /nfc/callback (200 OK).',
        trace: 'POST /nfc/callback → 200 OK · Face Match 98.4% · Voucher Ready',
        tags: ['1:1 MPS Portrait', 'Live Web Sync', 'Anti-Spoofing'],
        screen: { type: 'web-handoff', state: 'received' },
        phone: {
          type: 'face',
          title: 'Liveness & MPS Face Match',
          sub: 'Matched against MPS Golden Source portrait',
          m1k: 'PAD Liveness',
          m1v: 'PASS (Live)',
          m2k: 'MPS Match',
          m2v: '98.4%'
        }
      },
      {
        phase: 'Web 4 / 5 · Web Auto-Fill + Voucher',
        title: 'Desktop form populated + MPS PDF voucher ready',
        user: 'LI MING’s verified PRC ID details appear immediately in the desktop browser alongside the verifiable MPS X.509 RSA-SHA256 PDF voucher.',
        system: 'The Web portal displays the auto-filled fields and attaches the signed voucher directly to the MCV underwriting file.',
        trace: 'Voucher: CN=公安部第三研究所 · SHA256withRSA · Standard PDF Verified',
        tags: ['MPS Signed Voucher', 'Zero Typing', '100% Chip Accuracy'],
        screen: {
          type: 'web-autofill',
          tone: 'pri',
          banner: 'Verified by China MPS eID — Data Received from Phone',
          cta: 'Confirm & Submit MCV Application',
          voucher: {
            title: 'MPS-Signed PDF Voucher Attached',
            meta: 'X.509 v3 · SHA256withRSA · CN=公安部第三研究所',
            tag: 'VALID CERT'
          },
          fields: [
            { k: 'Full Name', v: `${SAMPLE.mcv.nameZh} (${SAMPLE.mcv.nameEn})` },
            { k: 'PRC ID No.', v: '110101•••••••1234' },
            { k: 'Date of Birth', v: SAMPLE.mcv.dob },
            { k: 'Valid Until', v: SAMPLE.mcv.validUntil }
          ]
        },
        phone: { type: 'idle', hint: 'Sent to desktop portal', ok: true }
      },
      {
        phase: 'Web 5 / 5 · Completed',
        title: 'MCV web onboarding approved & purged',
        user: 'The MCV customer’s policy onboarding completes in under 35 seconds with bank-grade compliance evidence.',
        system: 'Zero persistent PII stored by Fill Easy; full GBA #202500031 & MPS voucher proof retained solely inside the insurer’s systems.',
        trace: 'STATUS: APPROVED · GBA #202500031 Logged · Transient Cache Purged',
        tags: ['PIPL + PDPO', 'Zero PII Retained', 'HKIA GL14 Ready'],
        screen: {
          type: 'web-success',
          title: 'MCV Verification Complete',
          sub: 'China Resident ID NFC chip verified with MPS Golden Source & signed voucher archived.',
          card: { av: '李', name: `${SAMPLE.mcv.nameZh} · ${SAMPLE.mcv.nameEn}`, line: `Policy ${SAMPLE.mcv.policy} · MPS eID` }
        },
        phone: { type: 'idle', hint: 'Done · Verified', ok: true }
      }
    ]
  },
  {
    id: 'web-overseas-passport',
    accent: 'pass',
    icon: 'passport',
    label: 'Overseas · Passport OCR',
    optBadge: 'Optional',
    blurb: 'Desktop QR → Phone Camera Scan & Liveness (4 steps)',
    steps: [
      {
        phase: 'Web 1 / 4 · Overseas Web Start',
        title: 'Select Overseas Passport on Web Portal',
        user: 'An overseas applicant chooses "Overseas Passport (海外護照驗證)" on desktop and scans a QR code to use their smartphone’s high-res camera.',
        system: 'GovVerify generates a short-lived Hosted Link QR bound to the desktop session (220+ countries & territories supported).',
        trace: 'POST /idv/passport/session { "channel": "WEB_HOSTED_QR" } → 200 OK',
        tags: ['Optional Module', 'Hosted Link QR', '220+ Countries'],
        screen: { type: 'web-start', active: 'pass' },
        phone: { type: 'idle', hint: 'Scan QR to capture passport' }
      },
      {
        phase: 'Web 2 / 4 · Mobile Passport & Liveness',
        title: 'Scan passport MRZ & single passive selfie',
        user: 'On their phone, the applicant captures the passport biodata page and takes one passive selfie — no app download required.',
        system: 'ICAO 9303 MRZ checksum, authenticity checks, and ISO/IEC 30107-3 iBeta Level 1 PAD passive liveness (0% IAPAR) complete in ~3 seconds.',
        trace: 'POST /idv/passport/verify → { "mrz": "VALID", "pad": "iBeta_L1_PASS", "match": 0.969 }',
        tags: ['Zero App Download', 'iBeta L1 PAD', '96.9% Match'],
        screen: { type: 'web-qr', mode: 'pass', state: 'confirmed' },
        phone: { type: 'passport-scan' }
      },
      {
        phase: 'Web 3 / 4 · Desktop Auto-Fill',
        title: 'Verified passport details synced to browser',
        user: 'ALEXANDER SMITH’s verified passport fields appear cleanly on desktop for one-click confirmation.',
        system: 'GovVerify pushes the structured approval JSON to the insurer’s web backend and discards raw document & selfie images immediately.',
        trace: 'RETURN JSON → { "status": "Approved", "passportNo": "P01234567", "imagesPurged": true }',
        tags: ['Structured JSON', 'Zero Image Retention', 'Instant Sync'],
        screen: {
          type: 'web-autofill',
          tone: 'gold',
          banner: 'Passport MRZ & iBeta L1 Passive Liveness Approved',
          cta: 'Confirm & Complete Onboarding',
          fields: [
            { k: 'Full Name', v: SAMPLE.overseas.name },
            { k: 'Nationality', v: SAMPLE.overseas.nationality },
            { k: 'Passport No.', v: SAMPLE.overseas.passportNo },
            { k: 'Expiry Date', v: SAMPLE.overseas.expiry }
          ]
        },
        phone: { type: 'idle', hint: 'Verified · Return to desktop', ok: true }
      },
      {
        phase: 'Web 4 / 4 · Completed',
        title: 'Overseas web onboarding complete',
        user: 'The overseas customer proceeds straight to policy confirmation with zero manual back-office friction.',
        system: 'All three customer segments (HK, MCV, Overseas) share one unified GovVerify AWS HK architecture.',
        trace: 'STATUS: APPROVED · Ref: INT-WEB-31048 · 0B PII Retained',
        tags: ['Unified Platform', 'Global Coverage', 'PDPO Compliant'],
        screen: {
          type: 'web-success',
          title: 'Overseas Onboarding Approved',
          sub: 'Passport MRZ and passive liveness verified on Web Portal.',
          card: { av: 'AS', name: SAMPLE.overseas.name, line: `Policy ${SAMPLE.overseas.policy} · GBR Passport` }
        },
        phone: { type: 'idle', hint: 'Completed', ok: true }
      }
    ]
  },
  {
    id: 'web-e2e-architecture',
    accent: 'arch',
    icon: 'arch',
    label: 'End-to-End Architecture',
    blurb: 'Full System Topology · Security · Rollout (4 steps)',
    steps: [
      {
        phase: 'Architecture 1 / 4 · Unified Topology',
        title: 'One AWS HK tenant across Mobile, Web & Agent iPad',
        user: 'Whether a customer applies on mobile, desktop web, or face-to-face with an agent, every journey routes through one clean insurer integration.',
        system: 'Insurer IT connects to a dedicated siloed AWS Hong Kong GovVerify sub-account via 2 REST APIs (iAM Smart) + Native NFC SDK & /nfc/callback (China MPS eID) + Optional Passport API.',
        trace: 'Insurer Channels (App / Web / Agent) ──mTLS──▶ GovVerify AWS HK Silo',
        tags: ['Dedicated AWS HK', '2 APIs + NFC SDK', '99.99% SLA'],
        screen: {
          type: 'web-arch',
          badge: 'End-to-End Topology',
          title: 'Insurer ↔ Fill Easy GovVerify Unified Integration',
          cards: [
            { ic: 'phone', title: '1. Insurer Channels', sub: 'Mobile App, Web Portal & Agent iPad. Insurer retains full UI/UX & policy core ownership.', cls: 'hi' },
            { ic: 'shield-check', title: '2. GovVerify AWS HK Silo', sub: 'Dedicated ap-east-1 sub-account, ISO 27001:2022, 99.99% SLA, JWE crypto & ≤18m TTL.', cls: 'hi-gold' },
            { ic: 'file-check', title: '3. Gov Golden Sources', sub: 'HKSAR DPO iAM Smart+, PRC MPS 3rd Institute (via GBA #202500031) & Global Passport.', cls: 'hi-ok' }
          ]
        },
        phone: { type: 'idle', hint: 'Mobile SDK & QR Bridge' }
      },
      {
        phase: 'Architecture 2 / 4 · Cross-Border Corridor',
        title: 'Private AWS China ↔ HK Direct Connect (GBA #202500031)',
        user: 'Mainland visitor NFC verifications run lawfully and reliably without touching the public internet.',
        system: 'Fill Easy’s Mainland China (Nansha) node connects to AWS Hong Kong over private AWS Direct Connect / Transit Gateway under filed Guangdong CAC GBA Standard Contract #202500031 (valid to 2054).',
        trace: 'MPS 3rd Institute ⇄ AWS CN (Nansha) ══Direct Connect══▶ AWS HK (Dedicated Silo)',
        tags: ['GBA #202500031', 'PIPL Art. 38', 'Fill Easy Hosted'],
        screen: {
          type: 'web-arch',
          badge: 'Cross-Border Compliance',
          title: 'Lawful Mainland → Hong Kong Transit Corridor',
          cards: [
            { ic: 'nfc', title: 'MPS Third Research Institute', sub: 'Cryptographic verification of 2nd-gen PRC ID chips & issuance of X.509 RSA-SHA256 PDF vouchers.', cls: '' },
            { ic: 'lock', title: 'Private AWS Direct Connect', sub: 'Encrypted Nansha ↔ HK corridor operated by Fill Easy per MPS licensing & GBA requirements.', cls: 'hi' },
            { ic: 'shield-check', title: 'GBA Contract #202500031', sub: 'Guangdong CAC filed standard contract (valid to 2054), aligning PIPL Art. 38 & HK PDPO.', cls: 'hi-gold' }
          ]
        },
        phone: { type: 'idle', hint: 'Encrypted NFC APDU' }
      },
      {
        phase: 'Architecture 3 / 4 · Zero Persistent PII',
        title: 'Short-lived JWE encryption & ≤18-minute purge',
        user: 'Sensitive personal data is never left sitting in a third-party vendor database.',
        system: 'All payloads are JWE-encrypted end-to-end, cached transiently for at most 18 minutes until the insurer collects them, and deleted immediately upon pickup.',
        trace: 'JWE Envelope → Insurer Collects → Immediate Purge (Hard TTL 18m · 0B PII)',
        tags: ['End-to-End JWE', '≤18m TTL', 'Zero PII at Rest'],
        screen: {
          type: 'web-arch',
          badge: 'Security & Privacy by Design',
          title: 'Zero Persistent PII Data Lifecycle',
          cards: [
            { ic: 'lock', title: 'JWE Encryption', sub: 'HK Post e-Cert (O_E_S) & rotating keys protect every payload in transit and memory.', cls: 'hi' },
            { ic: 'cog', title: '≤ 18-Min Transient Cache', sub: 'Payload auto-deletes on first pull or hard 18-minute timeout — zero long-term storage.', cls: 'hi-gold' },
            { ic: 'check', title: 'Non-PII Audit Logs', sub: 'Only anonymised timestamps, status codes & billing IDs retained for SLA and audits.', cls: 'hi-ok' }
          ]
        },
        phone: { type: 'idle', hint: '0B PII retained', ok: true }
      },
      {
        phase: 'Architecture 4 / 4 · Modular Standalone Rollout',
        title: 'Launch China NFC (6–8 wks) & iAM Smart+ (~3 mos)',
        user: 'Insurers can procure and deploy each capability independently under clean standalone SOWs — aligned to their release calendar.',
        system: 'Dedicated Fill Easy PM manages DPO Sandbox/ITE/Prod filings, MPS onboarding, SIT/UAT support, and HKIA GL14 / SRAA / PIA documentation.',
        trace: 'Standalone SOW 1: iAM Smart+ (54 BD) | Standalone SOW 2: China MPS NFC (45 BD)',
        tags: ['Standalone SOWs', 'HKIA GL14 Ready', '100% Quota Rollover'],
        screen: {
          type: 'web-arch',
          badge: 'Delivery Roadmap',
          title: 'Modular Go-Live Tracks',
          cards: [
            { ic: 'nfc', title: 'China MPS NFC (~6–8 Wks)', sub: 'Standalone SOW · 45 BD delivery · SDK + /nfc/callback + X.509 voucher validation.', cls: 'hi' },
            { ic: 'iam', title: 'HKSAR iAM Smart+ (~3 Mos)', sub: 'Standalone SOW · 54 BD delivery · DPO Sandbox, ITE, HK Post e-Cert & Production.', cls: 'hi-gold' },
            { ic: 'passport', title: 'Overseas Passport (Optional)', sub: 'Add anytime on same AWS HK tenant · 220+ countries + iBeta L1 Passive Liveness.', cls: 'hi-ok' }
          ]
        },
        phone: { type: 'idle', hint: 'Ready for UAT', ok: true }
      }
    ]
  }
];
