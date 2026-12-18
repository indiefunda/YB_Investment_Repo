/* ==========================================================================
   YUANBAO (NASDAQ: YB) — Structured Dataset
   - 52 Regulatory Entries (39 Official Sept 30 Articles grouped into 32 cards + 2 Official Fall 2026 P&C Decrees + 9 Press-Reported Draft Themes + 1 Related Fee-Rule Watch Item + 8 Press-Reported Internal Enforcement Patterns)
   - Quarterly Series (FY2023–25 Audited 20-F; Q1–Q3 2026 Unaudited 6-K)
   - 2031 Valuation Constants (Valuation Date: 2026-12-17; Market Price Date: 2026-12-16; Q3 6-K Fed H.10 FX 6.7045)
   ========================================================================== */

window.YB_DATA = {
  meta: {
    valuationDate: "2026-12-17",
    marketPriceDate: "2026-12-16",
    priceUsd: 12.77,
    fxUsdCny: 6.7045,
    fxCnyUsd: 1 / 6.7045,
    dilutedAdsM: 47.270,
    basicAdsM: 44.495,
    y0RevUsd: 824.11812961,
    y0EbitUsd: 276.35568151,
    startingExcessCashUsd: 680.63451413,
    strictLiquidationCashUsd: 500.2,
    offshoreCashTcatUsd: 71.29539861287195,
    salesToCap: 40.0,
    netIntYield: 0.015,
    corpDivWht: 0.10,
    adrFee: 0.05,
    catDiv1: 1.11595,
    catDiv2: 1.12702
  },

  layerSources: {
    sep30: {
      sourceType: "Official Final Law",
      sourceLabel: "PBOC/NFRA et al. Ann. [2026] No. 9 (gov.cn)",
      sourceUrl: "https://www.gov.cn/zhengce/zhengceku/202604/content_7066927.htm"
    },
    ten: {
      sourceType: "Press-Reported Non-Public Draft",
      sourceLabel: "21st Century Business Herald (Sept 24, 2026)",
      sourceUrl: "https://www.21jingji.com/article/20260924/herald/789dc9b93fe030634cd47c1e95a79198.html"
    },
    nov25: {
      sourceType: "Press-Reported Internal Circular",
      sourceLabel: "Shanghai Securities News (Nov 26, 2026)",
      sourceUrl: "https://www.cnstock.com/commonDetail/834305"
    }
  },

  quarters: [
    { q: "Q1 24", rev: 674.5, dist: 221.9, sys: 451.7, ads: 0,    os: 38.3,  sm: 428.9, ni: 132.9, cash: 0 },
    { q: "Q2 24", rev: 854.5, dist: 282.3, sys: 571.2, ads: 0,    os: 40.8,  sm: 527.5, ni: 195.9, cash: 0 },
    { q: "Q3 24", rev: 866.8, dist: 289.8, sys: 574.9, ads: 0,    os: 44.8,  sm: 459.6, ni: 244.6, cash: 0 },
    { q: "Q4 24", rev: 888.8, dist: 287.3, sys: 596.4, ads: 0,    os: 42.6,  sm: 374.0, ni: 292.3, cash: 2335.9 },
    { q: "Q1 25", rev: 970.1, dist: 321.8, sys: 647.0, ads: 0,    os: 44.8,  sm: 493.2, ni: 295.1, cash: 2766.7 },
    { q: "Q2 25", rev: 1069.9,dist: 350.6, sys: 718.2, ads: 0,    os: 40.9,  sm: 602.1, ni: 304.7, cash: 3418.7 },
    { q: "Q3 25", rev: 1157.9,dist: 373.3, sys: 783.5, ads: 0,    os: 45.1,  sm: 569.6, ni: 370.4, cash: 3697.8 },
    { q: "Q4 25", rev: 1175.3,dist: 401.1, sys: 774.1, ads: 0,    os: 36.7,  sm: 552.3, ni: 337.4, cash: 3986.9 },
    { q: "Q1 26", rev: 1315.9,dist: 411.3, sys: 904.6, ads: 0,    os: 47.5,  sm: 638.2, ni: 387.6, cash: 4689.7 },
    { q: "Q2 26", rev: 1392.2,dist: 457.4, sys: 881.9, ads: 52.8, os: 97.8,  sm: 679.3, ni: 413.2, cash: 5160.1 },
    { q: "Q3 26", rev: 1435.9,dist: 428.7, sys: 788.1, ads: 219.1,os: 231.0, sm: 515.9, ni: 449.7, cash: 5320.0 }
  ],

  /* Verified YB vs. Waterdrop (NYSE: WDH) 5-quarter series (RMB M) for Part 04 peer tab charts.
     WDH Q2 26 uses restated Q3-release lines (OC 539.4, S&M 630.4); Q1 26 reflects implied 9M26
     reclassification (OC 488.6, S&M 536.9; total opex unchanged at 1,162.3). */
  wdhCompare: {
    quarters: [
      { q: "Q3 25", ybRev: 1157.9, ybSm: 569.6, wdhRev: 974.9,  wdhSm: 243.0 },
      { q: "Q4 25", ybRev: 1175.3, ybSm: 552.3, wdhRev: 1411.2, wdhSm: 506.8 },
      { q: "Q1 26", ybRev: 1315.9, ybSm: 638.2, wdhRev: 1242.2, wdhSm: 536.9 },
      { q: "Q2 26", ybRev: 1392.2, ybSm: 679.3, wdhRev: 1448.2, wdhSm: 630.4 },
      { q: "Q3 26", ybRev: 1435.9, ybSm: 515.9, wdhRev: 1368.6, wdhSm: 659.9 }
    ],
    q3StackPct: {
      yb:  { direct: 16.1, sm: 35.9, rdGa: 13.1, ebit: 34.9 },
      wdh: { direct: 31.8, sm: 48.2, rdGa: 9.9,  ebit: 10.0 }
    }
  },

  presets: {
    bear: {
      label: "Bear (Slower Growth & Margin Trim)",
      cagr: 5.0, ebit: 24.0, tax: 12.8, cashCredit: 60, exitMult: 6.5, payout: 25, buyback: 5.0, catProb: 10,
      gs: [0.07, 0.06, 0.05, 0.04, 0.03],
      ebits: [0.285, 0.27, 0.255, 0.245, 0.24],
      taxes: [0.119, 0.118, 0.128, 0.128, 0.128],
      gTerm: 0.025,
      note: "Bear Case (23% weight — held intact post-Q3 call): Revenue slows to 5.0% CAGR under P&C fee-consistency and expense-allocation rules & rising health loss ratios, EBIT trims ~11 pts from Q3's 34.9% to 24.0%, effective EIT 11.9%→12.8% (floored at 12.8% in 2029–31 so +2.2% PRC WHT meets Pillar Two's 15% floor); $5M/yr buybacks; 6.5x EV/NOPAT."
    },
    base: {
      label: "Base (Steady Compounder)",
      cagr: 11.8, ebit: 30.0, tax: 12.6, cashCredit: 60, exitMult: 9.0, payout: 30, buyback: 12.0, catProb: 10,
      gs: [0.16, 0.13, 0.11, 0.10, 0.09],
      ebits: [0.315, 0.31, 0.305, 0.30, 0.30],
      taxes: [0.122, 0.123, 0.124, 0.125, 0.126],
      gTerm: 0.035,
      note: "Base Case (47% weight): Decaying 11.8% CAGR; 30.0% EBIT margin (conservative ~350–490 bps below 9M/Q3 actuals, backed by management's Q3 margin-first pledge); effective EIT 12.2%→12.6% (+2.6% WHT clears 15% Pillar Two floor under GloBE Art. 4.3.2(e)); $12M/yr buybacks (vs $10.6M executed in 5.5 mos); 9.0x EV/NOPAT."
    },
    bull: {
      label: "Bull (Shakeout Winner)",
      cagr: 16.9, ebit: 33.0, tax: 13.0, cashCredit: 60, exitMult: 12.0, payout: 35, buyback: 12.0, catProb: 10,
      gs: [0.22, 0.20, 0.17, 0.14, 0.12],
      ebits: [0.33, 0.33, 0.33, 0.33, 0.33],
      taxes: [0.124, 0.125, 0.127, 0.129, 0.130],
      gTerm: 0.045,
      note: "Bull Case (20% weight): Captures share as unlicensed rivals exit while scaling Advertising Services & family plans, 33.0% EBIT margin (below Q3's 34.9%), effective EIT 12.4%→13.0% (+3.0% WHT = 16.0% GloBE ETR); $12M/yr buybacks; 12.0x EV/NOPAT."
    }
  },

  /* 52 entries: 39 Official Sept 30 Articles (grouped into 32 cards) + 2 Official Fall 2026 P&C Decrees + 9 Press-Reported Draft Themes + 1 Related Fee-Rule Watch Item + 8 Press-Reported Internal Enforcement Patterns */
  regulations: [
    /* === LAYER 2: ACTIVE OFFICIAL P&C RULES & PRESS-REPORTED CONSULTATION DRAFT ("Ten Don'ts" Themes) === */
    {
      id: "Official P&C: Expense Allocation Notice (金办发〔2026〕88号)", layer: "ten", layerName: "P&C Expense Allocation Notice", status: "Official Final Rule (Issued Nov 6 / Pub. Nov 13, 2026)",
      sourceType: "Official Final Law (NFRA)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1279049&itemId=861&generaltype=1",
      sourceLabel: "NFRA P&C Expense Allocation Notice 金办发〔2026〕88号 (nfra.gov.cn)",
      impact: "high", impactLabel: "Key 2027 Watch",
      rule: "P&C Insurer Expense Allocation Rule — How Carrier Budgets Account for Yuanbao's Fees",
      summary: "Plain English: '金办发〔2026〕88号' is a document number, not Article 88 or 88 rules. This NFRA General Office notice requires P&C insurers to assign costs to the products and channels that cause them, keep the allocation rules stable and auditable, and embed the calculations in finance, actuarial and core IT systems. It targets false or delayed expense booking, and shifting costs between products or channels to bypass filed rate and expense limits. In 'Bao Xing He Yi' (报行合一), filed assumptions must match actual execution. Cited by management on the Dec 17 Q3 call.",
      ybDetail: "Author assessment: applies to P&C insurers, not directly to brokers like Yuanbao. It matters indirectly through carrier budgets: if Yuanbao's System Services or marketing fees count as acquisition costs for a policy, the carrier has less room to pay above the expense envelope it filed for that product. It does not ban technical-service or advertising fees, or cap broker commissions. Carrier-paid marketing/analytics was 57.4% of FY25 revenue; watch whether the rule compresses fees or shifts them from System Services (¥788.1M in Q3, -10.6% QoQ) to Advertising Services (¥219.1M).",
      players: ["Yuanbao (Key 2027 Watch)", "Waterdrop (High Exposure — Tech Fees)", "P&C Carriers (System Audit)", "Huize (Low — Long-Term Life)"]
    },
    {
      id: "Official P&C: Product Dev Rules", layer: "ten", layerName: "Official P&C Product Governance", status: "Official Final Rule (Sept 30 / Eff. Nov 1, 2026)",
      sourceType: "Official Final Law (NFRA)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1274236&itemId=861&generaltype=1",
      sourceLabel: "NFRA P&C Product Dev Provisions (nfra.gov.cn)",
      impact: "neg", impactLabel: "Moderate Headwind",
      rule: "Provisions on Administration of Insurance Product Development by P&C Companies",
      summary: "Cited by Yuanbao management on the Dec 17 Q3 call: establishes executive Product Management Committees, enforces standard industry clauses and benchmark pure-risk loss rates, restricts rider/add-on proliferation, and prohibits altering filed terms or rates via side agreements.",
      ybDetail: "Author assessment: Aligns with management's Q3 call expectation of a structural rise in health insurance loss ratios (better consumer value, tighter carrier expense budgets). Raises the bar on product co-design—favoring licensed scale partners with strong claims/retention data while compressing aggressive short-term teaser structures.",
      players: ["Yuanbao (Moderate — Focus on LTV)", "Waterdrop (Moderate)", "Small P&C Carriers (High)", "Huize (Low)"]
    },
    {
      id: "Press Analysis: Tech Fees", layer: "ten", layerName: "Press-Reported Draft / Fee Consistency", status: "Press Analysis & Active P&C Rules (Non-Auto Supervision Notice & Governance Action Plan)",
      sourceType: "Press Analysis + Official P&C Decrees",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1228568&itemId=861&generaltype=1",
      sourceLabel: "NFRA Non-Auto Insurance Supervision Notice 金发〔2025〕36号 (nfra.gov.cn)",
      impact: "high", impactLabel: "Key Watch Item",
      rule: "Channel Fee Consistency ('Bao Xing He Yi') & Scrutiny of Carrier-Paid Technical Service Fees",
      summary: "Note on sourcing: The consultation draft text of the 'Ten Don'ts' (十不得) is non-public, and no public press report confirms a verbatim numbered clause banning technical service fees. Rather, financial-press commentary links channel-management rules to three official P&C documents: the Non-Auto Insurance Supervision Notice (金发〔2025〕36号), the Non-Auto Insurance Comprehensive Governance Action Plan (金办发〔2026〕68号), and the Nov 2026 P&C Expense Allocation Notice (金办发〔2026〕88号), which tightens how carriers attribute costs to products and channels.",
      ybDetail: "Author assessment: Yuanbao's #1 company-specific 2027 watch item. In Q3 2026, legacy System Services flattened (+0.6% YoY / -10.6% QoQ to ¥788.1M) while carrier-paid Advertising Services jumped 4.15x QoQ to ¥219.1M (15.3% of rev). Even so, combined (O&S + S&M) improved -380 bps QoQ to 52.0% and EBIT hit a record 34.9%—showing early margin resilience as carrier contracts evolve.",
      players: ["Yuanbao (#1 Watch / Margin Resilient)", "Waterdrop (High Exposure — 41% of Ins. Rev / 37% Total)", "AntSure/WeSure (Low)", "Huize (Low)"]
    },
    {
      id: "Draft Theme: Auto-Debits", layer: "ten", layerName: "Reported 'Ten Don'ts' Draft (Non-Public)", status: "Press-Reported Consultation Draft (Sept 2026)",
      impact: "high", impactLabel: "Industry Friction",
      rule: "Restricting Unaware / Password-Free Auto-Deductions & Silent Auto-Renewals",
      summary: "Press reports on the non-public consultation draft highlight bans on recurring deductions without explicit informed authorization and silent policy renewals without affirmative consumer consent, separating wallet authorization from insurance debit consent.",
      ybDetail: "Author assessment: Creates moderate renewal friction across all monthly-pay short-term medical distributors (Yuanbao, Waterdrop, AntSure, WeSure). WeChat Pay's documented pre-debit notification flow affects the short-term medical industry evenly.",
      players: ["Yuanbao (Moderate)", "Waterdrop (High)", "AntSure/WeSure (Moderate-High)", "Huize (Insulated — Long-Term)"]
    },
    {
      id: "Draft Theme: Checkout Pricing", layer: "ten", layerName: "Reported 'Ten Don'ts' Draft (Non-Public)", status: "Press-Reported Draft (Reinforces Official Art. 10)",
      impact: "neg", impactLabel: "Moderate Headwind",
      rule: "Prohibiting Hidden Recurring Deduction Amounts at Checkout",
      summary: "Reported draft theme reinforcing official Art. 10: mandates upfront disclosure of full recurring payment schedules at checkout, eliminating 'RMB 1 first month, RMB 100+ after' payment surprises.",
      ybDetail: "Author assessment: Modestly lowers impulse conversion on monthly-installment policies across the industry, though higher-intent buyers renew better. Yuanbao upgraded its checkout confirmation flow in 2026 with mandatory 10-second reading timers.",
      players: ["Yuanbao (Moderate)", "Waterdrop (High — Haike Bao)", "AntSure/WeSure (Moderate)", "Huize (Low)"]
    },
    {
      id: "Draft Theme: Easy Cancellation", layer: "ten", layerName: "Reported 'Ten Don'ts' Draft (Non-Public)", status: "Press-Reported Consultation Draft (Sept 2026)",
      impact: "neg", impactLabel: "Manageable Headwind",
      rule: "Prohibiting Obfuscated Surrender/Cancellation Paths & Buried Auto-Debit Terms",
      summary: "Press coverage reports draft restrictions against hiding cancellation buttons in deep app menus or burying auto-debit terms in fine print, requiring straightforward policy surrender paths.",
      ybDetail: "Author assessment: Cleaner cancellation flows slightly increase early opt-outs across short-term medical platforms while improving consumer trust. Yuanbao's ~30% net margin absorbs this far more comfortably than peers at ~10% margins.",
      players: ["Yuanbao (Manageable)", "Waterdrop (Higher Impact)", "AntSure/WeSure (Manageable)", "Huize (Low)"]
    },
    {
      id: "Draft Theme: Fake Upgrades", layer: "ten", layerName: "Reported 'Ten Don'ts' Draft (Non-Public)", status: "Press-Reported Consultation Draft (Sept 2026)",
      impact: "neg", impactLabel: "Negative (Medium)",
      rule: "Restricting Disguised Price Hikes via 'Product Upgrades'",
      summary: "Reported draft theme prohibiting marketing routine repricing or policy switches as 'comprehensive upgrades' to induce existing policyholders into higher-premium plans.",
      ybDetail: "Author assessment: Constrains a common industry renewal/upsell lever for short-term medical books. Hits Yuanbao, Waterdrop, AntSure, and WeSure equally; requires genuine benefit expansion (e.g., innovative drug/rehab riders) to justify higher pricing.",
      players: ["Yuanbao (Med)", "Waterdrop (Med)", "AntSure/WeSure (Med)"]
    },
    {
      id: "Draft Theme: Filed Clauses", layer: "ten", layerName: "Reported 'Ten Don'ts' Draft (Non-Public)", status: "Press-Reported Consultation Draft (Sept 2026)",
      impact: "mix", impactLabel: "Neutral / Slight Neg",
      rule: "Enforcing Filed Clauses/Rates & Preventing 'Coverage Shrinkage'",
      summary: "Reported draft theme forbidding unfiled alterations to insurance terms/rates or 'hollowed-out' low-premium, high-deductible products that deny most real claims.",
      ybDetail: "Author assessment: Yuanbao co-designs customized products (like zero-deductible and no-health-disclosure Complete Guardian) through carrier filing processes. Slows aggressive product-tweaking speed slightly but raises the bar against shady rivals.",
      players: ["Yuanbao (Low-Med)", "Waterdrop (Low-Med)", "Small Carriers (High)"]
    },
    {
      id: "Draft Theme: Channel Boundaries", layer: "ten", layerName: "Reported 'Ten Don'ts' Draft (Non-Public)", status: "Press-Reported Draft (Reinforces Official Arts. 5 & 20)",
      impact: "pos", impactLabel: "Slight Positive (Mixed)",
      rule: "Restricting Unlicensed Marketing, Core-Sales Overreach & Multi-Layer Subcontracting",
      summary: "Reported draft theme aligning with official Arts. 5 & 20: bans outsourcing sales to unlicensed entities, letting tech platforms cross into core underwriting/sales, or multi-tier channel subcontracting.",
      ybDetail: "Author assessment: Eliminates layered grey-market sub-brokers competing for the same traffic; requires Yuanbao to keep its external media-buying contracts strictly single-tier and compliant.",
      players: ["Yuanbao (Slight Pos)", "Sub-Brokers (Existential)", "Unlicensed Platforms (Existential)"]
    },
    {
      id: "Draft Theme: Free-Gift Bait", layer: "ten", layerName: "Reported 'Ten Don'ts' Draft (Non-Public)", status: "Press-Reported Consultation Draft (Sept 2026)",
      impact: "mix", impactLabel: "Neutral / Slight Neg",
      rule: "Curbing Free-Gift Insurance Bait ('Free Gift -> Paid Upgrade')",
      summary: "Reported draft theme curbing the use of complimentary starter policies (免费赠险) as bait to capture identity/payment authorization and convert users into paid monthly plans.",
      ybDetail: "Author assessment: Hits AntSure, WeSure, Waterdrop, and gift-heavy lead funnels harder than Yuanbao's paid-feed model; affects Yuanbao only on starter-gift campaigns.",
      players: ["AntSure/WeSure (High)", "Waterdrop (High)", "Yuanbao (Low)"]
    },
    {
      id: "Draft Theme: Offline QR Ambush", layer: "ten", layerName: "Reported 'Ten Don'ts' Draft (Non-Public)", status: "Press-Reported Consultation Draft (Sept 2026)",
      impact: "pos", impactLabel: "Positive (Share Gain)",
      rule: "Curbing Unrelated Offline QR-Scan Traffic Hijacking",
      summary: "Press reports highlight draft bans on embedding insurance pop-ups into shared bikes, parcel lockers, parking payments, power banks, or vending machines.",
      ybDetail: "Author assessment: Clear competitive win for Yuanbao, which relies on digital feed/precision ads rather than offline QR-code ambush traps. Cuts off a major cheap lead source for aggressive scene-based brokers.",
      players: ["Scene Pop-Up Brokers (Existential)", "Yuanbao (Positive)", "Waterdrop (Mixed)"]
    },
    {
      id: "Draft Theme: Pop-Up Hijacking", layer: "ten", layerName: "Reported 'Ten Don'ts' Draft (Non-Public)", status: "Press-Reported Draft (Reinforces Official Art. 14)",
      impact: "pos", impactLabel: "Neutral / Slight Pos",
      rule: "Banning App-Launch, Splash-Screen & Quick-App Pop-Up Hijacking",
      summary: "Reported draft theme reinforcing official Art. 14: bans confusing normal phone/app use with insurance ads, splash-screen hijacking, or system-level 'Quick App' (快应用) ambush pop-ups.",
      ybDetail: "Author assessment: Wipes out the lowest-quality pop-up ad networks. Yuanbao must ensure third-party ad networks strip out any hijacking inventory, while benefitting from cleaner ad auctions.",
      players: ["Pop-Up Networks (Existential)", "Yuanbao (Neutral-Pos)", "Waterdrop (Mixed)"]
    },

    /* === LAYER 3: PRESS-REPORTED INTERNAL NFRA CIRCULAR (8 Reported Improper-Sales Examples — Not Published on nfra.gov.cn) === */
    {
      id: "Reported Case #1", layer: "nov25", layerName: "Reported Internal NFRA Circular", status: "Press-Reported Internal Circular (Nov 26, 2026)",
      impact: "neg", impactLabel: "Negative (Reputation/Audit)",
      rule: "Misleading Elderly Consumers by Exploiting Lower Digital Literacy",
      summary: "Per Shanghai Securities News / NBD (Nov 26, 2026), an internal NFRA circular (《关于保险不当销售有关问题的通报》, not published on nfra.gov.cn) flagged sales flows confusing senior citizens into unintended recurring insurance policies.",
      ybDetail: "Author assessment: Media coverage in 2026 specifically flagged elderly auto-debit cases industry-wide (including an Aug 2026 The Paper story on Yuanbao's older 2025 flow, which Yuanbao refunded and upgraded with mandatory 10-second timers). Expect stricter age-gated confirmation friction.",
      players: ["Yuanbao (Watch)", "Waterdrop (High)", "All Online Brokers (Med-High)"]
    },
    {
      id: "Reported Case #4", layer: "nov25", layerName: "Reported Internal NFRA Circular", status: "Press-Reported Internal Circular (Nov 26, 2026)",
      impact: "neg", impactLabel: "Negative (Med-High)",
      rule: "Low-Price Inducement ('Only a Few RMB/Month' / 'RMB 0.1–1 First Month')",
      summary: "Press-reported internal circular flags low-price promotional teaser hooks as an improper sales practice requiring internal self-inspection and rectification.",
      ybDetail: "Author assessment: Reinforces official Art. 10 in Q4 2026. Chinese financial media in Dec 2026 highlighted Waterdrop's subsidiary Haike Bao over RMB 0.1 -> RMB 89.25 billing; Yuanbao faces the same industry-wide ad-copy constraint.",
      players: ["Waterdrop/Haike Bao (High)", "Yuanbao (Med-High)", "AntSure/ZhongAn (Med-High)"]
    },
    {
      id: "Reported Case #5", layer: "nov25", layerName: "Reported Internal NFRA Circular", status: "Press-Reported Internal Circular (Nov 26, 2026)",
      impact: "high", impactLabel: "High Risk (Checkout Friction)",
      rule: "Embedding Hidden Auto-Deductions & Default Auto-Renewals in Consumer Scenarios",
      summary: "Press accounts highlight enforcement focus on insurance tucked into shopping, ticketing, short videos, livestreams, and lending with default-checked auto-renewal, password-free debit, or hidden cancel keys.",
      ybDetail: "Author assessment: Paired with WeChat Pay's documented two-step pre-debit notification flow, this incrementally raises opt-outs on 'passive' monthly installments across all short-term medical sellers.",
      players: ["AntSure/WeSure (High)", "Waterdrop (High)", "Yuanbao (Med-High)", "Huize (Low)"]
    },
    {
      id: "Reported Case #6", layer: "nov25", layerName: "Reported Internal NFRA Circular", status: "Press-Reported Internal Circular (Nov 26, 2026)",
      impact: "neg", impactLabel: "Negative (Medium)",
      rule: "'Black-Box' Programmatic Advertising Placement",
      summary: "Press-reported internal circular flags opaque third-party ad buying where insurers/brokers lose visibility over ad creatives, landing pages, and traffic sub-sources.",
      ybDetail: "Author assessment: Directly touches programmatic feed buying (~97% of YB's S&M spend). Because Yuanbao controls its own self-operated landing pages and HQ compliance review, it can comply—at the cost of higher audit overhead and slower creative A/B iteration.",
      players: ["Yuanbao (Med)", "Waterdrop (Med-High)", "Small Brokers (High)"]
    },
    {
      id: "Reported Case #8", layer: "nov25", layerName: "Reported Internal NFRA Circular", status: "Press-Reported Internal Circular (Nov 26, 2026)",
      impact: "pos", impactLabel: "Positive (Hits Rival Waterdrop)",
      rule: "Using Serious-Illness Medical Crowdfunding Platforms to Induce Policy Purchases",
      summary: "Press accounts report the internal circular specifically calls out serious-illness crowdfunding platforms popping up 'RMB 0 insurance' prompts to donors and patients.",
      ybDetail: "Author assessment: Zero direct exposure for Yuanbao (YB does not run a crowdfunding platform). Directly hits Waterdrop's Shuidichou (featured on CCTV National Radio in Nov 2026 over a donor mistakenly enrolled in 4 policies).",
      players: ["Waterdrop / Shuidichou (Severe Hit)", "Qingsong (Med-High)", "Yuanbao (Positive / Insulated)"]
    },
    {
      id: "Reported Case #7", layer: "nov25", layerName: "Reported Internal NFRA Circular", status: "Press-Reported Internal Circular (Nov 26, 2026)",
      impact: "pos", impactLabel: "Slight Positive",
      rule: "Out-of-Control Official Internet Accounts & Unsupervised Social Media Matrixes",
      summary: "Press-reported internal circular targets insurers/intermediaries allowing unmonitored sub-accounts or third parties to run misleading campaigns under official-looking names.",
      ybDetail: "Author assessment: Yuanbao operates centralized self-owned channels and does not rely on external KOL/MCN IP networks, putting it ahead of fragmented brokerages.",
      players: ["Yuanbao (Slight Pos)", "MCN-Heavy Brokers (High Risk)"]
    },
    {
      id: "Reported Case #3", layer: "nov25", layerName: "Reported Internal NFRA Circular", status: "Press-Reported Internal Circular (Nov 26, 2026)",
      impact: "mix", impactLabel: "Neutral (Compliance Baseline)",
      rule: "Deliberately Concealing Policy Risks/Exclusions or Exaggerating Coverage",
      summary: "Press-reported internal circular reiterates prominent disclosure of exclusions, waiting periods, and pre-existing condition rules rather than highlighting 'RMB 6 million coverage' alone.",
      ybDetail: "Author assessment: Applies across the entire industry. Yuanbao's shift toward no-health-disclosure products (Complete Guardian) reduces pre-existing-condition dispute risk—though claims loss ratios must be managed closely with carriers.",
      players: ["All Insurers & Brokers (Baseline)"]
    },
    {
      id: "Reported Case #2", layer: "nov25", layerName: "Reported Internal NFRA Circular", status: "Press-Reported Internal Circular (Nov 26, 2026)",
      impact: "mix", impactLabel: "Neutral (Offline Only)",
      rule: "Using Offline 'Customer Appreciation' Seminars to Induce Impulse Buying",
      summary: "Press-reported internal circular flags traditional offline agency/bancassurance seminar hard-selling.",
      ybDetail: "Author assessment: Offline traditional agency issue—zero direct exposure for Yuanbao's 100% digital model.",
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
      summary: "Prohibits misleading claims, 'low-risk/zero-cost' inducements, exaggerating insurance benefits, and one-sided promotion of first-period fee discounts to induce consumption.",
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
      summary: "Requires financial marketing via public accounts, livestreams, and short videos to run on an institution's own or authorized platform account using qualified, authorized institutional employees—blocking unlicensed KOLs and MCNs.",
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
      ybDetail: "Douyin alone purged 45,000+ non-compliant financial posts and 1,000+ accounts in Q3 2026 (announced Sept 16 ahead of the rule)—clearing auction clutter for licensed buyers like Yuanbao.",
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
      rule: "Escalated Penalties: Warnings, Regulatory Talks, Rectification Orders, Administrative Penalties & Criminal Referral",
      summary: "Empowers financial, market, cyberspace, and telecom regulators to issue warnings, hold regulatory talks, order rectification, impose administrative penalties under applicable law, or refer severe cases for criminal prosecution.",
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
      ybDetail: "Crucial timing insight: Q3 2026 ended Sept 30, meaning financial P&L impacts on conversion and CAC would only begin appearing in Q4 2026 and 1H 2027. On the Dec 17 Q3 call, management declined to provide Q4 run-rate color or 2027 guidance, leaving Q4 2026 results (expected around March 2027) as the first real P&L test.",
      players: ["All Players (Q4 2026 Inflection)"]
    }
  ]
};
