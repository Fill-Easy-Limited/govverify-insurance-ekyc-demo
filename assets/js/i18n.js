/* =====================================================================
   GovVerify · End-to-End Insurance eKYC Onboarding Demo — Fill Easy
   i18n.js — English (EN) / Traditional Chinese (繁) / Simplified Chinese (简)
   ===================================================================== */

let LANG = 'en';
function setLang(l) { LANG = l; }

const UI = {
  en: {
    headerSub: 'End-to-End Insurance eKYC Onboarding Demo',
    demoBadge: 'Interactive Demo',
    credit: 'Powered by Fill Easy GovVerify',
    eyebrow: 'HKIA GL14 · DPO iAM Smart+ · PRC MPS eID NFC · GBA #202500031',
    introH: 'End-to-End Insurance eKYC Verification',
    introP: 'Step through how Hong Kong residents, Mainland Chinese visitors (MCV), and overseas customers complete verified digital onboarding — from first tap to signed policy and audit proof.',
    platMobile: 'Mobile App',
    platWeb: 'Web Portal',
    autoplay: 'Auto-play',
    pause: 'Pause',
    hint: 'Click Next, press ← / → keys, or Auto-play to walk through end-to-end.',
    lblCustomer: 'Customer & Front-End UX',
    lblSystem: 'Behind the Scenes (GovVerify & Insurer API)',
    lblTrace: 'End-to-End API & Compliance Trace',
    footNote: 'Interactive end-to-end concept demo prepared by Fill Easy Limited. All identities, policy numbers, and certificates shown are synthetic sample data.',
    footMeta: 'Fill Easy Limited · GovVerify (ISO/IEC 27001:2022 · GBA #202500031)',
    coTag: 'On your phone',
    optBadge: 'Optional'
  },
  tc: {
    headerSub: '端到端保險 eKYC 數碼開戶互動演示',
    demoBadge: '互動演示',
    credit: '由 Fill Easy GovVerify 提供技術支援',
    eyebrow: '保監局 GL14 · 智方便+ · 公安部 eID NFC · 大灣區標準合同 #202500031',
    introH: '端到端保險 eKYC 身份驗證流程',
    introP: '逐步體驗香港居民、內地訪客（MCV）及海外客戶如何完成政府級數碼身份認證、零輸入自動填表、數碼簽署及合規審計存證。',
    platMobile: '手機應用程式',
    platWeb: '網上服務平台',
    autoplay: '自動播放',
    pause: '暫停',
    hint: '點擊「下一步」、按鍵盤 ← / → 或「自動播放」，瀏覽完整端到端流程。',
    lblCustomer: '客戶體驗與前端流程',
    lblSystem: '系統後端運作（GovVerify × 保險公司 API）',
    lblTrace: '端到端 API 與合規追蹤',
    footNote: '本互動概念演示由 Fill Easy Limited 製作。所顯示之個人資料、保單編號及憑證均為模擬範例數據。',
    footMeta: 'Fill Easy Limited · GovVerify（ISO/IEC 27001:2022 · GBA #202500031）',
    coTag: '客戶手機畫面',
    optBadge: '選配模組'
  },
  sc: {
    headerSub: '端到端保险 eKYC 线上投保互动演示',
    demoBadge: '互动演示',
    credit: '由 Fill Easy GovVerify 提供技术支持',
    eyebrow: '保监局 GL14 · 智方便+ · 公安部 eID NFC · 大湾区标准合同 #202500031',
    introH: '端到端保险 eKYC 身份验证流程',
    introP: '逐步体验香港居民、内地访客（MCV）及海外客户如何完成政府级数字身份核验、免输入自动填表、数字签署及合规审计存证。',
    platMobile: '手机 App',
    platWeb: '网页服务平台',
    autoplay: '自动播放',
    pause: '暂停',
    hint: '点击「下一步」、按键盘 ← / → 或「自动播放」，浏览完整端到端流程。',
    lblCustomer: '客户体验与前端流程',
    lblSystem: '系统后端运作（GovVerify × 保险公司 API）',
    lblTrace: '端到端 API 与合规追踪',
    footNote: '本互动概念演示由 Fill Easy Limited 制作。所示个人资料、保单编号及凭证均为模拟示例数据。',
    footMeta: 'Fill Easy Limited · GovVerify（ISO/IEC 27001:2022 · GBA #202500031）',
    coTag: '客户手机画面',
    optBadge: '选配模块'
  }
};

