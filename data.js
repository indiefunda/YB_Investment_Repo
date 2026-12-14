/* ==========================================================================
   YUANBAO (NASDAQ: YB) — Structured Dataset
   - All 57 Regulatory Rules (39 Sept 30 Articles + 10 NFRA Draft + 8 Nov 25 Notice)
   - Audited Quarterly Series (Q1 2024 – Q2 2026) from SEC 20-F & 6-K filings
   - Audited Protocol V6 Constants (Valuation Date: 2026-12-11, FX 6.6809)
   ========================================================================== */

window.YB_DATA = {
  meta: {
    valuationDate: "2026-12-11",
    priceUsd: 12.10,
    fxUsdCny: 6.6809,
    fxCnyUsd: 1 / 6.6809,
    dilutedAdsM: 48.1870605,
    basicAdsM: 45.2248892,
    y0RevUsd: 810.68239309,
    y0EbitUsd: 265.86837052,
    y0NopatUsd: 225.98811494,
    startingExcessCashUsd: 608.67727402,
    offshoreCashTcatUsd: 71.55323385,
    salesToCap: 40.0,
    netIntYield: 0.015,
    corpDivWht: 0.10,
    adrFee: 0.05
  },

  quarters: [
    { q: "Q1 24", rev: 674.5, dist: 221.9, sys: 451.7, ads: 0,    os: 38.3, sm: 428.9, ni: 132.9, cash: 0 },
    { q: "Q2 24", rev: 854.5, dist: 282.3, sys: 571.2, ads: 0,    os: 40.8, sm: 527.5, ni: 195.9, cash: 0 },
    { q: "Q3 24", rev: 866.8, dist: 289.8, sys: 574.9, ads: 0,    os: 44.8, sm: 459.6, ni: 244.6, cash: 0 },
    { q: "Q4 24", rev: 888.8, dist: 287.3, sys: 596.4, ads: 0,    os: 42.6, sm: 374.0, ni: 292.3, cash: 2335.9 },
    { q: "Q1 25", rev: 970.1, dist: 321.8, sys: 647.0, ads: 0,    os: 44.8, sm: 493.2, ni: 295.1, cash: 2766.7 },
    { q: "Q2 25", rev: 1069.9,dist: 350.6, sys: 718.2, ads: 0,    os: 40.9, sm: 602.1, ni: 304.7, cash: 3418.7 },
    { q: "Q3 25", rev: 1157.9,dist: 373.3, sys: 783.5, ads: 0,    os: 45.1, sm: 569.6, ni: 370.4, cash: 3697.8 },
    { q: "Q4 25", rev: 1175.3,dist: 401.1, sys: 774.1, ads: 0,    os: 36.7, sm: 552.3, ni: 337.4, cash: 3986.9 },
    { q: "Q1 26", rev: 1315.9,dist: 411.3, sys: 904.6, ads: 0,    os: 47.5, sm: 638.2, ni: 387.6, cash: 4689.7 },
    { q: "Q2 26", rev: 1392.2,dist: 457.4, sys: 881.9, ads: 52.8, os: 97.8, sm: 679.3, ni: 413.2, cash: 5160.1 }
  ],

  presets: {
    bear: {
      label: "Bear (Slower Growth & Margin Trim)",
      cagr: 5.0, ebit: 24.0, tax: 15.0, cashCredit: 60, exitMult: 6.5, payout: 25, buyback: 3.0, catProb: 12,
      gs: [0.07, 0.06, 0.05, 0.04, 0.03],
      ebits: [0.285, 0.27, 0.255, 0.245, 0.24],
      gTerm: 0.025,
      note: "Bear Case (23% probability): Revenue slows to 5.0% CAGR and EBIT margin trims ~9 pts to 24.0% on regulatory/CAC friction; 6.5x EV/NOPAT."
    },
    base: {
      label: "Base (Steady Compounder)",
      cagr: 11.8, ebit: 30.0, tax: 15.0, cashCredit: 60, exitMult: 9.0, payout: 30, buyback: 7.1, catProb: 12,
      gs: [0.16, 0.13, 0.11, 0.10, 0.09],
      ebits: [0.315, 0.31, 0.305, 0.30, 0.30],
      gTerm: 0.035,
      note: "Base Case (45% probability): Decaying 11.8% CAGR; AI & fixed-cost leverage offset modest fee friction to hold ~30.0% EBIT margin (matching FY25's 30.6%); 9.0x EV/NOPAT (~23% discount to EverQuote)."
    },
    bull: {
      label: "Bull (Shakeout Winner)",
      cagr: 16.9, ebit: 33.0, tax: 15.0, cashCredit: 60, exitMult: 12.0, payout: 35, buyback: 7.1, catProb: 12,
      gs: [0.22, 0.20, 0.17, 0.14, 0.12],
      ebits: [0.33, 0.33, 0.33, 0.33, 0.33],
      gTerm: 0.045,
      note: "Bull Case (20% probability): Captures market share as unlicensed rivals exit, AI post-sale scales, EBIT margin holds 33.0% (current 1H26 level), valued at 12.0x EV/NOPAT."
    }
  },

  /* All 57 regulatory clauses across all 3 layers */
  regulations: [
    /* === LAYER 2: NFRA "TEN DON'TS" DRAFT (10 Items) — Listed first when sorting by impact === */
    {
      id: "Ten Don'ts #10", layer: "ten", layerName: "NFRA 'Ten Don'ts' (Draft)", status: "Draft (Builds on P&C non-motor 金发〔2025〕36号)",
      impact: "high", impactLabel: "Key Watch Item",
      rule: "No Using 'Technical Service Fees' to Bypass Commission Caps or Inflate Intermediary Bargaining Power",
      summary: "Targets sham 'technical service fees' used solely to circumvent commission caps—building on NFRA's P&C non-motor Bao Xing He Yi decrees (金发〔2025〕36号, effective Nov 1, 2025; 金办发〔2026〕68号, Aug 2026, with phased product re-filing through Dec 31, 2026) amid 1H26 industry median short-term health loss ratios of ~36–39%.",
      ybDetail: "Yuanbao's #1 company-specific watch item for 2027 (57.4% of FY25 revenue came from carrier-paid Marketing & Analytics System Services). Because P&C insurers underwrite a large share of China's short-term medical plans, Yuanbao's 30%+ growth across three quarters under active 36号 rules shows encouraging early resilience—not final proof of immunity if draft Item #10 tightens internet-insurance fee splits or pushes more carrier spend into lower-margin Advertising Services.",
      players: ["Yuanbao (#1 Watch / Early Resilience)", "Waterdrop (High Exposure — 41% of Ins. Rev / 37% Total)", "AntSure/WeSure (Low)", "Huize (Low)"]
    },
    {
      id: "Ten Don'ts #8", layer: "ten", layerName: "NFRA 'Ten Don'ts' (Draft)", status: "Draft (Industry testing tighter prompts)",
      impact: "high", impactLabel: "Industry Friction",
      rule: "No Unaware / Password-Free Auto-Deductions or Silent Auto-Renewals",
      summary: "Bans recurring deductions without explicit informed authorization and bans silent policy renewals without affirmative consumer consent. Platform wallet authorization cannot substitute for insurance debit consent.",
      ybDetail: "Creates moderate renewal friction across all monthly-pay short-term medical distributors (including Yuanbao, Waterdrop, AntSure, and WeSure). Reported WeChat Pay pre-debit reminder tests affect the entire short-term medical industry evenly.",
      players: ["Yuanbao (Moderate)", "Waterdrop (High)", "AntSure/WeSure (Moderate-High)", "Huize (Insulated — Long-Term)"]
    },
    {
      id: "Ten Don'ts #7", layer: "ten", layerName: "NFRA 'Ten Don'ts' (Draft)", status: "Draft (Reinforces Art. 10 & Nov 25)",
      impact: "neg", impactLabel: "Moderate Headwind",
      rule: "No Hiding Actual Recurring Deduction Amounts at Checkout",
      summary: "Mandates crystal-clear upfront disclosure of full recurring payment schedules at checkout, eliminating 'RMB 1 first month, RMB 100+ after' payment surprises.",
      ybDetail: "Modestly lowers impulse conversion on monthly-installment policies across the industry, though higher-intent buyers renew better. Yuanbao upgraded its checkout confirmation flow in 2026—helping bring Black Cat complaints down to just 2 in 30 days.",
      players: ["Yuanbao (Moderate)", "Waterdrop (High — Haike Bao)", "AntSure/WeSure (Moderate)", "Huize (Low)"]
    },
    {
      id: "Ten Don'ts #4", layer: "ten", layerName: "NFRA 'Ten Don'ts' (Draft)", status: "Draft (Reinforces Nov 25 Notice)",
      impact: "neg", impactLabel: "Manageable Headwind",
      rule: "No Obfuscated Surrender/Cancellation Paths or Buried Auto-Debit Terms",
      summary: "Bans hiding cancellation buttons in deep app menus or burying auto-debit terms in fine print; requires straightforward cancellation.",
      ybDetail: "Cleaner cancellation flows slightly increase early opt-outs across short-term medical platforms, while building healthier long-term customer trust. Yuanbao's ~30% net margin absorbs this far more comfortably than peers at 10% margins.",
      players: ["Yuanbao (Manageable)", "Waterdrop (Higher Impact)", "AntSure/WeSure (Manageable)", "Huize (Low)"]
    },
    {
      id: "Ten Don'ts #6", layer: "ten", layerName: "NFRA 'Ten Don'ts' (Draft)", status: "Draft (Sept 2026)",
      impact: "neg", impactLabel: "Negative (Medium)",
      rule: "No Disguised Price Hikes via Fake 'Product Upgrades'",
      summary: "Prohibits marketing routine repricing or policy switches as 'comprehensive upgrades' to induce existing policyholders into higher-premium plans.",
      ybDetail: "Constrains a common industry renewal/upsell lever for short-term medical books. Hits Yuanbao, Waterdrop, AntSure, and WeSure equally; requires genuine benefit expansion (e.g., innovative drug/rehab riders) to justify higher pricing.",
      players: ["Yuanbao (Med)", "Waterdrop (Med)", "AntSure/WeSure (Med)"]
    },
    {
      id: "Ten Don'ts #5", layer: "ten", layerName: "NFRA 'Ten Don'ts' (Draft)", status: "Draft (Sept 2026)",
      impact: "mix", impactLabel: "Neutral / Slight Neg",
      rule: "No Unapproved/Unfiled Clauses or Rates & No 'Coverage Shrinkage'",
      summary: "Forbids altering filed insurance terms/rates or designing 'hollowed-out' low-premium, high-deductible products that deny most real claims.",
      ybDetail: "Yuanbao co-designs customized products (like zero-deductible and no-health-disclosure Complete Guardian) through carrier filing processes. Slows aggressive product-tweaking speed slightly but raises the bar against shady rivals.",
      players: ["Yuanbao (Low-Med)", "Waterdrop (Low-Med)", "Small Carriers (High)"]
    },
    {
      id: "Ten Don'ts #9", layer: "ten", layerName: "NFRA 'Ten Don'ts' (Draft)", status: "Draft (Reinforces Art. 5 & 20)",
      impact: "pos", impactLabel: "Slight Positive (Mixed)",
      rule: "No Unlicensed Marketing, Core-Sales Overreach, or Multi-Layer Subcontracting",
      summary: "Bans outsourcing sales to unlicensed entities, letting tech platforms cross into core underwriting/sales, or multi-tier channel subcontracting.",
      ybDetail: "Eliminates layered grey-market sub-brokers competing for the same traffic; requires Yuanbao to keep its external media-buying contracts strictly single-tier and compliant.",
      players: ["Yuanbao (Slight Pos)", "Sub-Brokers (Existential)", "Unlicensed Platforms (Existential)"]
    },
    {
      id: "Ten Don'ts #3", layer: "ten", layerName: "NFRA 'Ten Don'ts' (Draft)", status: "Draft (Already curbing industry)",
      impact: "mix", impactLabel: "Neutral / Slight Neg",
      rule: "No Improper Free-Gift Insurance Bait ('Free Gift -> Paid Upgrade')",
      summary: "Bans using complimentary starter policies (免费赠险) as bait to capture identity/payment authorization and convert users into paid monthly plans.",
      ybDetail: "Hits AntSure, WeSure, Waterdrop, and gift-heavy lead funnels harder than Yuanbao's paid-feed model; affects Yuanbao only on starter-gift campaigns.",
      players: ["AntSure/WeSure (High)", "Waterdrop (High)", "Yuanbao (Low)"]
    },
    {
      id: "Ten Don'ts #2", layer: "ten", layerName: "NFRA 'Ten Don'ts' (Draft)", status: "Draft (Reinforces Nov 25 Notice)",
      impact: "pos", impactLabel: "Positive (Share Gain)",
      rule: "No Unrelated Offline QR-Scan Traffic Hijacking",
      summary: "Outlaws embedding insurance pop-ups into shared bikes, parcel lockers, parking payments, power banks, or vending machines.",
      ybDetail: "Clear competitive win for Yuanbao, which relies on digital feed/precision ads rather than offline QR-code ambush traps. Cuts off a major cheap lead source for aggressive scene-based brokers.",
      players: ["Scene Pop-Up Brokers (Existential)", "Yuanbao (Positive)", "Waterdrop (Mixed)"]
    },
    {
      id: "Ten Don'ts #1", layer: "ten", layerName: "NFRA 'Ten Don'ts' (Draft)", status: "Draft (Reinforces Art. 14)",
      impact: "pos", impactLabel: "Neutral / Slight Pos",
      rule: "No App-Launch, Splash-Screen, or Quick-App Pop-Up Hijacking",
      summary: "Bans confusing normal phone/app use with insurance ads, splash-screen hijacking, or system-level 'Quick App' (快应用) ambush pop-ups.",
      ybDetail: "Wipes out the lowest-quality pop-up ad networks. Yuanbao must ensure third-party ad networks strip out any hijacking inventory, while benefitting from cleaner ad auctions.",
      players: ["Pop-Up Networks (Existential)", "Yuanbao (Neutral-Pos)", "Waterdrop (Mixed)"]
    },

    /* === LAYER 3: NOV 25, 2026 NFRA FORMAL ENFORCEMENT NOTICE (8 Practices) === */
    {
      id: "Nov 25 Notice #1", layer: "nov25", layerName: "NFRA Nov 25 Enforcement Notice", status: "ACTIVE (Issued Nov 25, 2026)",
      impact: "neg", impactLabel: "Negative (Reputation/Audit)",
      rule: "Misleading Elderly Consumers by Exploiting Lower Digital Literacy",
      summary: "Orders immediate self-inspection and rectification against sales flows that confuse senior citizens into unintended recurring insurance policies.",
      ybDetail: "While Yuanbao's Black Cat 30-day complaints dropped to just 2 (after 2026 confirmation upgrades), media coverage in 2026 specifically flagged elderly auto-debit cases industry-wide. Expect stricter age-gated confirmation friction.",
      players: ["Yuanbao (Watch)", "Waterdrop (High)", "All Online Brokers (Med-High)"]
    },
    {
      id: "Nov 25 Notice #4", layer: "nov25", layerName: "NFRA Nov 25 Enforcement Notice", status: "ACTIVE (Issued Nov 25, 2026)",
      impact: "neg", impactLabel: "Negative (Med-High)",
      rule: "Low-Price Inducement ('Only a Few RMB/Month' / 'RMB 0.1–1 First Month')",
      summary: "Formally flags low-price promotional bait as an improper sales practice requiring mandatory rectification and internal accountability.",
      ybDetail: "Turns Art. 10 into active NFRA inspection enforcement right in Q4 2026. Chinese financial media in Dec 2026 highlighted Waterdrop's subsidiary Haike Bao over RMB 0.1 -> RMB 89.25 billing; Yuanbao faces the same industry-wide ad-copy constraint.",
      players: ["Waterdrop/Haike Bao (High)", "Yuanbao (Med-High)", "AntSure/ZhongAn (Med-High)"]
    },
    {
      id: "Nov 25 Notice #5", layer: "nov25", layerName: "NFRA Nov 25 Enforcement Notice", status: "ACTIVE (Issued Nov 25, 2026)",
      impact: "high", impactLabel: "High Risk (Checkout Friction)",
      rule: "Embedding Hidden Auto-Deductions & Default Auto-Renewals in Consumer Scenarios",
      summary: "The notice's heaviest section: cracks down on insurance tucked into shopping, ticketing, short videos, livestreams, and lending with default-checked auto-renewal, password-free debit, or hidden cancel keys.",
      ybDetail: "Paired with industry reports of WeChat Pay testing two-step pre-debit notification reminders, this incrementally raises opt-outs on 'passive' monthly installments across all short-term medical sellers.",
      players: ["AntSure/WeSure (High)", "Waterdrop (High)", "Yuanbao (Med-High)", "Huize (Low)"]
    },
    {
      id: "Nov 25 Notice #6", layer: "nov25", layerName: "NFRA Nov 25 Enforcement Notice", status: "ACTIVE (Issued Nov 25, 2026)",
      impact: "neg", impactLabel: "Negative (Medium)",
      rule: "'Black-Box' Programmatic Advertising Placement",
      summary: "Targets opaque third-party ad buying where insurers/brokers lose visibility over ad creatives, landing pages, and traffic sub-sources.",
      ybDetail: "Directly touches programmatic feed buying (~97% of YB's S&M spend). Because Yuanbao controls its own self-operated landing pages and HQ compliance review, it can comply—at the cost of higher audit overhead and slower creative A/B iteration.",
      players: ["Yuanbao (Med)", "Waterdrop (Med-High)", "Small Brokers (High)"]
    },
    {
      id: "Nov 25 Notice #8", layer: "nov25", layerName: "NFRA Nov 25 Enforcement Notice", status: "ACTIVE (Issued Nov 25, 2026)",
      impact: "pos", impactLabel: "Positive (Hits Rival Waterdrop)",
      rule: "Using Serious-Illness Medical Crowdfunding Platforms to Deceive/Induce Policy Purchases",
      summary: "Explicitly names serious-illness crowdfunding platforms popping up 'RMB 0 insurance' prompts to donors and patients.",
      ybDetail: "Zero direct exposure for Yuanbao (YB does not run a crowdfunding platform). Directly hits Waterdrop's Shuidichou (which was just featured on CCTV National Radio in Nov 2026 over a donor mistakenly enrolled in 4 policies).",
      players: ["Waterdrop / Shuidichou (Severe Hit)", "Qingsong (Med-High)", "Yuanbao (Positive / Insulated)"]
    },
    {
      id: "Nov 25 Notice #7", layer: "nov25", layerName: "NFRA Nov 25 Enforcement Notice", status: "ACTIVE (Issued Nov 25, 2026)",
      impact: "pos", impactLabel: "Slight Positive",
      rule: "Out-of-Control Official Internet Accounts & Unsupervised Social Media Matrixes",
      summary: "Targets insurers/intermediaries allowing unmonitored sub-accounts or third parties to run misleading campaigns under official-looking names.",
      ybDetail: "Yuanbao operates centralized self-owned channels and does not rely on external KOL/MCN IP networks, putting it ahead of fragmented brokerages.",
      players: ["Yuanbao (Slight Pos)", "MCN-Heavy Brokers (High Risk)"]
    },
    {
      id: "Nov 25 Notice #3", layer: "nov25", layerName: "NFRA Nov 25 Enforcement Notice", status: "ACTIVE (Issued Nov 25, 2026)",
      impact: "mix", impactLabel: "Neutral (Compliance Baseline)",
      rule: "Deliberately Concealing Policy Risks/Exclusions or Exaggerating Coverage",
      summary: "Mandates prominent disclosure of exclusions, waiting periods, and pre-existing condition rules rather than highlighting 'RMB 6 million coverage' alone.",
      ybDetail: "Applies across the entire industry. Notably, Yuanbao's shift toward no-health-disclosure products (Complete Guardian) reduces pre-existing-condition dispute risk—though claims loss ratios must be managed closely with carriers.",
      players: ["All Insurers & Brokers (Baseline)"]
    },
    {
      id: "Nov 25 Notice #2", layer: "nov25", layerName: "NFRA Nov 25 Enforcement Notice", status: "ACTIVE (Issued Nov 25, 2026)",
      impact: "mix", impactLabel: "Neutral (Offline Only)",
      rule: "Using Offline 'Customer Appreciation' Seminars to Induce Impulse Buying",
      summary: "Targets traditional offline agency/bancassurance seminar hard-selling.",
      ybDetail: "Offline traditional agency issue—zero direct exposure for Yuanbao's 100% digital model.",
      players: ["Offline Agencies (Med)", "Yuanbao (None)"]
    },

    /* === LAYER 1: SEPT 30, 2026 8-MINISTRY ONLINE MARKETING MEASURES (All 39 Articles) === */
    {
      id: "Art. 1", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral (Framework)",
      rule: "Legal Basis & Consumer Protection Mandate",
      summary: "Establishes statutory authority across 8 ministries (PBOC, NFRA, CSRC, CAC, MIIT, SAMR, etc.) to unify online financial marketing supervision.",
      ybDetail: "Uniform baseline across all banking, wealth, lending, and insurance institutions.",
      players: ["All Financial Sector (Neutral)"]
    },
    {
      id: "Art. 2", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (Med-High)",
      rule: "License Gate: Only Licensed Institutions & Mandated Platforms May Market",
      summary: "Strictly prohibits unlicensed entities from independently or indirectly marketing financial/insurance products online.",
      ybDetail: "Major structural tailwind for Yuanbao, which holds licensed mainland insurance brokerage & agency subsidiaries. Wipes out unlicensed lead-gen intermediaries competing in the same ad auctions.",
      players: ["Yuanbao (Positive)", "Huize (Positive)", "Unlicensed Lead-Gen (Existential)"]
    },
    {
      id: "Art. 3", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral",
      rule: "Definitions of Financial Institutions, Products & Third-Party Platforms",
      summary: "Clarifies the distinct legal roles of licensed financial intermediaries vs. third-party internet traffic platforms.",
      ybDetail: "Formally categorizes Yuanbao as a licensed intermediary and Douyin/WeChat/Baidu as third-party internet platforms.",
      players: ["All Platforms (Neutral)"]
    },
    {
      id: "Art. 4", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral",
      rule: "Core Principles: Honest, Fair, Lawful & Consumer-Rights Oriented",
      summary: "Baseline conduct standard prohibiting deceptive or unfair marketing practices.",
      ybDetail: "Matches Yuanbao's existing pre-publication compliance review pipeline.",
      players: ["All Financial Sector (Neutral)"]
    },
    {
      id: "Art. 5", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Mixed (Medium)",
      rule: "Licensed Scope Only & Strict Ban on Platform Subcontracting",
      summary: "Institutions may only market within their license scope; mandated platforms cannot subcontract marketing further down a chain.",
      ybDetail: "Kills multi-layer traffic arbitrageurs (tailwind vs. grey peers), but confines Yuanbao strictly to insurance (blocking non-insurance wealth/lending bundling) and requires zero-subcontracting media audits.",
      players: ["Yuanbao (Mixed)", "Layered Ad Arbitrageurs (Existential)"]
    },
    {
      id: "Art. 6", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral / Constraint",
      rule: "Ban on Marketing Illegal or Unlicensed Cross-Border Financial Activities",
      summary: "Prohibits online marketing of financial products not approved for mainland distribution.",
      ybDetail: "Protects licensed domestic brokers, but explicitly prevents Yuanbao's newly acquired Hong Kong brokerage from marketing unlicensed offshore HK policies online to mainland residents.",
      players: ["Yuanbao HK (Constraint)", "Offshore Grey Brokers (High)"]
    },
    {
      id: "Art. 7", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral (Compliance Cost)",
      rule: "HQ Pre-Approval of All Marketing Content; No Unauthorized Edits by Platforms",
      summary: "Financial institutions must centrally approve all ad materials via headquarters; third-party channels cannot modify approved copy/creatives.",
      ybDetail: "Yuanbao already drafts/guides creatives for ad channels. Increases ongoing audit logging overhead for rapid AI-driven A/B ad testing across all licensed brokers.",
      players: ["Yuanbao (Low)", "Waterdrop (Low)", "Huize (Low)"]
    },
    {
      id: "Art. 8", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative",
      rule: "Accurate, Uncropped Disclosure of Product, Provider, Pricing & Risks",
      summary: "Requires marketing copy to match contract terms accurately, including exclusions, cooling-off periods, and non-guaranteed renewal terms.",
      ybDetail: "Longer mandatory disclosures cannot be cropped by feed platforms, modestly weighing on click-through rates industry-wide.",
      players: ["All Online Brokers (Low-Med)"]
    },
    {
      id: "Art. 9", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral",
      rule: "Public Product/Partner Lists & Clear Seller Identity Disclosure",
      summary: "Official portals must maintain updated lists of partner carriers/products; third-party platforms must clearly identify the actual licensed institution.",
      ybDetail: "Routine disclosure upkeep; Yuanbao already publishes carrier partner lists and brokerage licenses on its portal.",
      players: ["All Licensed Brokers (Low)"]
    },
    {
      id: "Art. 10", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Negative (Med-High — Key Art.)",
      rule: "Ban on Misleading Claims, 'Zero-Risk' Phrases & Selective First-Installment Pricing",
      summary: "Explicitly outlaws advertising only the discounted first-month installment (e.g., 'RMB 1/month') without equally prominent full-price disclosure.",
      ybDetail: "The #1 direct headwind inside the Sept 30 Measures. Short-term medical insurance across China historically leaned on low first-month hooks; removing them reduces top-of-funnel conversion industry-wide starting Q4 2026.",
      players: ["Yuanbao (Med-High)", "Waterdrop (High)", "AntSure/WeSure (Med-High)", "Huize (Low)"]
    },
    {
      id: "Art. 11", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Slight Positive (Hits Super-Apps)",
      rule: "Mandatory Separate Display Zones for Different Financial Product Categories",
      summary: "Requires strict visual separation between payments, consumer credit, wealth management, and insurance.",
      ybDetail: "Minimal redesign for pure-play insurance brokers (Yuanbao, Huize), while adding friction to Alipay (AntSure) and WeChat (WeSure) super-app cross-display funnels.",
      players: ["AntSure/WeSure (Negative)", "Yuanbao (Slight Pos)", "Huize (Neutral)"]
    },
    {
      id: "Art. 12", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral (Curbs Super-Apps)",
      rule: "Payment Institutions Cannot Embed Loans/Wealth Products in Payment Checkouts",
      summary: "Targets Alipay/WeChat Pay/Meituan checkout embedding of credit/wealth products (Huabei, Yuefu).",
      ybDetail: "Not directed at insurance brokers, though indirectly curtails super-app financial checkout dominance.",
      players: ["Ant/Tencent/Meituan Pay (Neg)", "Yuanbao (Neutral)"]
    },
    {
      id: "Art. 13", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative (Low-Med)",
      rule: "Algorithmic Marketing Guardrails & Mandatory Non-Personalized Opt-Out",
      summary: "Algorithms cannot induce excessive financial consumption and must provide users a clear opt-out to non-personalized content.",
      ybDetail: "Yuanbao's core moat is algorithmic user matching (5,100+ models). While opt-outs existed under 2022 CAC rules, joint NFRA+CAC enforcement raises compliance scrutiny on ad targeting.",
      players: ["Yuanbao (Low-Med)", "Waterdrop (Low-Med)", "Ad Platforms (Med)"]
    },
    {
      id: "Art. 14", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative (Low)",
      rule: "No Disruptive Pop-Ups; Prominent One-Click Close Button Mandatory",
      summary: "Bans ads that interfere with normal internet usage or use fake/tiny close buttons.",
      ybDetail: "Restricts intrusive pop-up inventory across third-party apps; hits aggressive pop-up networks much harder than Yuanbao's mainstream feed ads.",
      players: ["Pop-Up Networks (High)", "Yuanbao (Low)"]
    },
    {
      id: "Art. 15", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Neutral / Slight Neg",
      rule: "Ban on Illegal Bundling & Pre-Checked Consent Boxes",
      summary: "Requires explicit un-checked opt-in for any bundled or add-on financial products.",
      ybDetail: "Hurts travel/lending/payment checkouts sneaking in insurance, while also capping Yuanbao's ability to run frictionless default-checked multi-policy bundles (e.g., health + pet/accident).",
      players: ["Travel/Lending Checkouts (High)", "AntSure/WeSure (Med)", "Yuanbao (Low-Med)"]
    },
    {
      id: "Art. 16", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (High — Major Tailwind)",
      rule: "Livestreams, Short Videos & Social Accounts Must Use Licensed Institutional Staff",
      summary: "Outlaws unlicensed influencers, celebrities, and MCNs from marketing financial/insurance products on Douyin, Kuaishou, WeChat Video, and Xiaohongshu.",
      ybDetail: "Huge relative win for Yuanbao. Management confirmed YB does not rely on external celebrity/KOL IP—purging unlicensed MCNs removes aggressive competitors from short-video feeds.",
      players: ["KOLs & MCNs (Existential)", "Yuanbao (High Positive)", "Licensed Brokers (Positive)"]
    },
    {
      id: "Art. 17", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Slight Positive",
      rule: "Strict Endorsement Rules for Experts, Associations & Celebrities",
      summary: "Subjects any expert/doctor/celebrity endorsements of financial products to strict Advertising Law liability.",
      ybDetail: "Curbs rival 'celebrity doctor' health-insurance endorsement funnels.",
      players: ["KOL/Celebrity Campaigns (Neg)", "Yuanbao (Slight Pos)"]
    },
    {
      id: "Art. 18", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (Medium)",
      rule: "Unqualified Entities Banned From Using Regulated Financial Terms in App/Account Names",
      summary: "Prevents unlicensed entities from using words like 'insurance', 'broker', or 'finance' in apps, mini-programs, or WeChat accounts.",
      ybDetail: "Cleans out copycat mini-programs and fake 'official insurance' WeChat accounts competing for consumer search and trust.",
      players: ["Copycat Accounts (Existential)", "Yuanbao (Positive)"]
    },
    {
      id: "Art. 19", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral",
      rule: "Trademark Restrictions on Regulated Financial Terms",
      summary: "Bars unqualified entities from registering regulated financial terminology as trademarks.",
      ybDetail: "Minor brand-protection positive for licensed institutions.",
      players: ["Licensed Institutions (Slight Pos)"]
    },
    {
      id: "Art. 20", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (Med-High)",
      rule: "Third-Party Platforms Cannot Intervene in Contracts, Funds, Suitability, or Consultation",
      summary: "Draws a hard firewall: ad/internet platforms may only display approved marketing—never touch contract signing, premium flows, underwriting checks, or interactive sales advice.",
      ybDetail: "Matches Yuanbao's architecture cleanly: ad platforms deliver traffic, while consultation, underwriting, and checkout happen inside Yuanbao's own licensed brokerage ecosystem. Disqualifies shadow 'tech brokers'.",
      players: ["Yuanbao (Positive)", "Unlicensed Tech Platforms (Existential)", "AntSure/WeSure (Friction)"]
    },
    {
      id: "Art. 21", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (Medium)",
      rule: "Pre-Cooperation Vetting & Ban on Disguised 'Financial Education Course' Funnels",
      summary: "Institutions must vet platform partners upfront; explicitly outlaws the 'RMB 1 financial literacy course -> insurance hard-sell' funnel.",
      ybDetail: "Eliminates a widespread rival MCN acquisition tactic. Yuanbao spun off its legacy knowledge-sharing business prior to its 2025 IPO, leaving it clean.",
      players: ["Financial-Ed MCNs (Existential)", "Yuanbao (Positive)"]
    },
    {
      id: "Art. 22", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral",
      rule: "Mandatory Written Cooperation Agreements (Scope, Liability & Data Security)",
      summary: "Requires formal written contracts clearly dividing compliance, consumer-protection, and data liabilities between institutions and platforms.",
      ybDetail: "Standard practice already in place for Yuanbao's direct traffic channel contracts.",
      players: ["All Licensed Brokers (Low)"]
    },
    {
      id: "Art. 23", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative (Low)",
      rule: "Continuous Partner Monitoring & Mandatory Termination for Serious Violations",
      summary: "Institutions must actively audit platform partners and cut off non-compliant channels immediately.",
      ybDetail: "Adds vendor-monitoring compliance costs and minor disruption risk if a media partner faces temporary rectification.",
      players: ["All Online Brokers (Low)"]
    },
    {
      id: "Art. 24", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Mixed / Slight Neg",
      rule: "Distinct Institutional Branding & Mandatory Platform-to-Institution Jump-Page Identification",
      summary: "Requires clear brand separation and visual handoff warnings when users jump from an internet platform to a licensed financial institution (reinforcing prior 2020 CBIRC traceability & reading-timer standards).",
      ybDetail: "Adds modest click-through friction before users reach Yuanbao's checkout page—while simultaneously weakening AntSure/WeSure's ability to blur Alipay/WeChat branding with underlying insurers.",
      players: ["Yuanbao (Slight Neg)", "Waterdrop (Slight Neg)", "AntSure/WeSure (Med Neg)"]
    },
    {
      id: "Art. 25", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (Medium)",
      rule: "Platforms Must Verify Advertiser Licenses & Police Content",
      summary: "Makes Douyin, Tencent, and Baidu legally responsible for verifying financial advertisers' licenses and purging violators.",
      ybDetail: "Major platforms purged 45,000+ non-compliant financial marketing posts in Q3 2026 alone—clearing auction clutter for licensed buyers like Yuanbao.",
      players: ["Yuanbao (Positive)", "Unlicensed Advertisers (Purged)"]
    },
    {
      id: "Art. 26", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Slight Positive",
      rule: "Anti-Monopoly & Unfair Competition Safeguard on Platforms",
      summary: "Prohibits internet platforms from abusing market dominance or unfairly restricting competing licensed institutions.",
      ybDetail: "Gives independent brokers like Yuanbao legal leverage against traffic throttling by super-apps that operate competing in-house agencies (WeSure/AntSure).",
      players: ["Yuanbao (Slight Pos)", "Super-Apps (Constrained)"]
    },
    {
      id: "Art. 27", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative (Low-Med)",
      rule: "Explicit Consent & Strict Security Required for Customer Data Sharing",
      summary: "Restricts data transfer between ad platforms and financial institutions without explicit user authorization.",
      ybDetail: "Yuanbao's 5,100+ AI models rely heavily on behavioral signals. Tighter third-party data walls increase the strategic importance of first-party user data capture.",
      players: ["Yuanbao (Low-Med)", "Waterdrop (Low-Med)", "Data Brokers (High)"]
    },
    {
      id: "Arts. 28–31", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral / Favors Scale",
      rule: "Multi-Agency Joint Supervision (NFRA, PBOC, CAC, MIIT, SAMR) & Self-Regulation",
      summary: "Establishes coordinated cross-ministry enforcement, closing loopholes between financial regulators and internet/algorithm regulators.",
      ybDetail: "Raises fixed compliance overhead across the sector, disproportionately burdening small sub-scale brokers while favoring well-capitalized public operators.",
      players: ["Small Brokers (Neg)", "Large Public Brokers (Relative Pos)"]
    },
    {
      id: "Arts. 32–35", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral (Higher Stakes)",
      rule: "Escalated Penalties: Warnings, Rectification Orders, Fines, App Shutdowns & Criminal Referral",
      summary: "Empowers regulators to fine institutions, suspend apps/mini-programs, revoke licenses, or refer severe cases for prosecution.",
      ybDetail: "Deters reckless competitors (AntSure received a statutory RMB 300k [~$45k] regulatory fine plus RMB 70k personal fine from Zhejiang NFRA on June 3, 2026), while raising the cost of any internal compliance mistake at Yuanbao.",
      players: ["All Market Participants (Higher Stakes)"]
    },
    {
      id: "Art. 36", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral (Out of Scope)",
      rule: "Scope Extension to Private Funds, FX & Local Financial Organizations",
      summary: "Extends the marketing measures to non-bank local financial institutions and private funds.",
      ybDetail: "Outside Yuanbao's insurance business scope.",
      players: ["Private Funds / Local FinCos (Only)"]
    },
    {
      id: "Art. 37", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative (Medium)",
      rule: "Chapter IV Platform Rules Also Apply to Institution-to-Institution Cooperation",
      summary: "Subjects cooperation *between* licensed financial institutions (e.g., an insurance carrier and a licensed broker) to the same vetting, branding, data, and termination rules.",
      ybDetail: "Important subtle risk: strengthens insurance carriers' compliance oversight and bargaining leverage over Yuanbao (recall YB's top 3 carriers represent 67% of total revenue).",
      players: ["Yuanbao (Med — Carrier Leverage)", "Waterdrop (Med)", "Huize (Low-Med)"]
    },
    {
      id: "Arts. 38–39", layer: "sep30", layerName: "Sept 30 8-Ministry Measures", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Timing Checkpoint",
      rule: "Joint 8-Ministry Interpretation & September 30, 2026 Effective Date",
      summary: "Officially puts all 39 articles into force on September 30, 2026.",
      ybDetail: "Crucial timing insight: Q3 2026 ended Sept 30, meaning financial P&L impacts on conversion and CAC will only begin appearing in Q4 2026 and 1H 2027—making Dec 17 Q3 call commentary on Q4 trends vital.",
      players: ["All Players (Q4 2026 Inflection)"]
    }
  ]
};
