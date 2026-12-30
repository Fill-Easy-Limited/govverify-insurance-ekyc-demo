/* =====================================================================
   GovVerify · End-to-End Insurance eKYC Onboarding Demo — Fill Easy
   app.js — Renders Mobile App, Web Portal + Companion Phone
   ===================================================================== */
(function () {
  'use strict';

  const ICONS = {
    phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><line x1="10" y1="18.3" x2="14" y2="18.3"/>',
    desktop: '<rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M8.5 20.5h7M12 16.5v4"/>',
    iam: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.9 7.5 10 4.4-2.1 7.5-5.4 7.5-10V6L12 3Z"/><circle cx="12" cy="10.2" r="2.2"/><path d="M8.7 15.6c.7-1.6 2-2.3 3.3-2.3s2.6.7 3.3 2.3"/>',
    nfc: '<path d="M6.5 8.5a7 7 0 0 1 11 0"/><path d="M9 11.2a3.6 3.6 0 0 1 6 0"/><circle cx="12" cy="14.4" r="1.2" fill="currentColor" stroke="none"/>',
    passport: '<rect x="4.5" y="2.5" width="15" height="19" rx="2.2"/><circle cx="12" cy="10.5" r="3.5"/><path d="M8.5 10.5h7M12 7a5.5 5.5 0 0 1 0 7M12 7a5.5 5.5 0 0 0 0 7"/><line x1="8.5" y1="17.5" x2="15.5" y2="17.5"/>',
    arch: '<rect x="3" y="3" width="7" height="6" rx="1.4"/><rect x="14" y="3" width="7" height="6" rx="1.4"/><rect x="8.5" y="15" width="7" height="6" rx="1.4"/><path d="M6.5 9v3h11V9M12 12v3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c0-4 3.4-6 7.5-6s7.5 2 7.5 6"/>',
    cog: '<circle cx="12" cy="12" r="3.1"/><path d="M12 2.6v3M12 18.4v3M2.6 12h3M18.4 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19"/>',
    'shield-check': '<path d="M12 2.5 4.5 5.4v5.7c0 4.8 3.2 8.1 7.5 10.4 4.3-2.3 7.5-5.6 7.5-10.4V5.4L12 2.5Z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8.3 12.4l2.5 2.5 4.9-5.3"/>',
    'id-card': '<rect x="2" y="5" width="20" height="14" rx="2.6"/><circle cx="8" cy="11" r="2.2"/><path d="M4.8 16c.6-1.6 2-2.3 3.2-2.3s2.6.7 3.2 2.3"/><line x1="14" y1="10" x2="19" y2="10"/><line x1="14" y1="13.5" x2="18" y2="13.5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2.6"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    link: '<path d="M9.5 14.5 14.5 9.5"/><path d="M10.8 6.6 12.4 5a4 4 0 0 1 5.7 5.7l-1.6 1.6"/><path d="M13.2 17.4 11.6 19a4 4 0 0 1-5.7-5.7l1.6-1.6"/>',
    wifi: '<path d="M4.5 11.5a11 11 0 0 1 15 0"/><path d="M7.8 15a6.4 6.4 0 0 1 8.4 0"/><circle cx="12" cy="18.3" r="1.2" fill="currentColor" stroke="none"/>',
    'chevron-right': '<path d="M9 5l7 7-7 7"/>',
    'file-check': '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/><path d="M8.6 14.5l2 2 3.4-3.4"/>',
    face: '<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M9 9.2v.8M15 9.2v.8"/><path d="M9.2 14.5c1.4 1.2 4.2 1.2 5.6 0"/>',
    scan: '<path d="M4 8V6.5A2.5 2.5 0 0 1 6.5 4H8M16 4h1.5A2.5 2.5 0 0 1 20 6.5V8M20 16v1.5a2.5 2.5 0 0 1-2.5 2.5H16M8 20H6.5A2.5 2.5 0 0 1 4 17.5V16"/><line x1="4.5" y1="12" x2="19.5" y2="12"/>',
    login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>',
    sim: '<path d="M6 3h8l4 4v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><rect x="8" y="11" width="8" height="6" rx="1"/><line x1="12" y1="11" x2="12" y2="17"/>'
  };

  function svg(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  const CHECK_BIG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
  const PLAY_SVG = '<svg viewBox="0 0 24 24" class="pp" aria-hidden="true"><path d="M8 5.1 19 12 8 18.9Z"/></svg>';
  const PAUSE_SVG = '<svg viewBox="0 0 24 24" class="pp" aria-hidden="true"><rect x="7" y="5" width="3.5" height="14" rx="1.2"/><rect x="13.5" y="5" width="3.5" height="14" rx="1.2"/></svg>';

  const BRAND_MARK = (sizeCls, inv) => `
    <span class="brand ${sizeCls || 'brand--sm'} ${inv ? 'brand--inv' : ''}">
      <span class="brand__badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2.5 4.5 5.5v5.6c0 4.7 3.2 8 7.5 10.3 4.3-2.3 7.5-5.6 7.5-10.3V5.5L12 2.5Z"/>
          <path d="M8.8 12l2.2 2.2 4.3-4.5"/>
        </svg>
      </span>
      <span class="brand__txt"><b>InsurePortal</b><small>GOVVERIFY DEMO</small></span>
    </span>`;

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const sb = (light) => `<div class="sb ${light ? 'sb--light' : ''}"><b>9:41</b><span class="sb__r">5G ${svg('wifi')}<i class="bat"></i></span></div>`;
  const appbar = (tag) => `<div class="appbar">${BRAND_MARK('brand--sm')}<span class="appbar__sp"></span><span class="appbar__tag">${tag || 'eKYC'}</span></div>`;
  const finger = (on) => on ? '<span class="finger">👆</span>' : '';
  const imsLogo = (white, w, h) => `<img class="ims-img" src="assets/img/iamsmart-tag-${white ? 'white' : 'color'}.svg" width="${w || 20}" height="${h || 25}" alt="iAM Smart">`;

  function qrSvg(seed) {
    const n = 23, c = 100 / n;
    let r = '<svg viewBox="0 0 100 100" class="qrsvg" aria-hidden="true"><rect width="100" height="100" fill="#fff"/>';
    const inFinder = (x, y) => (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (inFinder(x, y)) continue;
        if (((x * 7 + y * 13 + seed * 19 + x * y) % 5) < 2) {
          r += `<rect x="${(x * c).toFixed(2)}" y="${(y * c).toFixed(2)}" width="${c.toFixed(2)}" height="${c.toFixed(2)}" fill="#14151c"/>`;
        }
      }
    }
    const finder = (fx, fy) =>
      `<rect x="${fx * c}" y="${fy * c}" width="${7 * c}" height="${7 * c}" rx="${1.2 * c}" fill="#14151c"/>` +
      `<rect x="${(fx + 1) * c}" y="${(fy + 1) * c}" width="${5 * c}" height="${5 * c}" rx="${0.9 * c}" fill="#fff"/>` +
      `<rect x="${(fx + 2) * c}" y="${(fy + 2) * c}" width="${3 * c}" height="${3 * c}" rx="${0.5 * c}" fill="#14151c"/>`;
    r += finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7) + '</svg>';
    return r;
  }

  /* ======================= MOBILE SCREENS ======================= */
  function renderMobile(sc) {
    switch (sc.type) {
      case 'select': {
        const isI = sc.active === 'iam', isN = sc.active === 'nfc', isP = sc.active === 'pass';
        return `<div class="scr">
          ${sb()}${appbar('eKYC')}
          <div class="onb">
            <div class="onb__hero">
              <small>GovVerify · Smart Onboarding</small>
              <h4>Digital Policy Onboarding</h4>
              <p>Verify once with government golden sources — zero manual form typing.</p>
            </div>
            <div class="onb__lbl">Select your verification method</div>

            <div class="opt-card opt-card--iam ${isI ? 'focus tap tap--iam' : ''}">
              <div class="opt-card__ic" style="background:#fff;border:1px solid var(--iam-100)">${imsLogo(false, 20, 25)}</div>
              <div><b>HK Resident · iAM Smart+</b><span>Identity + e-ME Auto-Fill + Digital Sign</span></div>
              <span class="chev">${svg('chevron-right')}</span>${finger(isI)}
            </div>

            <div class="opt-card opt-card--nfc ${isN ? 'focus tap' : ''}">
              <div class="opt-card__ic">${svg('nfc')}</div>
              <div><b>Mainland Visitor · China ID NFC</b><span>2nd-Gen PRC ID Chip + MPS Voucher</span></div>
              <span class="chev">${svg('chevron-right')}</span>${finger(isN)}
            </div>

            <div class="opt-card opt-card--pass ${isP ? 'focus tap' : ''}">
              <div class="opt-card__ic">${svg('passport')}</div>
              <div><b>Overseas Visitor · ePassport NFC</b><span>220+ Countries · MRZ + NFC Chip + Liveness</span></div>
              <span class="chev">${svg('chevron-right')}</span>${finger(isP)}
            </div>

            <div class="onb__sec">${svg('shield-check')} Secured by Fill Easy GovVerify · Zero PII Stored</div>
          </div>
        </div>`;
      }

      case 'iam-consent': {
        const mode = sc.mode || 'auth';
        const imgSrc = mode === 'sign'
          ? 'assets/img/iam_sign.webp'
          : (mode === 'login' ? 'assets/img/iam_login.webp' : 'assets/img/iam_eme.webp');
        const altTxt = mode === 'sign'
          ? 'iAM Smart+ Digital Signing screen'
          : (mode === 'login' ? 'iAM Smart SSO Login screen' : 'iAM Smart Provide e-ME Profile screen');
        return `<div class="scr scr--real">
          ${sb(true)}
          <div class="real-screen">
            <img src="${imgSrc}" alt="${altTxt}">
            <div class="real-screen__cta-ring"></div>
            <span class="real-screen__finger">👆</span>
          </div>
        </div>`;
      }

      case 'sso-login': {
        const isI = sc.active === 'iam', isS = sc.active === 'sim';
        return `<div class="scr">
          ${sb()}${appbar('Policyholder Login')}
          <div class="onb">
            <div class="onb__hero">
              <small>GovVerify · Passwordless SSO</small>
              <h4>Welcome Back</h4>
              <p>Sign in instantly with government or carrier-verified identity — zero passwords.</p>
            </div>
            <div class="onb__lbl">Choose instant sign-in</div>

            <div class="opt-card opt-card--iam ${isI ? 'focus tap tap--iam' : ''}">
              <div class="opt-card__ic" style="background:#fff;border:1px solid var(--iam-100)">${imsLogo(false, 20, 25)}</div>
              <div><b>Login with iAM Smart</b><span>Hong Kong SSO · Biometric openID</span></div>
              <span class="chev">${svg('chevron-right')}</span>${finger(isI)}
            </div>

            <div class="opt-card ${isS ? 'focus tap' : ''}">
              <div class="opt-card__ic" style="background:#E0F2FE;color:#026AA2">${svg('sim')}</div>
              <div><b>China SIM One-Click Login</b><span>+86 China Mobile / Unicom / Telecom</span></div>
              <span class="chev">${svg('chevron-right')}</span>${finger(isS)}
            </div>

            <div class="onb__sec">${svg('lock')} Passwordless SSO · Account Bound via GovVerify</div>
          </div>
        </div>`;
      }

      case 'sim-oneclick':
        return `<div class="scr">
          ${sb()}${appbar('China SIM SSO')}
          <div class="sim-sheet">
            <span class="sim-badge">${svg('sim')} China Mobile · Carrier Gateway</span>
            <small style="font-size:.68rem;color:var(--t3);font-weight:600">Current SIM Number Detected</small>
            <div class="sim-num">+86 138 **** 8821</div>
            <div class="sim-carrier">China Mobile Authentication Service (中國移動認證)</div>
            <div class="pill-btn tap" style="background:linear-gradient(180deg,#0284C7,#0369A1)">One-Tap Login (+86 一鍵登入)${finger(true)}</div>
            <div class="sim-consent"><i>✓</i><span>I agree to authenticate this mobile number silently via China Mobile / Unicom / Telecom carrier gateway (no SMS OTP required).</span></div>
            <div class="sim-alt">Use another +86 number / SMS OTP fallback ›</div>
          </div>
        </div>`;

      case 'sim-3fv':
        return `<div class="scr">
          ${sb()}${appbar('Mobile 3FV')}
          <div class="sim-sheet" style="padding-top:.85rem">
            <span class="sim-badge">${svg('shield-check')} China Telecom 3-Factor Check</span>
            <h4 style="font-size:1rem;font-weight:800;color:var(--ink)">SIM Real-Name Binding Verified</h4>
            <div class="sim-factors">
              <div class="sim-factor"><div><small>Verified Name (MPS Chip)</small><b>${SAMPLE.mcv.nameZh} (${SAMPLE.mcv.nameEn})</b></div><span class="okpill">✓ MATCH</span></div>
              <div class="sim-factor"><div><small>PRC Resident ID</small><b>110101•••••••1234</b></div><span class="okpill">✓ MATCH</span></div>
              <div class="sim-factor"><div><small>Mainland Mobile (+86)</small><b>${SAMPLE.mcv.mobile}</b></div><span class="okpill">✓ MATCH</span></div>
              <div class="sim-factor"><div><small>Carrier Registry</small><b>China Mobile (中國移動)</b></div><span class="okpill">3FV PASS</span></div>
            </div>
            <div class="pill-btn pill-btn--green tap">Continue to Entry-Exit Check${finger(true)}</div>
          </div>
        </div>`;

      case 'nia-eer':
        return `<div class="scr">
          ${sb()}${appbar('NIA Entry-Exit')}
          <div class="sim-sheet" style="padding-top:.8rem">
            <span class="sim-badge" style="color:var(--green-d);background:var(--green-50);border-color:rgba(10,157,88,.28)">${svg('file-check')} Official NIA PDF Decrypted &amp; Verified</span>
            <h4 style="font-size:.98rem;font-weight:800;color:var(--ink)">HK Border Presence Confirmed</h4>
            <div class="nia-pdf-card">
              <div class="nia-pdf-seal">NIA<br>电子章</div>
              <div><b>国家移民管理局 · 出入境记录.pdf</b><span>SHA-256: edf2fa95…139bb89 · VALID</span></div>
            </div>
            <div class="nia-stamp" style="margin-top:.2rem">
              <div class="nia-stamp__hdr"><span>Parsed jsonData.ees[]</span><span style="color:var(--green-d)">● IN HK</span></div>
              <div class="nia-stamp__row"><span>#1 出境 · West Kowloon</span><b>2026-12-28</b></div>
              <div class="nia-stamp__row"><span>#2 入境 · HZMB Port</span><b>2026-12-15</b></div>
              <div class="nia-stamp__row"><span>Travel Document</span><b>EEP · C88••••92</b></div>
              <div class="nia-stamp__row"><span>HKIA MCV Proof</span><b style="color:var(--green-d)">Verified ✓</b></div>
            </div>
            <div class="pill-btn pill-btn--green tap">Attach Official PDF &amp; Continue${finger(true)}</div>
          </div>
        </div>`;

      case 'eer-guide':
        return `<div class="scr">
          ${sb()}${appbar('Entry-Exit (EER)')}
          <div class="sim-sheet" style="padding-top:.85rem">
            <span class="sim-badge" style="color:var(--green-d);background:var(--green-50);border-color:rgba(10,157,88,.28)">${svg('file-check')} Official NIA EER Flow</span>
            <h4 style="font-size:.98rem;font-weight:800;color:var(--ink)">Send NIA Record via WeChat</h4>
            <p style="font-size:.68rem;color:var(--t2);margin-top:.25rem">Open WeChat <b>移民局12367</b>, request your Entry-Exit Record PDF, and send it to this one-time relay email using the 6-digit PIN:</p>
            <div class="eer-copy">
              <div class="eer-copy__row"><div><small>1. One-Time Relay Email</small><b>eer@verify.demo.hk</b></div><span class="eer-copy__btn">Copy</span></div>
              <div class="eer-copy__row"><div><small>2. 6-Digit PDF Decryption PIN</small><b>847291</b></div><span class="eer-copy__btn">Copy</span></div>
            </div>
            <div class="pill-btn pill-btn--green tap">Open WeChat 移民局12367${finger(true)}</div>
            <div class="sim-alt">GovVerify automatically decrypts &amp; parses the official PDF</div>
          </div>
        </div>`;

      case 'eer-wechat':
        return `<div class="scr">
          ${sb()}
          <div class="wx-scr">
            <div class="wx-nav"><span>‹ 出入境记录</span><span class="wx-caps">··· | ◎</span></div>
            <div class="wx-hdr"><b>国家移民管理局 · 移民局12367</b>姓名：李明 · 证件号：110101••••1234 · 共 2 条</div>
            <div class="wx-list">
              <div class="wx-rec"><div class="wx-rec__tag">出境</div><div><b>2026-12-28 · 西九龙口岸</b><span>往来港澳通行证 · C88••••92</span></div></div>
              <div class="wx-rec"><div class="wx-rec__tag in">入境</div><div><b>2026-12-15 · 港珠澳大桥口岸</b><span>往来港澳通行证 · C88••••92</span></div></div>
            </div>
            <div class="wx-dim">
              <div class="wx-sheet">
                <div class="wx-sheet__t">出入境记录下载 (发送到邮箱)</div>
                <div class="wx-inp"><span>邮箱地址</span><b>eer@verify.demo.hk</b></div>
                <div class="wx-inp"><span>密码录入</span><b>847291</b></div>
                <div style="font-size:.58rem;color:#64748b;text-align:center">Official NIA signed PDF emailed directly to GovVerify relay</div>
                <div class="wx-btn tap">发送至邮箱 (Send to Email)${finger(true)}</div>
              </div>
            </div>
          </div>
        </div>`;

      case 'nfc':
        return `<div class="scr scr--nfc">
          ${sb(true)}
          <div class="nfc-sheet-wrap">
            <div class="nfc-sheet-top">GovVerify Native NFC SDK · AWS CN ↔ HK (GBA #202500031)</div>
            <div class="nfc-sheet">
              <h4>Ready to Scan</h4>
              <div class="s-nfc__ring" style="width:142px;height:142px;margin:.35rem auto .6rem">
                <span class="s-nfc__wave"></span><span class="s-nfc__wave"></span><span class="s-nfc__wave"></span>
                <div class="s-nfc__phone" style="width:52px;height:80px"></div>
                <div class="s-nfc__card" style="width:98px;height:62px;right:-22px"><span class="face"></span><span class="chip"></span></div>
              </div>
              <b style="font-size:.86rem;display:block;color:var(--ink)">Hold your China ID flat</b>
              <p>Keep your 2nd-generation PRC Resident ID steady against the top back of iPhone (~2s)</p>
              <div class="s-chip" style="margin-top:.55rem">${svg('shield-check')} MPS Third Research Institute eID</div>
              <div class="nfc-sheet__cancel">Cancel</div>
            </div>
          </div>
        </div>`;

      case 'process':
        return `<div class="scr">
          ${sb()}${appbar('GovVerify')}
          <div class="s-proc ${sc.tone === 'iam' ? 's-proc--iam' : ''}">
            <div class="s-proc__ring">
              <svg viewBox="0 0 98 98"><circle class="s-proc__track" cx="49" cy="49" r="41"/><circle class="s-proc__bar" cx="49" cy="49" r="41"/></svg>
              <div class="s-proc__ic">${svg(sc.icon)}</div>
            </div>
            <h4>${sc.title}</h4>
            <p>${sc.sub}</p>
            <div class="s-proc__chips">
              ${sc.chips.map(c => `<div>${svg('lock')} <span>${c}</span><span class="tick">✓</span></div>`).join('')}
            </div>
          </div>
        </div>`;

      case 'face':
        return `<div class="scr">
          ${sb(true)}
          <div class="s-face">
            ${sc.actions ? `<div style="display:flex;gap:.35rem;flex-wrap:wrap;justify-content:center;margin-bottom:.35rem">${sc.actions.map(a => `<span style="font-size:.62rem;font-weight:700;padding:.24rem .55rem;border-radius:99px;background:rgba(43,212,125,.18);border:1px solid rgba(43,212,125,.55);color:#86efac">✓ ${a}</span>`).join('')}</div>` : ''}
            <div class="s-face__oval">
              <svg class="s-face__sil" viewBox="0 0 80 100" fill="none" stroke="#9db2d6" stroke-width="2.2">
                <circle cx="40" cy="34" r="18"/>
                <path d="M12 88c3-18 14-27 28-27s25 9 28 27"/>
              </svg>
              <div class="s-face__scan"></div>
            </div>
            <h4>${sc.title}</h4>
            <p>${sc.sub}</p>
            <div class="s-face__metrics">
              <div class="s-face__m"><small>${sc.m1k}</small><b>${sc.m1v}</b></div>
              <div class="s-face__m"><small>${sc.m2k}</small><b>${sc.m2v}</b></div>
            </div>
          </div>
        </div>`;

      case 'passport-nfc':
        return `<div class="scr scr--nfc">
          ${sb(true)}
          <div class="nfc-sheet-wrap">
            <div class="nfc-sheet-top">GovVerify ePassport NFC · ICAO 9303 (BAC / PACE)</div>
            <div class="nfc-sheet">
              <h4>Ready to Scan</h4>
              <div class="s-nfc__ring" style="width:142px;height:142px;margin:.35rem auto .6rem">
                <span class="s-nfc__wave"></span><span class="s-nfc__wave"></span><span class="s-nfc__wave"></span>
                <div class="s-nfc__phone" style="width:52px;height:80px"></div>
                <div class="s-nfc__card" style="width:76px;height:96px;right:-14px;bottom:-6px;background:linear-gradient(145deg,#1b2b4d,#0f1b36);border:1.5px solid #d4a017;border-radius:7px;transform:rotate(8deg);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 5px">
                  <span style="font-size:.42rem;letter-spacing:.12em;color:#f5d576;font-weight:800">PASSPORT</span>
                  <span style="width:20px;height:20px;border-radius:50%;border:1.5px solid #d4a017;display:grid;place-items:center;color:#f5d576;font-size:.48rem;font-weight:800">GBR</span>
                  <span style="width:20px;height:12px;border:1.2px solid #f5d576;border-radius:2px;display:grid;place-items:center"><i style="width:5px;height:5px;border-radius:50%;background:#f5d576;display:block"></i></span>
                </div>
              </div>
              <b style="font-size:.86rem;display:block;color:var(--ink)">Hold ePassport flat against phone</b>
              <p>Keep passport cover or biodata page steady to read signed DG1/DG2 chip data &amp; SOD</p>
              <div class="s-chip" style="margin-top:.55rem">${svg('shield-check')} ICAO 9303 Passive Authentication</div>
              <div class="nfc-sheet__cancel">Cancel</div>
            </div>
          </div>
        </div>`;

      case 'passport-scan':
        return `<div class="scr">
          ${sb(true)}
          <div class="s-pass">
            <div class="s-pass__frame">
              <div class="s-pass__hdr"><span>PASSPORT · GBR</span><span>ICAO 9303</span></div>
              <div class="s-pass__body">
                <div class="s-pass__photo"></div>
                <div class="s-pass__meta">
                  <b>${SAMPLE.overseas.name}</b>
                  No: ${SAMPLE.overseas.passportNo}<br>
                  DOB: ${SAMPLE.overseas.dob} · Exp: ${SAMPLE.overseas.expiry}
                </div>
              </div>
              <div class="s-pass__mrz">P&lt;GBRSMITH&lt;&lt;ALEXANDER&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br>P012345678GBR8509214M3211302&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;04</div>
              <div class="s-pass__laser"></div>
            </div>
            <h4>Scan Passport Biodata Page</h4>
            <p>Align ICAO 9303 MRZ zone inside frame</p>
            <div class="s-chip" style="background:rgba(43,212,125,.16);color:#7cf0b4">${svg('check')} MRZ Checksum Verified</div>
          </div>
        </div>`;

      case 'autofill': {
        const isIam = sc.tone === 'iam';
        return `<div class="scr">
          ${sb()}${appbar('Auto-Fill')}
          <div class="cs">
            <div class="cs__banner ${isIam ? 'cs__banner--iam' : ''}">${isIam ? imsLogo(false, 16, 20) : svg('shield-check')} <span>${sc.banner}</span></div>
            <div class="cs__list">
              ${sc.fields.map(f => `<div class="cs__row"><span class="cs__k">${f.k}</span><span class="cs__v">${f.v} ${isIam ? imsLogo(false, 12, 15) : svg('check')}</span></div>`).join('')}
            </div>
            ${sc.voucher ? `
              <div class="voucher-card">
                <div class="voucher-card__ic">${svg('file-check')}</div>
                <div><b>${sc.voucher.title}</b><span>${sc.voucher.meta}</span></div>
                <span class="vtag">${sc.voucher.tag}</span>
              </div>` : ''}
            <div class="pill-btn ${isIam ? 'pill-btn--iam' : ''} tap">${isIam ? imsLogo(true, 15, 19) : ''} ${sc.cta}${finger(true)}</div>
          </div>
        </div>`;
      }

      case 'arch':
        return `<div class="scr">
          ${sb()}${appbar('Architecture')}
          <div class="arch">
            <span class="arch__badge">${sc.badge}</span>
            <h4>${sc.title}</h4>
            <div class="arch__flow">
              ${sc.nodes.map((n, i) => `
                <div class="arch__node ${n.cls || ''}">
                  <div class="arch__ic">${svg(n.ic)}</div>
                  <div><b>${n.title}</b><span>${n.sub}</span></div>
                </div>
                ${i < sc.nodes.length - 1 ? '<div class="arch__arrow">▼</div>' : ''}
              `).join('')}
            </div>
            <div class="arch__foot"><span>✓ ${sc.foot[0]}</span><span>✓ ${sc.foot[1]}</span></div>
          </div>
        </div>`;

      case 'success':
        return `<div class="scr">
          ${sb()}
          <div class="s-success">
            <div class="s-success__check">${CHECK_BIG}</div>
            <h4>${sc.title}</h4>
            <p class="sub">${sc.sub}</p>
            <div class="s-success__card">
              <div class="s-success__av">${sc.card.av}</div>
              <div><b>${sc.card.name}</b><span>${sc.card.line}</span></div>
              <span class="vchip">${svg('check')} Verified</span>
            </div>
            <div class="s-success__audit">${sc.audit.replace(/\n/g, '<br>')}</div>
          </div>
        </div>`;

      case 'idle':
        return `<div class="scr scr--idle">
          ${sb(true)}
          <div class="idle">
            <div class="idle__time">9:41</div>
            <div class="idle__date">Wed, 30 Dec</div>
            ${BRAND_MARK('brand--sm', true)}
            ${sc.hint ? `<div class="idle__hint ${sc.ok ? 'ok' : ''}">${sc.ok ? svg('check') : svg('scan')} ${sc.hint}</div>` : ''}
          </div>
        </div>`;
    }
    return '<div class="scr"></div>';
  }

  /* ======================= WEB PORTAL SCREENS ======================= */
  const wnav = () => `
    <div class="wnav">
      ${BRAND_MARK('brand--sm')}
      <nav class="wnav__links"><a>Individual</a><a>e-Onboarding</a><a>Policy Services</a></nav>
      <span class="wnav__right"><span class="wnav__pill">eKYC Portal</span></span>
    </div>`;

  function renderWeb(sc) {
    switch (sc.type) {
      case 'web-start': {
        const isI = sc.active === 'iam', isN = sc.active === 'nfc', isP = sc.active === 'pass';
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-grid2">
              <div class="web-hero">
                <h3>Digital Insurance Policy Onboarding</h3>
                <p>One verified integration across HK residents, MCV Mainland visitors, and overseas clients.</p>
                <ul>
                  <li>${svg('shield-check')} Official HKSAR DPO &amp; PRC MPS Golden Sources</li>
                  <li>${svg('check')} Zero manual form typing &amp; instant audit proofs</li>
                  <li>${svg('lock')} Dedicated AWS HK tenant · Zero PII retained</li>
                </ul>
              </div>
              <div class="web-card">
                <h4>Select your verification method</h4>
                <div class="opt-card opt-card--iam ${isI ? 'focus tap tap--iam' : ''}">
                  <div class="opt-card__ic" style="background:#fff;border:1px solid var(--iam-100)">${imsLogo(false, 20, 25)}</div>
                  <div><b>HK Resident · iAM Smart+</b><span>QR Consent + e-ME + e-Sign</span></div>
                  <span class="chev">${svg('chevron-right')}</span>${finger(isI)}
                </div>
                <div class="opt-card opt-card--nfc ${isN ? 'focus tap' : ''}">
                  <div class="opt-card__ic">${svg('nfc')}</div>
                  <div><b>Mainland Visitor · China ID NFC</b><span>Mobile QR Bridge + MPS Voucher</span></div>
                  <span class="chev">${svg('chevron-right')}</span>${finger(isN)}
                </div>
                <div class="opt-card opt-card--pass ${isP ? 'focus tap' : ''}" style="margin-bottom:0">
                  <div class="opt-card__ic">${svg('passport')}</div>
                  <div><b>Overseas Visitor · ePassport NFC</b><span>220+ Countries · MRZ + NFC Chip + Liveness</span></div>
                  <span class="chev">${svg('chevron-right')}</span>${finger(isP)}
                </div>
              </div>
            </div>
          </div>
        </div>`;
      }

      case 'web-qr': {
        const done = sc.state === 'confirmed';
        const isIam = sc.mode === 'iam';
        if (isIam) {
          const qrImg = sc.sign ? 'assets/img/iam_qr_sign.webp' : 'assets/img/iam_qr_login.webp';
          return `<div class="web">${wnav()}
            <div class="web-body">
              <div class="real-web-qr">
                <div class="real-web-qr__img ${done ? 'done' : ''}">
                  <img src="${qrImg}" alt="${sc.sign ? 'iAM Smart Digital Signing QR' : 'iAM Smart Login QR'}">
                  ${done ? `<div class="wqr__ok">${CHECK_BIG}</div>` : ''}
                </div>
                <div class="real-web-qr__foot ${done ? 'ok' : ''}">
                  ${done
                    ? `${svg('check')} Confirmed in iAM Smart App — syncing JWE payload`
                    : `<span class="wdot"></span> Scan QR with HKSAR iAM Smart App on your phone…`}
                </div>
              </div>
            </div>
          </div>`;
        }
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-card web-card--center">
              <h4>Scan QR to Verify Passport on Phone</h4>
              <div class="wqr ${done ? 'done' : ''}">
                ${qrSvg(13)}
                <div class="wqr__badge">${svg('passport')}</div>
                ${done ? `<div class="wqr__ok">${CHECK_BIG}</div>` : '<div class="wqr__scan"></div>'}
              </div>
              <div class="web-status ${done ? 'ok' : ''}">
                ${done
                  ? `${svg('check')} Confirmed on phone — syncing encrypted payload`
                  : `<span class="wdot"></span> Waiting for confirmation on phone…`}
              </div>
            </div>
          </div>
        </div>`;
      }

      case 'web-handoff': {
        const done = sc.state === 'received';
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-card web-card--center">
              <h4>${svg('nfc')} Mobile NFC Hand-Off — China Resident ID</h4>
              <p style="font-size:.74rem;color:var(--t3);margin-bottom:.75rem">Web browsers bridge securely to Fill Easy’s mobile NFC SDK for cryptographic PRC ID chip reading.</p>
              <div class="wqr ${done ? 'done' : ''}">
                ${qrSvg(19)}
                <div class="wqr__badge">${svg('nfc')}</div>
                ${done ? `<div class="wqr__ok">${CHECK_BIG}</div>` : '<div class="wqr__scan"></div>'}
              </div>
              <div class="web-status ${done ? 'ok' : ''}">
                ${done
                  ? `${svg('check')} MPS Chip + Face Match Verified · Voucher Received`
                  : `<span class="wdot"></span> Tap 2nd-gen PRC Resident ID on phone…`}
              </div>
            </div>
          </div>
        </div>`;
      }

      case 'web-autofill': {
        const isIam = sc.tone === 'iam';
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-card" style="max-width:520px;margin:auto;width:100%">
              <div class="cs__banner ${isIam ? 'cs__banner--iam' : ''}">${isIam ? imsLogo(false, 16, 20) : svg('shield-check')} <span>${sc.banner}</span></div>
              <div class="web-fields">
                ${sc.fields.map(f => `<div class="web-field"><label>${f.k}</label><b>${f.v} ${isIam ? imsLogo(false, 12, 15) : svg('check')}</b></div>`).join('')}
              </div>
              ${sc.voucher ? `
                <div class="voucher-card">
                  <div class="voucher-card__ic">${svg('file-check')}</div>
                  <div><b>${sc.voucher.title}</b><span>${sc.voucher.meta}</span></div>
                  <span class="vtag">${sc.voucher.tag}</span>
                </div>` : ''}
              <div class="pill-btn ${isIam ? 'pill-btn--iam' : ''}" style="max-width:290px;margin:0 auto">${isIam ? imsLogo(true, 15, 19) : ''} ${sc.cta}</div>
            </div>
          </div>
        </div>`;
      }

      case 'web-arch':
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-card" style="max-width:550px;margin:auto;width:100%">
              <span class="arch__badge">${sc.badge}</span>
              <h4 style="margin-top:.3rem">${sc.title}</h4>
              <div class="web-arch-grid">
                ${sc.cards.map(c => `
                  <div class="web-arch-box ${c.cls || ''}">
                    <div class="arch__ic" style="width:28px;height:28px">${svg(c.ic)}</div>
                    <b>${c.title}</b>
                    <span>${c.sub}</span>
                  </div>`).join('')}
              </div>
            </div>
          </div>
        </div>`;

      case 'web-login': {
        const isI = sc.active === 'iam', isS = sc.active === 'sim';
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-grid2">
              <div class="web-hero">
                <h3>Policyholder Portal Sign-In</h3>
                <p>Passwordless Single Sign-On for both Hong Kong and Mainland China policyholders.</p>
                <ul>
                  <li>${svg('shield-check')} HKSAR iAM Smart Biometric SSO (QR)</li>
                  <li>${svg('sim')} Mainland +86 China SIM One-Click / OTP</li>
                  <li>${svg('lock')} Bound to verified policy account · 0 passwords</li>
                </ul>
              </div>
              <div class="web-card">
                <h4>Sign in to your account</h4>
                <div class="opt-card opt-card--iam ${isI ? 'focus tap tap--iam' : ''}">
                  <div class="opt-card__ic" style="background:#fff;border:1px solid var(--iam-100)">${imsLogo(false, 20, 25)}</div>
                  <div><b>Login with iAM Smart</b><span>Scan QR in iAM Smart App</span></div>
                  <span class="chev">${svg('chevron-right')}</span>${finger(isI)}
                </div>
                <div class="opt-card ${isS ? 'focus tap' : ''}" style="margin-bottom:0">
                  <div class="opt-card__ic" style="background:#E0F2FE;color:#026AA2">${svg('sim')}</div>
                  <div><b>China SIM / +86 Login</b><span>Mobile One-Click or SMS OTP</span></div>
                  <span class="chev">${svg('chevron-right')}</span>${finger(isS)}
                </div>
              </div>
            </div>
          </div>
        </div>`;
      }

      case 'web-sim-login': {
        const done = sc.state === 'confirmed';
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-card web-card--center">
              <span class="sim-badge" style="margin-bottom:.45rem">${svg('sim')} China SIM Carrier Auth · +86</span>
              <h4>${done ? 'Carrier Login Confirmed' : 'Confirm +86 Login on Mobile'}</h4>
              <p style="font-size:.74rem;color:var(--t3);margin-bottom:.55rem">Account mobile: <b>+86 138 **** 8821</b> (China Mobile)</p>
              <div class="otp-boxes"><i>6</i><i>8</i><i>4</i><i>2</i><i>1</i><i>9</i></div>
              <div class="web-status ${done ? 'ok' : ''}">
                ${done
                  ? `${svg('check')} Carrier Gateway Verified · Issuing Policyholder JWT`
                  : `<span class="wdot"></span> Waiting for One-Click confirmation or +86 SMS OTP…`}
              </div>
            </div>
          </div>
        </div>`;
      }

      case 'web-mcv-checks':
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-card" style="max-width:520px;margin:auto;width:100%">
              <div class="cs__banner">${svg('shield-check')} <span>MCV Secondary Compliance Checks Cleared</span></div>
              <div class="web-fields">
                <div class="web-field"><label>China Mobile 3FV</label><b>+86 138****8821 · MATCH ${svg('check')}</b></div>
                <div class="web-field"><label>Carrier Registry</label><b>China Mobile (Real-Name) ${svg('check')}</b></div>
                <div class="web-field"><label>NIA Entry-Exit Record</label><b>HK West Kowloon · 2026-12-28 ${svg('check')}</b></div>
                <div class="web-field"><label>HKIA MCV Presence</label><b>Valid Stay in Hong Kong ${svg('check')}</b></div>
              </div>
              <div class="pill-btn" style="max-width:290px;margin:0 auto">Proceed to Auto-Filled Proposal</div>
            </div>
          </div>
        </div>`;

      case 'web-eer-guide':
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-card" style="max-width:520px;margin:auto;width:100%">
              <span class="sim-badge" style="color:var(--green-d);background:var(--green-50);border-color:rgba(10,157,88,.28);margin-bottom:.4rem">${svg('file-check')} Official China Entry-Exit Record (EER)</span>
              <h4>Send Official NIA PDF via WeChat (移民局12367)</h4>
              <p style="font-size:.73rem;color:var(--t2);margin-bottom:.65rem">Ask the applicant to open WeChat Mini-Program <b>移民局12367</b> on their phone and email their password-protected NIA PDF to this session’s relay address:</p>
              <div class="web-fields">
                <div class="web-field"><label>One-Time Relay Email</label><b style="font-family:var(--mono);font-size:.7rem">eer@verify.demo.hk</b></div>
                <div class="web-field"><label>6-Digit PDF PIN</label><b style="font-family:var(--mono);font-size:.82rem;color:var(--pri)">847291</b></div>
              </div>
              <div class="web-status ${sc.state === 'received' ? 'ok' : ''}">
                ${sc.state === 'received'
                  ? `${svg('check')} Official NIA Email Received — Decrypting PDF via GovVerify EER`
                  : `<span class="wdot"></span> Waiting for official NIA email to arrive at relay mailbox…`}
              </div>
            </div>
          </div>
        </div>`;

      case 'web-eer-result':
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-card" style="max-width:530px;margin:auto;width:100%">
              <div class="cs__banner">${svg('file-check')} <span>NIA Entry-Exit PDF Decrypted &amp; Verified (SHA-256 Valid)</span></div>
              <div class="web-fields">
                <div class="web-field"><label>Holder / Travel Doc</label><b>${SAMPLE.mcv.nameZh} · EEP C88••••92 ${svg('check')}</b></div>
                <div class="web-field"><label>Latest Border Crossing</label><b>出境 · 西九龙口岸 (2026-12-28) ${svg('check')}</b></div>
                <div class="web-field"><label>Prior Crossing</label><b>入境 · 港珠澳大桥 (2026-12-15) ${svg('check')}</b></div>
                <div class="web-field"><label>Official NIA PDF</label><b>Signed PDF Attached (Hash Valid) ${svg('check')}</b></div>
              </div>
              <div class="pill-btn pill-btn--green" style="max-width:290px;margin:0 auto">Confirm HKIA MCV Presence Proof</div>
            </div>
          </div>
        </div>`;

      case 'web-success':
        return `<div class="web">${wnav()}
          <div class="web-body">
            <div class="web-card web-card--center">
              <div class="s-success__check" style="width:68px;height:68px">${CHECK_BIG}</div>
              <h4 style="font-size:1.18rem">${sc.title}</h4>
              <p style="font-size:.78rem;color:var(--t2);max-width:360px">${sc.sub}</p>
              <div class="s-success__card" style="max-width:360px;margin-top:.9rem">
                <div class="s-success__av">${sc.card.av}</div>
                <div><b>${sc.card.name}</b><span>${sc.card.line}</span></div>
                <span class="vchip">${svg('check')} Verified</span>
              </div>
            </div>
          </div>
        </div>`;
    }
    return '<div class="web"></div>';
  }

  /* ======================= CONTROLLER ======================= */
  const SETS = { mobile: JOURNEYS_MOBILE, web: JOURNEYS_WEB };
  const S = { platform: 'mobile', j: 0, s: 0, playing: false, timer: null };
  let els = {};
  const curSet = () => SETS[S.platform];

  function formatTrace(raw) {
    const esc = (raw || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return esc.replace(
      /(\b(?:POST|GET|SDK\.init|RETURN JSON|STATUS:|AWS CN|AWS HK)\b)|(\b(?:200 OK|iBeta_L1_PASS|APPROVED|VERIFIED|PURGED|VALID|PASS)\b)|((?:^|\s)\/[a-zA-Z0-9_\-/]+)/g,
      (m, meth, ok, path) => {
        if (meth) return '<span class="hl-m">' + meth + '</span>';
        if (ok) return '<span class="hl-ok">' + ok + '</span>';
        if (path) {
          const lead = path.startsWith(' ') ? ' ' : '';
          return lead + '<span class="hl-u">' + path.trim() + '</span>';
        }
        return m;
      }
    );
  }

  function frameHTML() {
    if (S.platform === 'web') {
      return `<div class="xscene">
        <div class="browser">
          <div class="browser__bar">
            <span class="browser__dots"><i></i><i></i><i></i></span>
            <span class="browser__url">${svg('lock')} portal.insurer-demo.hk/ekyc</span>
          </div>
          <div class="browser__view" id="scrHost"></div>
        </div>
        <div class="cophone" aria-hidden="true">
          <span class="cophone__tag" id="coTag">${ui('coTag')}</span>
          <div class="device"><div class="device__frame"><div class="device__notch"></div><div class="device__screen" id="coScr"></div></div><div class="device__home"></div></div>
        </div>
      </div>`;
    }
    return `<div class="device">
      <div class="device__frame"><div class="device__notch"></div><div class="device__screen" id="scrHost"></div></div>
      <div class="device__home"></div>
    </div>`;
  }

  function renderFrame() {
    $('#stageHost').innerHTML = frameHTML();
    els.scr = $('#scrHost');
    els.co = $('#coScr');
  }

  function renderTabs() {
    $('#journeyTabs').innerHTML = curSet().map((jr, i) => `
      <button class="jtab ${i === S.j ? 'active' : ''}" data-j="${i}" data-accent="${jr.accent || ''}" role="tab" type="button">
        <span class="jtab__ic">${svg(jr.icon)}</span>
        <span class="jtab__tx">
          <b>${tr(jr.label)}${jr.optBadge ? `<span class="pill-opt">${ui('optBadge')}</span>` : ''}</b>
          <span>${tr(jr.blurb)}</span>
        </span>
      </button>`).join('');
  }

  function selectPlatform(p) {
    if (p === S.platform) return;
    pause();
    S.platform = p;
    S.j = Math.min(S.j, SETS[p].length - 1);
    S.s = 0;
    $$('.platform__btn').forEach(b => b.classList.toggle('active', b.dataset.platform === p));
    document.querySelector('.demo').classList.toggle('demo--web', p === 'web');
    renderTabs();
    renderFrame();
    renderStep();
  }

  function selectJourney(i) {
    pause();
    S.j = i;
    S.s = 0;
    $$('.jtab').forEach((t, k) => t.classList.toggle('active', k === i));
    renderStep();
  }

  function tagClass(t) {
    if (/iAM Smart|DPO|e-ME|ETO/i.test(t)) return ' tag--iam';
    if (/Optional|GBA|PIPL|ISO|GL14|Standalone/i.test(t)) return ' tag--gold';
    if (/Zero|Purge|100%|Approved|Match/i.test(t)) return ' tag--ok';
    return '';
  }

  function renderStep() {
    const jr = curSet()[S.j], step = jr.steps[S.s], n = jr.steps.length;
    els.scr.innerHTML = localizeScreen((S.platform === 'web' ? renderWeb : renderMobile)(step.screen));
    if (els.co) els.co.innerHTML = localizeScreen(renderMobile(step.phone || { type: 'idle' }));
    els.phase.textContent = step.phase;
    els.counter.textContent = (S.s + 1) + ' / ' + n;
    els.progress.style.width = ((S.s + 1) / n * 100) + '%';
    els.title.textContent = tr(step.title);
    els.user.textContent = step.user;
    els.system.textContent = step.system;
    els.trace.innerHTML = formatTrace(step.trace);
    els.tags.innerHTML = step.tags.map(t => `<span class="tag${tagClass(t)}">${tr(t)}</span>`).join('');
    els.dots.innerHTML = jr.steps.map((_, k) =>
      `<button class="dot ${k === S.s ? 'active' : ''} ${k < S.s ? 'done' : ''}" data-k="${k}" aria-label="Step ${k + 1}" type="button"></button>`
    ).join('');
    els.prev.disabled = S.s === 0;
    els.next.disabled = S.s === n - 1;
  }

  function go(k) {
    const n = curSet()[S.j].steps.length;
    S.s = Math.max(0, Math.min(n - 1, k));
    renderStep();
  }
  const next = () => go(S.s + 1);
  const prev = () => go(S.s - 1);

  function play() {
    if (S.playing) { pause(); return; }
    if (S.s >= curSet()[S.j].steps.length - 1) go(0);
    S.playing = true;
    els.playIcon.innerHTML = PAUSE_SVG;
    els.playLabel.textContent = ui('pause');
    els.playBtn.classList.add('playing');
    tick();
  }
  function tick() {
    clearTimeout(S.timer);
    S.timer = setTimeout(() => {
      if (S.s >= curSet()[S.j].steps.length - 1) { pause(); return; }
      next();
      tick();
    }, 4000);
  }
  function pause() {
    S.playing = false;
    clearTimeout(S.timer);
    if (els.playIcon) {
      els.playIcon.innerHTML = PLAY_SVG;
      els.playLabel.textContent = ui('autoplay');
      els.playBtn.classList.remove('playing');
    }
  }

  function applyChrome() {
    const set = (id, v) => { const e = $('#' + id); if (e) e.textContent = v; };
    set('introEyebrow', ui('eyebrow'));
    set('introH', ui('introH'));
    set('introP', ui('introP'));
    set('topSub', ui('headerSub'));
    set('demoBadge', ui('demoBadge'));
    set('topCredit', ui('credit'));
    set('demoHint', ui('hint'));
    set('lblCustomer', ui('lblCustomer'));
    set('lblSystem', ui('lblSystem'));
    set('lblTrace', ui('lblTrace'));
    set('footNote', ui('footNote'));
    set('footMeta', ui('footMeta'));
    set('coTag', ui('coTag'));
    const pm = document.querySelector('[data-platform="mobile"] .platform__lbl'); if (pm) pm.textContent = ui('platMobile');
    const pw = document.querySelector('[data-platform="web"] .platform__lbl'); if (pw) pw.textContent = ui('platWeb');
    if (els.playLabel) els.playLabel.textContent = S.playing ? ui('pause') : ui('autoplay');
    $$('.lang__btn').forEach(b => b.classList.toggle('active', b.dataset.lang === LANG));
    document.documentElement.lang = LANG === 'en' ? 'en' : (LANG === 'tc' ? 'zh-Hant' : 'zh-Hans');
  }

  function setLanguage(l) {
    if (l === LANG) return;
    pause();
    setLang(l);
    applyChrome();
    renderTabs();
    renderStep();
  }

  function hydrateIcons() {
    $$('span.ic').forEach(span => {
      const name = (Array.from(span.classList).find(c => c.startsWith('ic-')) || '').replace('ic-', '');
      if (ICONS[name]) span.outerHTML = svg(name);
    });
  }

  function boot() {
    hydrateIcons();
    els = {
      phase: $('#stepPhase'), counter: $('#stepCounter'),
      progress: $('#journeyProgress'), title: $('#stepTitle'),
      user: $('#userAction'), system: $('#systemAction'),
      trace: $('#stepTrace'), tags: $('#stepTags'), dots: $('#stepDots'),
      prev: $('#btnPrev'), next: $('#btnNext'),
      playBtn: $('#btnPlay'), playIcon: $('#playIcon'), playLabel: $('#playLabel')
    };
    els.playIcon.innerHTML = PLAY_SVG;
    const qs = new URLSearchParams(window.location.search);
    if (qs.get('p') === 'web') {
      S.platform = 'web';
      $$('.platform__btn').forEach(b => b.classList.toggle('active', b.dataset.platform === 'web'));
      document.querySelector('.demo').classList.add('demo--web');
    }
    if (qs.get('j') !== null) {
      const ji = parseInt(qs.get('j'), 10);
      if (!isNaN(ji) && ji >= 0 && ji < curSet().length) S.j = ji;
    }
    if (qs.get('s') !== null) {
      const si = parseInt(qs.get('s'), 10);
      if (!isNaN(si) && si >= 0 && si < curSet()[S.j].steps.length) S.s = si;
    }
    if (qs.get('lang') && UI[qs.get('lang')]) setLang(qs.get('lang'));
    renderTabs();
    renderFrame();
    $('#langToggle').addEventListener('click', e => { const b = e.target.closest('.lang__btn'); if (b) setLanguage(b.dataset.lang); });
    $('#platformToggle').addEventListener('click', e => { const b = e.target.closest('.platform__btn'); if (b) selectPlatform(b.dataset.platform); });
    $('#journeyTabs').addEventListener('click', e => { const b = e.target.closest('.jtab'); if (b) selectJourney(+b.dataset.j); });
    $('#btnPrev').addEventListener('click', () => { pause(); prev(); });
    $('#btnNext').addEventListener('click', () => { pause(); next(); });
    $('#btnPlay').addEventListener('click', play);
    els.dots.addEventListener('click', e => { const d = e.target.closest('.dot'); if (d) { pause(); go(+d.dataset.k); } });
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { pause(); next(); }
      else if (e.key === 'ArrowLeft') { pause(); prev(); }
    });
    renderStep();
    applyChrome();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