function ui(k) { return (UI[LANG] && UI[LANG][k]) || UI.en[k] || k; }

const DICT = {
  // Tabs
  'HK Residents · iAM Smart+': { tc: '香港居民 · 智方便+', sc: '香港居民 · 智方便+' },
  'eKYC + e-ME Auto-Fill + Digital Signing (6 steps)': { tc: '身份核驗 + 填表易 + 數碼簽署（6 步）', sc: '身份核验 + 填表易 + 数字签署（6 步）' },
  'Desktop QR → Phone Consent → Auto-Fill & e-Sign (5 steps)': { tc: '網頁掃碼 → 手機授權 → 填表及簽署（5 步）', sc: '网页扫码 → 手机授权 → 填表及签署（5 步）' },
  'MCV · China NFC + 3FV': { tc: '內地訪客 · NFC + 三網 3FV', sc: '内地访客 · NFC + 三要素 3FV' },
  'NFC Chip + Active Liveness + Mobile 3FV (7 steps)': { tc: '晶片 + 動態活體 + 手機 3FV（7 步）', sc: '芯片 + 动态活体 + 手机 3FV（7 步）' },
  'Web QR → NFC + Active Liveness + 3FV (6 steps)': { tc: '網頁掃碼 → NFC + 活體 + 3FV（6 步）', sc: '网页扫码 → NFC + 活体 + 3FV（6 步）' },
  'China Entry-Exit (EER)': { tc: '中國出入境記錄 (EER)', sc: '中国出入境记录 (EER)' },
  'WeChat NIA 12367 → Relay Email → Decrypt PDF (5 steps)': { tc: '微信移民局 12367 → 電郵解密核驗（5 步）', sc: '微信移民局 12367 → 邮箱解密核验（5 步）' },
  'Web Relay Email → WeChat NIA 12367 → Decrypt (5 steps)': { tc: '網頁中轉電郵 → 移民局 12367 解密（5 步）', sc: '网页中转邮箱 → 移民局 12367 解密（5 步）' },
  'Generate one-time relay email & 6-digit PIN': { tc: '生成一次性中轉電郵及 6 位數解密密碼', sc: '生成一次性中转邮箱及 6 位数解密密码' },
  'Send password-protected NIA PDF from WeChat 12367': { tc: '於微信「移民局12367」發送官方加密 PDF', sc: '在微信「移民局12367」发送官方加密 PDF' },
  'GovVerify EER Docker decrypts PDF & parses JSON': { tc: 'GovVerify EER 解密官方 PDF 並解析結構化數據', sc: 'GovVerify EER 解密官方 PDF 并解析结构化数据' },
  'Review verified HK entry record & official NIA PDF': { tc: '核對已解析赴港出入境記錄及官方 PDF 憑證', sc: '核对已解析赴港出入境记录及官方 PDF 凭证' },
  'Official NIA EER': { tc: '官方 NIA 出入境記錄', sc: '官方 NIA 出入境记录' },
  'WeChat 移民局12367': { tc: '微信 移民局12367', sc: '微信 移民局12367' },
  'EER Decrypt API / Docker': { tc: 'EER 解密 API / Docker', sc: 'EER 解密 API / Docker' },
  'HK Login · iAM Smart SSO': { tc: '香港登入 · 智方便單點登入', sc: '香港登录 · 智方便单点登录' },
  'Passwordless HK Policyholder Login (4 steps)': { tc: '免密碼香港保戶生物認證登入（4 步）', sc: '免密码香港保户生物认证登录（4 步）' },
  'Desktop QR → iAM Smart Biometric Login (4 steps)': { tc: '網頁掃碼 → 智方便免密碼登入（4 步）', sc: '网页扫码 → 智方便免密码登录（4 步）' },
  'Mainland Login · China SIM': { tc: '內地登入 · 中國手機一鍵登入', sc: '内地登录 · 中国手机一键登录' },
  '+86 One-Click Carrier Login & OTP (4 steps)': { tc: '+86 營運商一鍵登入及驗證碼（4 步）', sc: '+86 运营商一键登录及验证码（4 步）' },
  'Web +86 Login → Carrier / OTP Confirm (4 steps)': { tc: '網頁 +86 登入 → 手機一鍵/驗證碼（4 步）', sc: '网页 +86 登录 → 手机一键/验证码（4 步）' },
  'Overseas · ePassport NFC': { tc: '海外訪客 · 電子護照 NFC', sc: '海外访客 · 电子护照 NFC' },
  '220+ Countries MRZ + NFC Chip + iBeta L1 (6 steps)': { tc: '220+ 國家 MRZ + NFC 晶片 + 活體（6 步）', sc: '220+ 国家 MRZ + NFC 芯片 + 活体（6 步）' },
  'Desktop QR → Phone MRZ + NFC Chip + Liveness (5 steps)': { tc: '網頁掃碼 → 手機 MRZ + NFC 晶片（5 步）', sc: '网页扫码 → 手机 MRZ + NFC 芯片（5 步）' },
  'Verify +86 SIM real-name ownership (Mobile 3FV)': { tc: '核驗 +86 手機實名三要素（中國移動/聯通/電信）', sc: '核验 +86 手机实名三要素（中国移动/联通/电信）' },
  'Verify Hong Kong border entry via NIA record': { tc: '核驗國家移民管理局（NIA）來港出入境記錄', sc: '核验国家移民管理局（NIA）来港出入境记录' },
  'Tap Login with iAM Smart on policyholder app': { tc: '於保戶 App 點擊「智方便登入」', sc: '在保户 App 点击「智方便登录」' },
  'Confirm login in HKSAR iAM Smart app': { tc: '於「智方便」App 以生物認證確認登入', sc: '在「智方便」App 以生物认证确认登录' },
  'Tap China SIM One-Click Login (+86)': { tc: '點擊「中國手機一鍵登入（+86）」', sc: '点击「中国手机一键登录（+86）」' },
  'One-tap login with active Mainland SIM number': { tc: '本機 +86 號碼一鍵登入（免輸入驗證碼）', sc: '本机 +86 号码一键登录（免输入验证码）' },
  'China Mobile 3FV': { tc: '中國手機三要素 3FV', sc: '中国手机三要素 3FV' },
  'NIA Entry-Exit Record': { tc: 'NIA 出入境記錄核驗', sc: 'NIA 出入境记录核验' },
  'iAM Smart SSO': { tc: '智方便單點登入 SSO', sc: '智方便单点登录 SSO' },
  'China SIM SDK': { tc: '中國手機一鍵登入 SDK', sc: '中国手机一键登录 SDK' },
  'One-Tap Carrier Auth': { tc: '營運商本機一鍵認證', sc: '运营商本机一键认证' },
  'MCV Visitors · China MPS NFC': { tc: '內地訪客 · 中國身份證 NFC', sc: '内地访客 · 中国身份证 NFC' },
  'NFC Chip Read + Face Match + Signed Voucher (6 steps)': { tc: '晶片讀取 + 人臉核驗 + 公安部憑證（6 步）', sc: '芯片读取 + 人脸核验 + 公安部凭证（6 步）' },
  'Web QR Hand-Off → Mobile NFC Tap → Voucher (5 steps)': { tc: '網頁掃碼接力 → 手機拍卡 → 簽章憑證（5 步）', sc: '网页扫码接力 → 手机贴卡 → 签章凭证（5 步）' },
  'Overseas · Passport OCR': { tc: '海外訪客 · 護照 OCR', sc: '海外访客 · 护照 OCR' },
  '220+ Countries MRZ + iBeta L1 Liveness (5 steps)': { tc: '220+ 國家地區 MRZ + 靜默活體（5 步）', sc: '220+ 国家地区 MRZ + 静默活体（5 步）' },
  'Desktop QR → Phone Camera Scan & Liveness (4 steps)': { tc: '網頁掃碼 → 手機拍護照及活體檢測（4 步）', sc: '网页扫码 → 手机拍护照及活体检测（4 步）' },
  'End-to-End Architecture': { tc: '端到端架構與合規', sc: '端到端架构与合规' },
  '2 APIs · AWS HK Silo · GBA · Zero PII (5 steps)': { tc: '2 個 API · 獨立雲端 · 零留存（5 步）', sc: '2 个 API · 独立云端 · 零留存（5 步）' },
  'Full System Topology · Security · Rollout (4 steps)': { tc: '系統拓撲 · 安全私隱 · 上線藍圖（4 步）', sc: '系统拓扑 · 安全隐私 · 上线蓝图（4 步）' },

  // Mobile step titles
  'Choose iAM Smart on digital policy onboarding': { tc: '於數碼投保開戶頁選擇「智方便」驗證', sc: '在线上投保页选择「智方便」验证' },
  'Approve attribute sharing in iAM Smart': { tc: '於「智方便」App 以生物認證同意授權', sc: '在「智方便」App 以生物认证同意授权' },
  'GovVerify exchanges & decrypts e-ME payload': { tc: 'GovVerify 安全換取並解密政府「填表易」資料', sc: 'GovVerify 安全换取并解密政府「填表易」资料' },
  'Policy proposal form auto-filled instantly': { tc: '投保表格即時自動填寫（零輸入）', sc: '投保表格即时自动填写（零输入）' },
  'Sign the policy proposal legally in iAM Smart+': { tc: '以「智方便+」完成具法律效力數碼簽署', sc: '以「智方便+」完成具法律效力数字签署' },
  'End-to-end HK onboarding complete': { tc: '香港居民端到端開戶及簽署完成', sc: '香港居民端到端投保及签署完成' },

  'Select Mainland China ID NFC verification': { tc: '選擇「中國居民身份證 NFC」政府源頭核驗', sc: '选择「中国居民身份证 NFC」政府源头核验' },
  'Tap 2nd-generation PRC Resident ID card': { tc: '將二代中國居民身份證貼近手機背面', sc: '将二代中国居民身份证贴近手机背面' },
  'Live MPS Third Research Institute verification': { tc: '實時對接公安部第三研究所黃金源頭核驗', sc: '实时对接公安部第三研究所黄金源头核验' },
  'Passive selfie matched against MPS portrait': { tc: '單次靜默自拍並與公安部留存人像 1:1 比對', sc: '单次静默自拍并与公安部留存人像 1:1 比对' },
  'Verified chip data + cryptographic PDF voucher': { tc: '晶片資料自動填表 ＋ 公安部數碼簽章 PDF 憑證', sc: '芯片资料自动填表 ＋ 公安部数字签章 PDF 凭证' },
  'MCV customer verified & audit package archived': { tc: '內地訪客身份核驗完成並歸檔合規憑證', sc: '内地访客身份核验完成并归档合规凭证' },

  'Select Overseas Passport verification': { tc: '選擇「海外護照驗證」（覆蓋 220+ 國家地區）', sc: '选择「海外护照验证」（覆盖 220+ 国家地区）' },
  'Capture passport biodata page & MRZ': { tc: '拍攝護照資料頁並校驗 ICAO 9303 機讀碼', sc: '拍摄护照资料页并校验 ICAO 9303 机读码' },
  'Single passive selfie + 1:1 face match': { tc: '單次靜默活體檢測（iBeta L1）及人像比對', sc: '单次静默活体检测（iBeta L1）及人像比对' },
  'Auto-filled passport profile ready to confirm': { tc: '護照資料自動填入表單，一鍵核對確認', sc: '护照资料自动填入表单，一键核对确认' },
  'Overseas eKYC complete with zero retention': { tc: '海外客戶認證完成，原始影像即時銷毀', sc: '海外客户认证完成，原始影像即时销毁' },

  'Insurer owns UI/UX; Fill Easy powers eKYC APIs': { tc: '保險公司主導前端體驗，Fill Easy 提供標準 API', sc: '保险公司主导前端体验，Fill Easy 提供标准 API' },
  'Dedicated siloed AWS Hong Kong tenant': { tc: '專屬隔離 AWS 香港雲端節點（99.99% SLA）', sc: '专属隔离 AWS 香港云端节点（99.99% SLA）' },
  'AWS China ↔ HK corridor under GBA #202500031': { tc: 'AWS 內地↔香港專線通道（大灣區標準合同 #202500031）', sc: 'AWS 内地↔香港专线通道（大湾区标准合同 #202500031）' },
  'End-to-end JWE encryption & ≤18-min auto-purge': { tc: '端到端 JWE 加密，最長 18 分鐘零留存自動銷毀', sc: '端到端 JWE 加密，最长 18 分钟零留存自动销毁' },
  'Standalone or modular go-live in 6–12 weeks': { tc: '獨立或模組化 SOW，6 至 12 週快速上線', sc: '独立或模块化 SOW，6 至 12 周快速上线' },

  // Web titles
  'Choose iAM Smart on the Web Portal': { tc: '於網上服務平台選擇「智方便」驗證', sc: '在网页平台选择「智方便」验证' },
  'Scan desktop QR & approve in iAM Smart app': { tc: '手機掃描網頁二維碼並於「智方便」確認授權', sc: '手机扫描网页二维码并在「智方便」确认授权' },
  'Web proposal auto-filled with verified e-ME data': { tc: '網頁投保書即時自動填入政府核實「填表易」資料', sc: '网页投保书即时自动填入政府核实「填表易」资料' },
  'Sign desktop proposal on phone via iAM Smart+': { tc: '透過「智方便+」於手機完成網頁保單數碼簽署', sc: '通过「智方便+」在手机完成网页保单数字签署' },
  'Web policy signed & verified end-to-end': { tc: '網上投保端到端認證及簽署完成', sc: '网上投保端到端认证及签署完成' },
  'Select Mainland China ID NFC on Web Portal': { tc: '於網頁平台啟動中國身份證 NFC 手機接力核驗', sc: '在网页平台启动中国身份证 NFC 手机接力核验' },
  'Tap PRC ID card on companion phone': { tc: '於手機掃碼並貼近二代中國居民身份證', sc: '在手机扫码并贴近二代中国居民身份证' },
  'Complete 1:1 MPS portrait liveness check': { tc: '於手機完成靜默活體及公安部人像 1:1 核驗', sc: '在手机完成静默活体及公安部人像 1:1 核验' },
  'Desktop form populated + MPS PDF voucher ready': { tc: '網頁表格即時同步資料並附帶公安部簽章憑證', sc: '网页表格即时同步资料并附带公安部签章凭证' },
  'MCV web onboarding approved & purged': { tc: '內地訪客網頁核驗通過並清除暫存資料', sc: '内地访客网页核验通过并清除暂存资料' },
  'Select Overseas Passport on Web Portal': { tc: '於網頁平台選擇海外護照掃碼核驗', sc: '在网页平台选择海外护照扫码核验' },
  'Scan passport MRZ & single passive selfie': { tc: '手機免下載 App 拍攝護照及完成靜默活體', sc: '手机免下载 App 拍摄护照及完成静默活体' },
  'Verified passport details synced to browser': { tc: '已核實護照資料即時同步至桌面瀏覽器', sc: '已核实护照资料即时同步至桌面浏览器' },
  'Overseas web onboarding complete': { tc: '海外客戶網頁開戶流程完成', sc: '海外客户网页开户流程完成' },
  'One AWS HK tenant across Mobile, Web & Agent iPad': { tc: '單一 AWS 香港專屬雲端統一支援 App、網頁及代理 iPad', sc: '单一 AWS 香港专属云端统一支持 App、网页及代理 iPad' },
  'Private AWS China ↔ HK Direct Connect (GBA #202500031)': { tc: 'AWS 內地↔香港專屬內網通道（大灣區標準合同 #202500031）', sc: 'AWS 内地↔香港专属内网通道（大湾区标准合同 #202500031）' },
  'Short-lived JWE encryption & ≤18-minute purge': { tc: '端到端 JWE 加密與 ≤18 分鐘零留存自動銷毀', sc: '端到端 JWE 加密与 ≤18 分钟零留存自动销毁' },
  'Launch China NFC (6–8 wks) & iAM Smart+ (~3 mos)': { tc: '中國 NFC（6–8 週）及智方便+（約 3 個月）模組化上線', sc: '中国 NFC（6–8 周）及智方便+（约 3 个月）模块化上线' },

  // Tags
  'Zero Typing': { tc: '零手動輸入', sc: '零手动输入' },
  'Zero Persistent PII': { tc: '零持久化 PII 留存', sc: '零持久化 PII 留存' },
  'Zero PII Retained': { tc: '零個人資料留存', sc: '零个人资料留存' },
  'Client-Integrated API': { tc: '客戶端 API 整合', sc: '客户端 API 整合' },
  'HKSAR DPO iAM Smart': { tc: '香港政府數碼辦 智方便', sc: '香港政府数码办 智方便' },
  'Biometric Auth': { tc: '生物認證', sc: '生物认证' },
  'Explicit Consent': { tc: '明確客戶授權', sc: '明确客户授权' },
  'PDPO Aligned': { tc: '符合 PDPO 私隱條例', sc: '符合 PDPO 隐私条例' },
  'e-ME Form Auto-Fill': { tc: '填表易自動填表', sc: '填表易自动填表' },
  '100% Accuracy': { tc: '100% 官方準確度', sc: '100% 官方准确度' },
  'Higher Conversion': { tc: '提升開戶轉化率', sc: '提升开户转化率' },
  'iAM Smart+ e-Sign': { tc: '智方便+ 數碼簽署', sc: '智方便+ 数字签署' },
  'HKIA GL14 Ready': { tc: '符合保監局 GL14', sc: '符合保监局 GL14' },
  'MPS 3rd Institute': { tc: '公安部第三研究所', sc: '公安部第三研究所' },
  'AWS Private Corridor': { tc: 'AWS 加密專線通道', sc: 'AWS 加密专线通道' },
  'Signed PDF Voucher': { tc: '公安部簽章 PDF 憑證', sc: '公安部签章 PDF 凭证' },
  'Optional Module': { tc: '選配模組', sc: '选配模块' },
  '220+ Countries': { tc: '220+ 國家及地區', sc: '220+ 国家及地区' },
  'iBeta Level 1 PAD': { tc: 'iBeta 一級防偽活體', sc: 'iBeta 一级防伪活体' },
  'Dedicated AWS HK': { tc: 'AWS 香港專屬隔離雲', sc: 'AWS 香港专属隔离云' },
  'Standalone SOWs': { tc: '獨立 SOW 彈性採購', sc: '独立 SOW 弹性采购' }
};

function tr(str) {
  if (!str || LANG === 'en') return str;
  const entry = DICT[str];
  if (entry && entry[LANG]) return entry[LANG];
  return str;
}

const SCR_MAP = {
  tc: [
    ['Digital Policy Onboarding', '數碼保單開戶驗證'],
    ['Select your verification method', '請選擇身份驗證方式'],
    ['HK Resident · iAM Smart+', '香港居民 · 智方便+'],
    ['Identity + e-ME Auto-Fill + Digital Sign', '身份驗證 + 填表易 + 數碼簽署'],
    ['Mainland Visitor · China ID NFC', '內地訪客 · 中國身份證 NFC'],
    ['2nd-Gen PRC ID Chip + MPS Voucher', '二代身份證晶片 + 公安部簽章憑證'],
    ['Overseas Visitor · Passport OCR', '海外訪客 · 護照 OCR 驗證'],
    ['220+ Countries + Passive Liveness', '220+ 國家地區 + 靜默活體檢測'],
    ['Secured by Fill Easy GovVerify · Zero PII Stored', '由 Fill Easy GovVerify 加密處理 · 零個人資料留存'],
    ['Hold your China ID card', '請將中國居民身份證貼近手機'],
    ['Place your 2nd-generation PRC Resident ID flat against the back of your phone', '請將第二代居民身份證平貼於手機背面 NFC 感應區'],
    ['Ministry of Public Security eID Chip', '公安部第三研究所 eID 安全晶片'],
    ['Authorise & Share Profile', '同意授權並分享資料'],
    ['Sign Policy Proposal', '確認並進行數碼簽署'],
    ['Scan Passport Biodata Page', '掃描護照個人資料頁'],
    ['Align ICAO 9303 MRZ zone inside frame', '請將護照底部機讀區（MRZ）對準框線'],
    ['Proceed to iAM Smart+ e-Sign', '下一步：使用智方便+ 數碼簽署'],
    ['Confirm & Submit MCV Application', '確認資料並提交 MCV 投保申請'],
    ['Confirm & Complete Onboarding', '確認資料並完成身份驗證'],
    ['Sign Proposal with iAM Smart+', '以智方便+ 簽署投保書']
  ],
  sc: [
    ['Digital Policy Onboarding', '线上保单投保验证'],
    ['Select your verification method', '请选择身份验证方式'],
    ['HK Resident · iAM Smart+', '香港居民 · 智方便+'],
    ['Identity + e-ME Auto-Fill + Digital Sign', '身份验证 + 填表易 + 数字签署'],
    ['Mainland Visitor · China ID NFC', '内地访客 · 中国身份证 NFC'],
    ['2nd-Gen PRC ID Chip + MPS Voucher', '二代身份证芯片 + 公安部签章凭证'],
    ['Overseas Visitor · Passport OCR', '海外访客 · 护照 OCR 验证'],
    ['220+ Countries + Passive Liveness', '220+ 国家地区 + 静默活体检测'],
    ['Secured by Fill Easy GovVerify · Zero PII Stored', '由 Fill Easy GovVerify 加密处理 · 零个人资料留存'],
    ['Hold your China ID card', '请将中国居民身份证贴近手机'],
    ['Place your 2nd-generation PRC Resident ID flat against the back of your phone', '请将第二代居民身份证平贴于手机背面 NFC 感应区'],
    ['Ministry of Public Security eID Chip', '公安部第三研究所 eID 安全芯片'],
    ['Authorise & Share Profile', '同意授权并分享资料'],
    ['Sign Policy Proposal', '确认并进行数字签署'],
    ['Scan Passport Biodata Page', '扫描护照个人资料页'],
    ['Align ICAO 9303 MRZ zone inside frame', '请将护照底部机读区（MRZ）对准框线'],
    ['Proceed to iAM Smart+ e-Sign', '下一步：使用智方便+ 数字签署'],
    ['Confirm & Submit MCV Application', '确认资料并提交 MCV 投保申请'],
    ['Confirm & Complete Onboarding', '确认资料并完成身份验证'],
    ['Sign Proposal with iAM Smart+', '以智方便+ 签署投保书']
  ]
};

function localizeScreen(html) {
  if (LANG === 'en' || !SCR_MAP[LANG]) return html;
  let out = html;
  for (const [en, zh] of SCR_MAP[LANG]) {
    out = out.split(en).join(zh);
  }
  return out;
}
