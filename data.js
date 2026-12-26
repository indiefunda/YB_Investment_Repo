/* ==========================================================================
   YUANBAO (NASDAQ: YB) — Structured Dataset
   - 52-Card Regulatory Reading Index (1 cross-industry rule in 32 cards / 4 official P&C documents in 3 cards / 9 reported draft themes / 8 reported memo examples)
   - Quarterly Series (FY2023–FY2025 Audited 20-F; Q1–Q3 2026 Unaudited 6-K)
   - Peer Datasets: Waterdrop (NYSE: WDH) & ZhongAn (HKEX: 6060)
   - Plain-English Glossary Dictionary (Hover / Tap Tooltips)
   - 2031 Valuation Constants (Valuation Date: 2026-12-26; Market Price Date: 2026-12-24; Spot FX 6.6809 CNY/USD)
   ========================================================================== */

window.YB_DATA = {
  meta: {
    valuationDate: "2026-12-26",
    marketPriceDate: "2026-12-24",
    priceUsd: 12.16,
    fxUsdCny: 6.6809,
    fxCnyUsd: 1 / 6.6809,
    dilutedAdsM: 47.270,
    basicAdsM: 44.495,
    y0RevUsd: 827.02929246,
    y0EbitUsd: 277.33190139,
    startingExcessCashUsd: 683.06642800,
    strictLiquidationCashUsd: 502.0,
    offshoreCashTcatUsd: 71.55323385,
    salesToCap: 40.0,
    netIntYield: 0.015,
    corpDivWht: 0.10,
    adrFee: 0.05,
    catDiv1: 1.14546,
    catDiv2: 1.15679
  },

  layerSources: {
    sep30: {
      sourceType: "Official Published Rule",
      sourceLabel: "8-Ministry Ann. [2026] No. 9 (cac.gov.cn / gov.cn)",
      sourceUrl: "https://www.cac.gov.cn/2026-04/24/c_1778769008779432.htm"
    },
    pc_official: {
      sourceType: "Official NFRA Document",
      sourceLabel: "NFRA Official Notice (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1279049&itemId=861&generaltype=1"
    },
    draft: {
      sourceType: "Press-Reported Non-Public Draft",
      sourceLabel: "21st Century Business Herald (Sept 21, 2026, via STCN) & Securities Daily (Sept 24, 2026)",
      sourceUrl: "https://www.stcn.com/article/detail/4192922.html"
    },
    nov25: {
      sourceType: "Press-Reported Internal Circular",
      sourceLabel: "21st Century / CCTV (Dec 3, 2026) & National Business Daily (Nov 26, 2026)",
      sourceUrl: "https://finance.cctv.com/2026/12/03/ARTIRF8Ms9PlVRAUzHfzQJWa261203.shtml"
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
     WDH Q2 2026 uses restated Q3 2026-release lines (OC 539.4, S&M 630.4); Q1 2026 reflects implied 9M 2026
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

  /* Verified YB vs. ZhongAn Online P&C (HKEX: 6060) series for Part 04 ZhongAn tab charts.
     Sources: ZhongAn FY2024–FY2025 Annual Reports & H1 2026 Interim Report (HKEXnews PDF, Sept 7, 2026). */
  zaCompare: {
    periods: ["FY2024", "FY2025", "H1 2026"],
    ybRevGrowthPct: [60.6, 33.1, 32.7],
    zaRevGrowthPct: [15.3, 5.5, 12.9],
    ybNetMarginPct: [26.4, 29.9, 29.6],
    zaNetMarginPct: [1.9, 3.3, 8.5],
    zaUnderwritingMarginH126: 4.5,
    rawRmbM: {
      fy2023: { ybRev: 2045.2, ybNi: 205.2, zaRev: 27535.0, zaNi: 4078.0 },
      fy2024: { ybRev: 3284.5, ybNi: 865.8, zaRev: 31744.0, zaNi: 603.5 },
      fy2025: { ybRev: 4373.2, ybNi: 1307.5, zaRev: 33485.0, zaNi: 1102.0 },
      h12026: { ybRev: 2708.0, ybNi: 800.8, zaInsRev: 16989.0, zaTotalInc: 18300.0, zaGwp: 16558.0, zaNi: 1550.0, zaUwProfit: 773.0, zaInvInc: 1596.0 }
    }
  },

  /* 2025 China Internet Insurance Consumer Insight Report (Tsinghua PBCSF × Yuanbao, May 2026).
     Figures transcribed from the published report for the English-language industry charts.
     Survey n=4,054; report is co-authored by Yuanbao. These are survey results/estimates, not
     audited company financials. Sources by canvas id:
     industryPremiumsChart p.43; industryNewChannelChart p.18; industryDiscoveryChart p.9;
     industryAiDecisionChart / industryAiPainChart pp.12,34-35; industrySpendChart p.7;
     industryClaimsChart p.15; industryDriversChart p.41. */
  industryReport: {
    premiumSeries: {
      years: ["2019", "2020", "2021", "2022", "2023", "2024", "2025E"],
      premiumsRmbB: [269.6, 290.9, 377.9, 478.3, 494.9, 558.8, 702.8],
      penetrationPct: [6.3, 6.4, 8.4, 10.2, 9.7, 9.8, 11.5]
    },
    newChannels2025: {
      labels: ["Commercial medical", "Critical illness", "Accident", "Savings / life"],
      intermediary: [62, 58, 55, 49],
      insurerOnline: [49, 46, 47, 46],
      internetInsurer: [47, 36, 35, 39]
    },
    discoveryShift: {
      labels: ["Short-video apps", "Social media", "AI models / apps", "Search engines", "Insurer sites / apps", "Agent promotion"],
      yoyPct: [15, 5, 60, -29, -26, -31],
      usage2025Pct: [39, 42, 16, 20, 37, 31],
      noviceUsage2025Pct: [45, 47, 18, 21, 31, 19]
    },
    aiDecision: {
      labels: ["Entirely chosen by AI", "Core decision basis", "One of several references", "Only to learn — no decision role", "Other"],
      pct: [1, 15, 53, 29, 2]
    },
    aiPain: {
      labels: ["Accuracy hard to verify", "Too generic", "Concerned about bias", "Outdated products", "No problem"],
      pct: [47, 47, 40, 28, 6]
    },
    spending: {
      labels: ["Increased", "Unchanged", "Reduced"],
      pct: [45, 50, 5],
      onlineOnly5000: 52,
      hybrid5000: 70
    },
    claimsSatisfaction: {
      labels: ["≤2020", "2021", "2022", "2023", "2024", "2025"],
      pct: [90, 95, 93, 96, 97, 96]
    },
    purchaseFactors: {
      labels: ["Coverage", "Sum insured", "Deductible", "Claims", "Price"],
      commercialMedical: [56, 55, 52, 49, 45],
      criticalIllness: [56, 56, null, 50, 45],
      accident: [58, 57, null, 51, 48]
    }
  },

  /* Plain-English Jargon Glossary (used by hover/tap tooltips in app.js) */
  glossary: {
    etr: { title: "ETR — Effective Tax Rate", text: "The actual percentage of pre-tax profit recorded as income tax on the income statement (including both current taxes owed now and deferred taxes owed later)." },
    eit: { title: "EIT — Enterprise Income Tax", text: "China's standard corporate income tax on business profits (25% normal rate, or 15% for certified High-Tech firms)." },
    dtl: { title: "DTL — Deferred Tax Liability", text: "A balance-sheet tax IOU expected to be paid later—at Yuanbao, mostly China's 10% withholding tax on profits planned to move overseas." },
    dta: { title: "DTA — Deferred Tax Asset", text: "A balance-sheet tax credit representing future tax reductions the company expects to claim." },
    wht: { title: "WHT — Withholding Tax", text: "A tax deducted when cash dividends cross borders. Mainland China generally charges 10% when a Chinese subsidiary sends profits to a Hong Kong parent." },
    hnte: { title: "HNTE — High-Tech Status & Renewal Odds", text: "China's High & New Technology Enterprise certificate cuts corporate tax from 25% to 15% and renews every 3 years (current certificate runs through 2027). Under official rules (国科发火〔2016〕32号, rev > ¥200M), renewal requires R&D ≥ 3% of revenue, R&D staff ≥ 10% of workforce, and owned Chinese core IP. Yuanbao beats every threshold easily: 7.6% R&D/rev (2.5× floor), 66.9% R&D engineers (6.7× floor, 410/613 staff), 94 software copyrights, and 100% mainland R&D." },
    proforma: { title: "Pro-Forma — Adjusted for Known Events", text: "A figure updated to reflect transactions already completed after the balance-sheet date—here, deducting Yuanbao's Oct–Nov 2026 share buybacks from Sept 30 cash and share count so the starting point reflects today's reality." },
    ar: { title: "AR — Carrier Receivables", text: "Fees and commissions insurance carriers already owe Yuanbao for services delivered and billed, typically collected within 30–60 days." },
    base_irr_split: { title: "Base +59.7%/yr Return Breakdown", text: "Includes cumulative net dividends. Total +59.7%/yr = +51.5%/yr from share-price appreciation ($12.16 → $96.91, 89.4% of total profit) plus +8.2 percentage points/yr from $10.08/ADS of annual cash dividends across Years 1–5 (10.6% of profit, received earlier)." },
    pillar2: { title: "Pillar Two / GloBE / IIR", text: "Global 15% minimum corporate tax for large multinationals (€750M+ revenue), enacted in Hong Kong via the Income Inclusion Rule (IIR). If effective tax drops below 15%, the parent jurisdiction collects the gap." },
    wfoe: { title: "WFOE — Wholly Foreign-Owned Entity", text: "A Mainland China subsidiary 100% legally owned by the offshore holding company. Most of Yuanbao's tech and system-service profit sits inside its WFOE." },
    vie: { title: "VIE — Variable Interest Entity", text: "A contract structure U.S.-listed Chinese firms use to control domestic businesses in sectors that restrict direct foreign ownership (such as insurance brokerage)." },
    ads: { title: "ADS — American Depositary Share", text: "A U.S.-traded share representing foreign stock. For Yuanbao, 1 ADS = 6 Class A ordinary shares. For Waterdrop, 1 ADS = 10 ordinary shares." },
    sbc: { title: "SBC — Stock-Based Compensation", text: "Paying employees in shares or options instead of cash. It is a real economic cost because it dilutes existing shareholders over time." },
    rsu: { title: "RSU — Restricted Stock Unit", text: "A share award granted to employees or executives that converts into actual stock once vesting milestones are met." },
    adtv: { title: "ADTV — Average Daily Trading Volume", text: "The average number of shares traded per market day over a trailing window (4 weeks under SEC Rule 10b-18). Lower ADTV limits how much stock a company can repurchase daily on the open market." },
    gwp: { title: "GWP — Gross Written Premiums", text: "Total insurance premiums written or facilitated before deducting reinsurance or claims—a measure of policy volume, not net brokerage revenue." },
    cac: { title: "CAC — Customer Acquisition Cost", text: "Marketing and advertising spend required to acquire one new paying insurance customer." },
    ocf: { title: "OCF — Operating Cash Flow", text: "Actual cash generated by day-to-day operations after working capital changes—harder to dress up than accounting profit." },
    fcf: { title: "FCF — Free Cash Flow", text: "Operating cash flow minus capital spending on equipment or software. Cash actually available for dividends, buybacks, or reserves." },
    ebit: { title: "EBIT — Operating Profit", text: "Earnings before interest and income taxes—profit from core business operations before cash interest or tax rates." },
    ebitda: { title: "EBITDA", text: "Operating profit plus non-cash depreciation and amortization. Useful for quick comparisons across capital-light businesses." },
    nopat: { title: "NOPAT — After-Tax Operating Profit", text: "Operating profit (EBIT) minus operating income tax. Shows what the core business earns before excess-cash interest." },
    ev: { title: "EV — Enterprise Value", text: "Market cap minus net cash (plus debt). A negative EV means net cash alone is larger than the entire market value of the stock." },
    ttm: { title: "TTM — Trailing Twelve Months", text: "The last four reported quarters added together (here Q4 2025 through Q3 2026)." },
    moic: { title: "MOIC — Total Return Multiple", text: "Total cash returned (ending stock price + cumulative dividends) divided by starting price. For example, 8.80x turns $10,000 into $88,000." },
    irr: { title: "IRR — Annualized Return (Incl. Dividends)", text: "Compound annual return per year, accounting for both the final exit price and the exact timing of every annual cash dividend paid along the way." },
    pfic: { title: "PFIC — Passive Foreign Investment Co.", text: "A U.S. tax label triggered when a foreign company holds over 50% of assets in cash/investments. U.S. taxable investors should ask a tax advisor about elections." },
    os: { title: "O&S — Operations & Support", text: "Direct fulfillment costs (similar to COGS), including ad space Yuanbao buys on behalf of carriers for Carrier Advertising Services." },
    sm: { title: "S&M — Sales & Marketing", text: "Advertising and promotion spent to acquire insurance shoppers for Yuanbao's own platform." },
    bxhy: { title: "Bao Xing He Yi (报行合一)", text: "China's insurance rule meaning 'what you file with the regulator must match what you actually pay'—stopping insurers from paying hidden commissions above filed expense caps." },
    nfra: { title: "NFRA — China's financial regulator", text: "National Financial Regulatory Administration (国家金融监督管理总局). It regulates banks, insurers and insurance intermediaries. The four P&C documents in this report are its notices/rules, and they bind insurers rather than brokers directly." },
    pc: { title: "P&C — Property & Casualty insurance", text: "Non-life insurance (财产保险) covering property, liability and related risks. In China, P&C insurers also write short-term health and accident cover. The NFRA's P&C documents regulate those insurers, not Yuanbao directly." },
    nonauto: { title: "Non-Auto — 非车险", text: "Property & casualty insurance other than motor insurance: health, accident, liability, property and other lines. The 2025 Non-Auto Notice and the 2026 Action Plan cover this broader group." },
    mkt2026: { title: "Online Marketing Measures — 《金融产品网络营销管理办法》", text: "The cross-industry rule for marketing financial products online. Issued by eight ministries as Announcement [2026] No. 9; signed April 21, 2026; effective September 30, 2026. It has 39 articles." },
    rule36: { title: "金发〔2025〕36号 — Non-Auto Notice", text: "《国家金融监督管理总局关于加强非车险业务监管有关事项的通知》. Issued September 30, 2025; effective November 1, 2025. The baseline P&C fee-discipline notice. It bars using advertising, technical-support or risk-prevention fees to disguise commissions." },
    rule68: { title: "金办发〔2026〕68号 — Non-Auto Action Plan", text: "《非车险综合治理行动方案》. Dated August 19, published August 21, 2026. A comprehensive P&C governance plan. It repeats the ban on hiding commissions in advertising, technical-service or risk-prevention fees." },
    rule9: { title: "金规〔2026〕9号 — P&C Product Rules", text: "《财产保险公司保险产品开发管理规定》. Dated September 30, published October 9, effective November 1, 2026. Covers product committees, standard clauses, benchmark loss rates and add-ons. Article 40 defers to separate rules for short-term health and accident insurance." },
    rule88: { title: "金办发〔2026〕88号 — P&C Expense Notice", text: "《国家金融监督管理总局办公厅关于加强财产保险公司费用分摊管理工作的通知》. Issued November 6, published November 13, 2026. Requires insurers to allocate and audit expenses by product and channel inside finance and actuarial IT systems. It supports Bao Xing He Yi enforcement; it does not ban tech or advertising fees." },
    doccode: { title: "How to read a Chinese document number", text: "金 refers to the NFRA. 金发 is an NFRA notice, 金规 an NFRA rule, and 金办发 a General Office notice. The year and serial number follow. Thus 金发〔2025〕36号 is a 2025 notice numbered 36—not Article 36." },
    pressdraft: { title: "Reported consultation draft", text: "A proposed rule described by financial media before a final official text is published. It is not enforceable law and the wording may change. Nine themes from the reported 'Ten Don'ts' internet-insurance draft are tracked as press-only signals." },
    pressmemo: { title: "Reported internal memo", text: "An internal regulator notice described by media but not published on the regulator's website. It signals supervisory priorities, but is not a public rule. Eight reported examples are separated from official P&C documents and the online-marketing rule." },
    tendonts: { title: "Ten Don'ts — reported draft", text: "A reported list of ten prohibitions for online insurance conduct in a September 2026 consultation draft, grouped into nine themes. The draft itself was not publicly released." },
    eightministries: { title: "The eight issuing authorities", text: "PBOC, MIIT, SAMR, NFRA, CSRC, CNIPA (IP), CAC (Internet) and SAFE (FX)—the eight ministries that issued Announcement [2026] No. 9." },
    comb: { title: "Combined Ratio", text: "Used for insurance underwriters (like ZhongAn): claims paid plus operating expenses divided by premiums earned. Below 100% means underwriting makes a profit." }
  },

  presets: {
    bear: {
      label: "Bear (Slower Growth & Margin Trim)",
      cagr: 5.0, ebit: 24.0, tax: 12.8, cashCredit: 60, exitMult: 6.5, payout: 25, buyback: 5.0, catProb: 10,
      gs: [0.07, 0.06, 0.05, 0.04, 0.03],
      ebits: [0.285, 0.27, 0.255, 0.245, 0.24],
      taxes: [0.100, 0.099, 0.128, 0.128, 0.128],
      gTerm: 0.025,
      note: "Bear Case (23% weight): Revenue slows to 5.0% CAGR under P&C expense-allocation rules and rising health loss ratios, EBIT trims ~11 pts from Q3 2026's 34.9% to 24.0%, dynamic operating EIT steps from 10.0%/9.9% (2027–28, 12.5% SE half-rate − R&D) to 12.8% (2029–31, rounded to ~15% Pillar Two floor with +2.2% PRC WHT); $5M/yr buybacks; 6.5x EV/NOPAT."
    },
    base: {
      label: "Base (Steady Compounder)",
      cagr: 11.8, ebit: 30.0, tax: 12.6, cashCredit: 60, exitMult: 9.0, payout: 30, buyback: 12.0, catProb: 10,
      gs: [0.16, 0.13, 0.11, 0.10, 0.09],
      ebits: [0.315, 0.31, 0.305, 0.30, 0.30],
      taxes: [0.102, 0.103, 0.124, 0.125, 0.126],
      gTerm: 0.035,
      note: "Base Case (47% weight): Decaying 11.8% CAGR; 30.0% EBIT margin (~350–490 bps below 9M/Q3 2026 actuals, backed by management's margin-first pledge); dynamic operating EIT steps from 10.2%/10.3% (2027–28, 12.5% SE half-rate − R&D) to 12.4%–12.6% (2029–31, 15% HNTE − R&D; +2.6% PRC WHT deducted separately clears 15% Pillar Two floor under GloBE Art. 4.3.2(e)); $12M/yr buybacks (vs. $10.6M executed in June–Nov 2026); 9.0x EV/NOPAT."
    },
    bull: {
      label: "Bull (Shakeout Winner)",
      cagr: 16.9, ebit: 33.0, tax: 13.0, cashCredit: 60, exitMult: 12.0, payout: 35, buyback: 12.0, catProb: 10,
      gs: [0.22, 0.20, 0.17, 0.14, 0.12],
      ebits: [0.33, 0.33, 0.33, 0.33, 0.33],
      taxes: [0.104, 0.105, 0.127, 0.129, 0.130],
      gTerm: 0.045,
      note: "Bull Case (20% weight): Captures share as unlicensed rivals exit while scaling Advertising Services & family plans, 33.0% EBIT margin (below Q3 2026's 34.9%), dynamic operating EIT steps from 10.4%/10.5% (2027–28, 12.5% SE half-rate − R&D) to 12.7%–13.0% (2029–31, 15% HNTE − R&D; +3.0% WHT = 16.0% GloBE ETR); $12M/yr buybacks; 12.0x EV/NOPAT."
    }
  },
  /* 52 reading cards: 32 sep30 (39 Arts.) + 3 pc_official + 9 draft + 8 nov25.
     These are not 52 rules: one cross-industry rule, four official NFRA P&C documents and two press reports. */
  regulations: [
    /* === OFFICIAL NFRA P&C DOCUMENTS (3 cards covering 4 documents: 88, 9, and 36/68) === */
    {
      id: "Official P&C: Expense Allocation Notice (金办发〔2026〕88号)", layer: "pc_official", layerName: "Official P&C Rule", status: "Issued Nov 6 / Pub. Nov 13, 2026",
      sourceType: "Official NFRA Document",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1279049&itemId=861&generaltype=1",
      sourceLabel: "NFRA 金办发〔2026〕88号 (nfra.gov.cn)",
      impact: "high", impactLabel: "Key 2027 Watch",
      rule: "P&C Insurers Must Track Costs by Product and Channel",
      summary: "Requires property-and-casualty (P&C) insurers to record and audit expenses by the exact product and sales channel that generated them inside their core finance and actuarial IT systems (supported by actuarial-association guidelines), stopping cost-shifting between products or channels.",
      ybDetail: "Applies to P&C insurers, not directly to brokers like Yuanbao. It does not ban tech or ad fees. The risk is indirect: if an insurer must count Yuanbao's fees inside a policy's filed expense budget, it has less room to pay extra. Since it came out after Q3 2026 ended, none of its effect is in Q3 2026 numbers yet. Watch System Services ($118.0M in Q3 2026, -10.6% QoQ) vs. Advertising Services ($32.8M).",
      players: ["Yuanbao (Key 2027 Watch)", "Waterdrop (High — Tech Fees)", "P&C Insurers (Direct)", "Huize (Low — Long-Term Life)"]
    },
    {
      id: "Official P&C: Product Dev Rules (金规〔2026〕9号)", layer: "pc_official", layerName: "Official P&C Rule", status: "Dated Sept 30, 2026 / Pub. Oct 9, 2026 / Eff. Nov 1, 2026",
      sourceType: "Official NFRA Document",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1274236&itemId=861&generaltype=1",
      sourceLabel: "NFRA 金规〔2026〕9号 (nfra.gov.cn)",
      impact: "neg", impactLabel: "Moderate Headwind",
      rule: "Stricter Rules for How P&C Insurers Design Products",
      summary: "Insurers must form an executive Product Committee, use standard industry clauses where available (or explain why not in actuarial filings), limit messy add-ons, and stick strictly to filed terms—no side deals. Important scope note: Article 40 says short-term health and accident insurance follow their own separate rules where specified.",
      ybDetail: "Does not directly force higher health-insurance loss ratios (it only asks insurers to explain gaps vs. benchmark loss rates). Still, it shows regulators want simpler, cleaner products and no hidden side agreements—which favors scaled, data-rich partners over small rivals tweaking teaser terms.",
      players: ["Yuanbao (Moderate)", "Waterdrop (Moderate)", "Small P&C Insurers (High)", "Huize (Low)"]
    },
    {
      id: "Official P&C Fee Rule: Tech & Ad Fees", layer: "pc_official", layerName: "Official P&C Fee Rule", status: "Active (Oct 10, 2025 & Aug 21, 2026 NFRA Rules)",
      sourceType: "Official NFRA Document",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/ItemDetail.html?docId=1268910&itemId=928",
      sourceLabel: "NFRA 金办发〔2026〕68号 (nfra.gov.cn)",
      impact: "high", impactLabel: "#1 Watch Item",
      rule: "Ban on Hiding Extra Commissions Inside 'Ad' or 'Tech' Fees",
      summary: "Two official P&C rules—Oct 2025 (金发〔2025〕36号) and Aug 2026 (金办发〔2026〕68号)—say insurers must not disguise extra sales commissions as advertising fees, technical-service fees, or risk-prevention fees ('严禁通过宣传费、技术服务费、防预费等变相支付手续费'). Both follow China's 'filed-equals-actual' fee principle (报行合一).",
      ybDetail: "Yuanbao's #1 company-specific 2027 watch item. Legitimate tech and ad services are NOT banned—only fake disguised commissions. Still, carrier-paid marketing/tech fees were 57.4% of FY2025 revenue. In Q3 2026, System Services flattened (+0.6% YoY / -10.6% QoQ) while Advertising jumped 4.15x QoQ to $32.8M—yet combined (O&S + S&M) fell to 52.0% and EBIT hit 34.9%.",
      players: ["Yuanbao (#1 Watch)", "Waterdrop (High — 37% of Rev)", "AntSure/WeSure (Low)", "Huize (Low)"]
    },
    {
      id: "Draft Theme: Auto-Debits", layer: "draft", layerName: "Non-Public Draft (Press Report)", status: "Consultation Draft (Sept 2026)",
      impact: "high", impactLabel: "Industry Friction",
      rule: "No Silent Auto-Pay or Automatic Renewals",
      summary: "Reported draft bans taking money automatically without clear, separate user approval. General wallet auto-pay (like WeChat Pay) cannot double as insurance debit consent, and policies cannot silently renew on their own.",
      ybDetail: "Adds checkout and renewal friction for every monthly-pay short-term medical seller. Everyone in this market faces the same hurdle; long-term life brokers like Huize are mostly untouched.",
      players: ["Yuanbao (Moderate)", "Waterdrop (High)", "AntSure/WeSure (Mod-High)", "Huize (Low)"]
    },
    {
      id: "Draft Theme: Checkout Pricing", layer: "draft", layerName: "Non-Public Draft (Press Report)", status: "Consultation Draft (Reinforces Art. 10)",
      sourceType: "Press-Reported Non-Public Draft",
      sourceUrl: "https://www.stcn.com/article/detail/4192922.html",
      sourceLabel: "21st Century / STCN (Sept 21, 2026)",
      impact: "neg", impactLabel: "Moderate Headwind",
      rule: "Must Show Real Full Price Before Payment",
      summary: "Bars baiting users with tiny first-month teasers ('¥0.6 or ¥1 first month') while hiding the much higher regular monthly price at the bottom of the screen.",
      ybDetail: "Lowers impulse sign-ups across China's short-term medical market, though buyers who see full prices tend to stay longer. When The Paper tested Yuanbao's app in Aug 2026, it showed normal pricing plus mandatory 10-second timers on each of 5 docs and 14 clauses (~3 min total).",
      players: ["Yuanbao (Moderate)", "Waterdrop (High — Haikebao)", "AntSure/WeSure (Moderate)", "Huize (Low)"]
    },
    {
      id: "Draft Theme: Easy Cancellation", layer: "draft", layerName: "Non-Public Draft (Press Report)", status: "Consultation Draft (Sept 2026)",
      sourceType: "Press-Reported Non-Public Draft",
      sourceUrl: "https://jrj.wuhan.gov.cn/ztzl_57/xyrd/bxy/202609/t20260924_2853527.shtml",
      sourceLabel: "Securities Daily (Sept 24, 2026)",
      impact: "neg", impactLabel: "Manageable Headwind",
      rule: "No Hiding Cancel Buttons or Auto-Pay Rules",
      summary: "Reported draft stops platforms from burying the cancel/surrender button deep inside menus or hiding auto-debit rules in tiny fine print.",
      ybDetail: "Easier cancellation means slightly more early drop-offs across all short-term medical apps, plus better consumer trust. Yuanbao's ~30% net margin absorbs that far better than peers around ~10%.",
      players: ["Yuanbao (Manageable)", "Waterdrop (Higher Impact)", "AntSure/WeSure (Manageable)", "Huize (Low)"]
    },
    {
      id: "Draft Theme: Hollowed-Out Products", layer: "draft", layerName: "Non-Public Draft (Press Report)", status: "Consultation Draft (Sept 2026)",
      sourceType: "Press-Reported Non-Public Draft",
      sourceUrl: "https://jrj.wuhan.gov.cn/ztzl_57/xyrd/bxy/202609/t20260924_2853527.shtml",
      sourceLabel: "Securities Daily (Sept 24, 2026)",
      impact: "mix", impactLabel: "Neutral / Slight Neg",
      rule: "No High-Deductible, Low-Payout 'Gimmick' Policies",
      summary: "Reported verbatim draft line: insurers cannot design policies with deductibles so high and payout ratios so low that buyers rarely collect real claims ('不得开发免赔额过高、赔付比例过低的保险产品').",
      ybDetail: "Pushes the market toward higher real payouts—consistent with management's Q3 2026 call comment that health loss ratios should rise over time. Favors platforms selling genuine protection like zero-deductible plans.",
      players: ["All Short-Term Medical Sellers (Mod)", "Low-Value Gimmick Policies (High)"]
    },
    {
      id: "Draft Theme: Filed Clauses", layer: "draft", layerName: "Non-Public Draft (Press Report)", status: "Consultation Draft (Sept 2026)",
      sourceType: "Press-Reported Non-Public Draft",
      sourceUrl: "https://jrj.wuhan.gov.cn/ztzl_57/xyrd/bxy/202609/t20260924_2853527.shtml",
      sourceLabel: "Securities Daily (Sept 24, 2026)",
      impact: "mix", impactLabel: "Neutral / Slight Neg",
      rule: "Must Stick Strictly to Approved Terms and Prices",
      summary: "Reiterates that insurers cannot alter policy wording or pricing unless those exact terms and rates were formally approved or filed with regulators.",
      ybDetail: "Yuanbao co-designs customized products (like its no-health-disclosure family plan) through carrier filings. Slightly slows quick product tweaks, while shutting down shady off-label tweaks.",
      players: ["Yuanbao (Low-Med)", "Waterdrop (Low-Med)", "Small Insurers (High)"]
    },
    {
      id: "Draft Theme: Channel Boundaries", layer: "draft", layerName: "Non-Public Draft (Press Report)", status: "Consultation Draft (Reinforces Arts. 5 & 20)",
      sourceType: "Press-Reported Non-Public Draft",
      sourceUrl: "https://jrj.wuhan.gov.cn/ztzl_57/xyrd/bxy/202609/t20260924_2853527.shtml",
      sourceLabel: "Securities Daily (Sept 24, 2026)",
      impact: "pos", impactLabel: "Slight Positive",
      rule: "No Unlicensed Sellers or Multi-Layer Subcontracting",
      summary: "Bars handing insurance sales to unlicensed websites, individuals, or chains of middlemen reselling traffic layer by layer.",
      ybDetail: "Clears out grey-market sub-brokers bidding on the same ads. Requires Yuanbao to keep its own media-buying contracts direct and single-tier.",
      players: ["Yuanbao (Slight Pos)", "Sub-Brokers (Existential)", "Unlicensed Sites (Existential)"]
    },
    {
      id: "Draft Theme: Free-Gift Bait", layer: "draft", layerName: "Non-Public Draft (Press Report)", status: "Consultation Draft (Sept 2026)",
      sourceType: "Press-Reported Non-Public Draft",
      sourceUrl: "https://www.stcn.com/article/detail/4192922.html",
      sourceLabel: "21st Century / STCN (Sept 21, 2026)",
      impact: "mix", impactLabel: "Neutral / Slight Neg",
      rule: "Stop Using 'Free' Insurance to Trap Paid Plans",
      summary: "Bans giving away short-term 'free insurance' (免费赠险) to grab payment permission and then auto-converting users into paid monthly policies without a fresh, clear pop-up confirmation.",
      ybDetail: "Hits free-gift-heavy funnels hardest (including embedded wallet campaigns and some rivals). Affects Yuanbao only on starter-gift promos.",
      players: ["AntSure/WeSure (High)", "Waterdrop (High)", "Yuanbao (Low)"]
    },
    {
      id: "Draft Theme: Offline QR Ambush", layer: "draft", layerName: "Non-Public Draft (Press Report)", status: "Consultation Draft (Sept 2026)",
      sourceType: "Press-Reported Non-Public Draft",
      sourceUrl: "https://www.stcn.com/article/detail/4192922.html",
      sourceLabel: "21st Century / STCN (Sept 21, 2026)",
      impact: "pos", impactLabel: "Positive (Share Gain)",
      rule: "No Insurance Traps Inside Everyday QR Scans",
      summary: "Reported draft bans popping up insurance offers when people scan QR codes for shared bikes, parking fees, parcel lockers, or vending machines—unrelated moments with no real insurance intent. (EV charging piles were also cited in Nov 29, 2026 China News coverage.)",
      ybDetail: "Clear relative win for Yuanbao, which buys online feed ads rather than relying on offline QR-code traps. Cuts off a cheap lead source used by aggressive rivals.",
      players: ["QR Pop-Up Brokers (Existential)", "Yuanbao (Positive)", "Waterdrop (Mixed)"]
    },
    {
      id: "Draft Theme: Pop-Up Hijacking", layer: "draft", layerName: "Non-Public Draft (Press Report)", status: "Consultation Draft (Reinforces Art. 14)",
      sourceType: "Press-Reported Non-Public Draft",
      sourceUrl: "https://www.stcn.com/article/detail/4192922.html",
      sourceLabel: "21st Century / STCN (Sept 21, 2026)",
      impact: "pos", impactLabel: "Neutral / Slight Pos",
      rule: "Ban App-Launch & 'Quick App' Pop-Up Hijacking",
      summary: "Targets splash-screen ads that hijack normal app use, disguise ad labels, or trigger phone-level 'Quick App' (快应用) pop-ups that force users onto checkout pages.",
      ybDetail: "Wipes out the lowest-quality pop-up ad networks. Yuanbao just needs to ensure its third-party ad partners exclude hijacked inventory.",
      players: ["Pop-Up Networks (Existential)", "Yuanbao (Neutral-Pos)", "Waterdrop (Mixed)"]
    },

    /* === REPORTED INTERNAL NFRA MEMO (8 examples; not public on nfra.gov.cn) === */
    {
      id: "Reported Case #1", layer: "nov25", layerName: "Reported Internal Circular", status: "Internal NFRA Circular (Nov 2026 Press)",
      impact: "neg", impactLabel: "Negative (Reputation)",
      rule: "Misleading Older Adults (e.g. Calling Insurance a Bank Deposit)",
      summary: "An internal NFRA memo reported by Chinese media flagged agents confusing seniors—for instance, pitching life insurance to a 67-year-old as 'high-interest, withdraw anytime' like a bank deposit while hiding surrender losses.",
      ybDetail: "Mainly an offline/life-insurance deposit-comparison problem, though regulators watch any app flow that confuses older users. Expect stricter confirmation steps for seniors across the industry.",
      players: ["Offline Agents (High)", "All Online Brokers (Watch)"]
    },
    {
      id: "Reported Case #2", layer: "nov25", layerName: "Reported Internal Circular", status: "Internal NFRA Circular (Nov 2026 Press)",
      impact: "mix", impactLabel: "Neutral (Offline Only)",
      rule: "Hard-Selling at 'Thank-You' Events & Free-Gift Lectures",
      summary: "Flags offline sales events disguised as client-appreciation dinners, health/charity lectures, or tours offering free rice and cooking oil to pressure attendees into signing on the spot.",
      ybDetail: "Strictly an offline agency tactic. Zero direct impact on Yuanbao's 100% digital business.",
      players: ["Offline Agencies (Med)", "Yuanbao (None)"]
    },
    {
      id: "Reported Case #3", layer: "nov25", layerName: "Reported Internal Circular", status: "Internal NFRA Circular (Nov 2026 Press)",
      impact: "mix", impactLabel: "Neutral (Baseline)",
      rule: "Hiding Exclusions or Overstating Big Headline Payouts",
      summary: "Flags ads that hype a giant headline payout while hiding strict limits—citing a '¥1 million accident policy' where ¥1M only applied to plane crashes and regular accidents paid just ¥100k.",
      ybDetail: "Industry-wide rule: show waiting periods, limits, and exclusions clearly. Yuanbao's no-health-disclosure family plan reduces pre-existing-condition disputes, though claims costs must be watched with carriers.",
      players: ["All Insurers & Brokers (Baseline)"]
    },
    {
      id: "Reported Case #4", layer: "nov25", layerName: "Reported Internal Circular", status: "Internal NFRA Circular (Nov 2026 Press)",
      sourceType: "Press-Reported Internal Circular",
      sourceUrl: "https://finance.cctv.com/2026/12/03/ARTIRF8Ms9PlVRAUzHfzQJWa261203.shtml",
      sourceLabel: "CCTV / 21st Century (Dec 3, 2026)",
      impact: "neg", impactLabel: "Negative (Med-High)",
      rule: "Teaser Low-Price Ads That Jump to Much Higher Monthly Bills",
      summary: "Flags 'a few RMB/month' or 'free' hooks—citing an ad for '¥1.6/month for ¥3M coverage' that jumped users to an upgrade costing ¥100+/month more.",
      ybDetail: "Hits the whole short-term medical sector. Two 2026 press stories show why: Aug 2026 The Paper covered a Yuanbao user's Sept 2025 ¥0.6→¥99.1/mo complaint (refunded; 2026 flow upgraded to normal pricing + 10-second timers), and Dec 2026 media flagged Waterdrop subsidiary Haikebao (海客保) for ¥0.1→¥89.25/mo.",
      players: ["Waterdrop / Haikebao (High)", "Yuanbao (Med-High)", "AntSure/ZhongAn (Med-High)"]
    },
    {
      id: "Reported Case #5", layer: "nov25", layerName: "Reported Internal Circular", status: "Internal NFRA Circular (Nov 2026 Press)",
      sourceType: "Press-Reported Internal Circular",
      sourceUrl: "https://finance.eastmoney.com/a/202611263940963414.html",
      sourceLabel: "National Business Daily (Nov 26, 2026)",
      impact: "high", impactLabel: "High Friction",
      rule: "Pre-Checked Auto-Pay Hidden Inside Everyday Apps",
      summary: "The memo's biggest online focus: sneaking default-checked auto-renewals into shopping, tickets, phone top-ups, short videos, livestreams, and loans—like a ¥0.6 bike-share insurance pop-up users mistook for a ride fee.",
      ybDetail: "Combined with WeChat Pay's pre-debit alerts, this raises early drop-offs on passive monthly policies across all short-term medical platforms.",
      players: ["AntSure/WeSure (High)", "Waterdrop (High)", "Yuanbao (Med-High)", "Huize (Low)"]
    },
    {
      id: "Reported Case #6", layer: "nov25", layerName: "Reported Internal Circular", status: "Internal NFRA Circular (Nov 2026 Press)",
      sourceType: "Press-Reported Internal Circular",
      sourceUrl: "https://finance.eastmoney.com/a/202611263940963414.html",
      sourceLabel: "National Business Daily (Nov 26, 2026)",
      impact: "neg", impactLabel: "Negative (Medium)",
      rule: "'Black-Box' Ad Buying Where Insurers Can't See Where Ads Run",
      summary: "Flags hands-off programmatic ad buying where companies don't control which pop-up slot shows their ad—citing an algorithm that dropped an insurance signup page onto a parking-fee payment screen.",
      ybDetail: "Relevant because feed/programmatic ads drive ~97% of Yuanbao's S&M spend. Yuanbao runs its own landing pages and compliance checks, so it can comply—just with extra audit overhead and slower ad testing.",
      players: ["Yuanbao (Med)", "Waterdrop (Med-High)", "Small Brokers (High)"]
    },
    {
      id: "Reported Case #7", layer: "nov25", layerName: "Reported Internal Circular", status: "Internal NFRA Circular (Nov 2026 Press)",
      impact: "pos", impactLabel: "Slight Positive",
      rule: "Uncontrolled Official Accounts & Fake Bank-Promo Posts",
      summary: "Flags chaotic branch/staff social accounts—citing an intermediary employee who posted a fabricated 'Four Major Banks offer 5.01% interest on ¥500k' graphic to lure readers into buying offshore insurance.",
      ybDetail: "Yuanbao runs centralized company channels rather than sprawling outside influencer networks, lowering this risk compared with fragmented brokers.",
      players: ["Yuanbao (Slight Pos)", "MCN-Heavy Brokers (High)"]
    },
    {
      id: "Reported Case #8", layer: "nov25", layerName: "Reported Internal Circular", status: "Internal NFRA Circular (Nov 2026 Press)",
      sourceType: "Press-Reported Internal Circular",
      sourceUrl: "https://www.chinanews.com.cn/sh/2026/11-29/10739518.shtml",
      sourceLabel: "China News / CNR (Nov 29, 2026)",
      impact: "pos", impactLabel: "Positive (Hits Waterdrop)",
      rule: "Pushing Policies to Donors on Medical Crowdfunding Sites",
      summary: "Flags serious-illness crowdfunding apps showing 'free insurance' or 'my ¥330k protection fund' pop-ups that trick donors/patients into recurring paid policies—even for already-sick relatives who can't claim.",
      ybDetail: "Zero exposure for Yuanbao (no crowdfunding business). Hits rival Waterdrop's Shuidichou directly: China National Radio (Nov 29, 2026) reported donors Ms. Song (enrolled in 4 policies) and Ms. Zhang (¥10 donation → ¥180+ debit) plus Mr. Fang's EV-charger pop-up (3 policies).",
      players: ["Waterdrop / Shuidichou (Severe)", "Qingsong (Med-High)", "Yuanbao (Insulated)"]
    },

    /* === 8-MINISTRY ONLINE MARKETING MEASURES: one law with 39 articles in 32 cards === */
    {
      id: "Art. 1", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral (Framework)",
      rule: "Purpose & Legal Basis (8 Ministries)",
      summary: "Sets out the legal foundation for China's 8 regulators—PBOC, MIIT, SAMR, NFRA, CSRC, CNIPA (IP), CAC (Internet), and SAFE (FX)—to jointly police online financial marketing.",
      ybDetail: "Baseline framework across banking, investing, lending, and insurance.",
      players: ["All Financial Sector (Neutral)"]
    },
    {
      id: "Art. 2", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (Med-High)",
      rule: "Only Licensed Firms & Hired Platforms May Market",
      summary: "Outside organizations and individuals are flatly banned from marketing financial products online, directly or indirectly.",
      ybDetail: "Structural win for Yuanbao, which owns licensed mainland brokerage and agency subsidiaries. Removes unlicensed lead-gen middlemen bidding for the same ad space.",
      players: ["Yuanbao (Positive)", "Huize (Positive)", "Unlicensed Lead-Gen (Existential)"]
    },
    {
      id: "Art. 3", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral",
      rule: "Key Definitions",
      summary: "Defines licensed financial institutions, financial products (including insurance), self-operated platforms, and third-party internet platforms.",
      ybDetail: "Separates licensed intermediaries like Yuanbao from ad/traffic platforms like Douyin, WeChat, and Baidu.",
      players: ["All Platforms (Neutral)"]
    },
    {
      id: "Art. 4", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral",
      rule: "Fair & Honest Conduct Standard",
      summary: "All online financial marketing must be lawful, honest, fair, and protect consumers.",
      ybDetail: "Matches Yuanbao's existing internal compliance checks.",
      players: ["All Financial Sector (Neutral)"]
    },
    {
      id: "Art. 5", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Mixed (Medium)",
      rule: "License Scope, No Subcontracting & Mandatory Jump-Page Timer",
      summary: "Three rules in one: (1) market only what your license covers and respect regional limits; (2) ad platforms cannot subcontract the work to someone else; (3) traffic links must jump straight to the institution's own platform, with a clear warning and forced reading timer before checkout.",
      ybDetail: "Hurts multi-layer traffic resellers, while adding a forced-pause step before users buy on Yuanbao's checkout page. (Note: this is where the jump-page + reading-timer rule actually lives—not Art. 24.)",
      players: ["Yuanbao (Mixed)", "Layered Ad Resellers (Existential)"]
    },
    {
      id: "Art. 6", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral / Constraint",
      rule: "No Marketing Illegal or Unlicensed Foreign Products",
      summary: "Bans promoting unlicensed financial products online—including offshore firms selling into mainland China without a permit—and bans mass-market online ads for private funds or OTC derivatives.",
      ybDetail: "Protects licensed domestic brokers, while preventing Yuanbao's Hong Kong brokerage from advertising unlicensed HK policies online to mainland residents.",
      players: ["Yuanbao HK (Constraint)", "Offshore Grey Brokers (High)"]
    },
    {
      id: "Art. 7", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral (Compliance)",
      rule: "HQ Must Approve & Archive Every Ad",
      summary: "Company headquarters must pre-approve all online ads and archive the approvals. Neither third-party platforms nor staff on WeChat, livestreams, or short videos may edit the approved content.",
      ybDetail: "Adds routine recordkeeping work for fast AI-driven A/B ad testing across all licensed brokers.",
      players: ["Yuanbao (Low)", "Waterdrop (Low)", "Huize (Low)"]
    },
    {
      id: "Art. 8", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative",
      rule: "Ads Must Match the Contract on Core Facts",
      summary: "Key details in ads—product name, provider/seller name, product type, interest/fee rates, and risk warnings—must match the actual contract and be clearly displayed, with nothing key hidden or cropped.",
      ybDetail: "Slightly longer required disclosures in feed ads may trim click-through rates modestly across the sector.",
      players: ["All Online Brokers (Low-Med)"]
    },
    {
      id: "Art. 9", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral",
      rule: "Public Lists of Products, Partners & Phone Numbers",
      summary: "Institutions must publicly list their online products, ad-platform partners, and official marketing phone/SMS numbers so users can verify them. Platforms must show who the licensed seller is, plus its website and hotline.",
      ybDetail: "Routine disclosure upkeep; Yuanbao already posts carrier lists and licenses online.",
      players: ["All Licensed Brokers (Low)"]
    },
    {
      id: "Art. 10", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Negative (Med-High — Key Art.)",
      rule: "No 'Low-Risk/No-Cost' Hype or One-Sided First-Month Discounts",
      summary: "Bans false claims, exaggerated insurance payouts or comparisons to bank deposits (clause 4), using words like 'low-risk' or 'no-cost' (clause 7), and hyping a cheap first installment without clearly showing later payments (clause 6).",
      ybDetail: "The #1 headwind in the Sept 30, 2026 rule. Short-term medical insurance across China leaned heavily on cheap first-month ads; dropping them lowers top-of-funnel sign-ups starting Q4 2026.",
      players: ["Yuanbao (Med-High)", "Waterdrop (High)", "AntSure/WeSure (Med-High)", "Huize (Low)"]
    },
    {
      id: "Art. 11", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Slight Positive",
      rule: "Separate Zones for Different Financial Products",
      summary: "Apps selling multiple categories (payments, loans, wealth, insurance) must put each product type in its own clearly separate display zone.",
      ybDetail: "Little change for insurance-only brokers like Yuanbao or Huize; adds friction inside super-apps like Alipay (AntSure) and WeChat (WeSure).",
      players: ["AntSure/WeSure (Neg)", "Yuanbao (Slight Pos)", "Huize (Neutral)"]
    },
    {
      id: "Art. 12", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral (Super-Apps)",
      rule: "Payment Apps Can't Put Loans or Wealth Funds Inside Payment Options",
      summary: "Bars payment processors (like Alipay or WeChat Pay) from listing loans or wealth-management products as payment options or promoting them there. (Debate focused on separating money-market funds like Yu'e Bao/Lingqiantong—not insurance.)",
      ybDetail: "Targets payment/credit checkouts inside super-apps rather than pure-play insurance brokers.",
      players: ["Ant/Tencent/Meituan Pay (Neg)", "Yuanbao (Neutral)"]
    },
    {
      id: "Art. 13", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative (Low-Med)",
      rule: "Algorithm Limits + Mandatory Opt-Out for Ads, Texts & Calls",
      summary: "Algorithms cannot push excessive spending and must offer a non-personalized toggle. Also, any marketing SMS or telemarketing call must include an opt-out—once a user opts out, you cannot hit them the same way again.",
      ybDetail: "Yuanbao's 5,100+ AI models power targeting. Opt-outs aren't brand new in China, but joint regulator enforcement raises scrutiny on targeting and follow-up calls/texts.",
      players: ["Yuanbao (Low-Med)", "Waterdrop (Low-Med)", "Ad Platforms (Med)"]
    },
    {
      id: "Art. 14", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative (Low)",
      rule: "No Disruptive Pop-Ups; Clear One-Click Close Button",
      summary: "Ads cannot disrupt normal phone or web use. Pop-ups must show a clear, easy-to-tap one-click close button.",
      ybDetail: "Hits aggressive pop-up networks much harder than mainstream feed ads.",
      players: ["Pop-Up Networks (High)", "Yuanbao (Low)"]
    },
    {
      id: "Art. 15", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Neutral / Slight Neg",
      rule: "No Sneaky Bundling or Pre-Checked Boxes",
      summary: "Bundled financial products must be clearly flagged. Illegal tie-ins and pre-checked 'agree' boxes are banned.",
      ybDetail: "Hits travel/loan checkouts sneaking in insurance, and limits default-checked add-on bundles across brokers.",
      players: ["Travel/Lending Checkouts (High)", "AntSure/WeSure (Med)", "Yuanbao (Low-Med)"]
    },
    {
      id: "Art. 16", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (High — Major Tailwind)",
      rule: "Only Licensed Staff May Sell via Social, Livestreams & Short Video",
      summary: "Social/video marketing must run on official accounts using qualified, authorized employees. Firms must archive video/audio/text for audits, and platforms must display credentials on account pages and shut down violators.",
      ybDetail: "Big relative win for Yuanbao, which does not rely on outside influencers (KOLs/MCNs). Clearing unlicensed creators removes noisy rivals from short-video feeds.",
      players: ["KOLs & MCNs (Existential)", "Yuanbao (High Pos)", "Licensed Brokers (Pos)"]
    },
    {
      id: "Art. 17", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Slight Positive",
      rule: "Strict Ad-Law Rules on Expert & Celebrity Endorsements",
      summary: "Using academic groups, industry associations, professionals, or public figures/celebrities to endorse financial products must follow China's Advertising Law endorsement rules.",
      ybDetail: "Curbs flashy third-party endorsement campaigns by rivals.",
      players: ["Celebrity Campaigns (Neg)", "Yuanbao (Slight Pos)"]
    },
    {
      id: "Art. 18", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (Medium)",
      rule: "No Fake 'Insurance' or 'Finance' Words in Unlicensed App Names",
      summary: "Unlicensed firms cannot use regulated words like 'insurance', 'finance', 'bank', 'fund', or 'loan' in websites, apps, or social-account names (note: 'broker' is not on the statutory list).",
      ybDetail: "Clears out copycat mini-programs and fake 'official insurance' accounts competing for user trust.",
      players: ["Copycat Accounts (Existential)", "Yuanbao (Positive)"]
    },
    {
      id: "Art. 19", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral",
      rule: "Same Word Ban for Trademarks",
      summary: "Unlicensed firms cannot use those regulated financial words in trademarks unless the trademark clearly means something else and won't mislead users.",
      ybDetail: "Minor brand-protection positive for licensed firms.",
      players: ["Licensed Firms (Slight Pos)"]
    },
    {
      id: "Art. 20", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (Med-High)",
      rule: "Hard Firewall: Ad Platforms Can't Sell, Advise, or Overcharge",
      summary: "Third-party platforms may NOT handle contract signing, money transfers, suitability tests, loan-limit checks, or interactive sales advice. Also states platform marketing fees must be 'reasonably priced and match service quality' (合理定价、质价相符).",
      ybDetail: "Fits Yuanbao's setup cleanly (platforms send traffic; sales happen inside Yuanbao's licensed entities). Also gives regulators a legal hook against inflated ad-platform fees.",
      players: ["Yuanbao (Positive)", "Shadow Tech Brokers (Existential)", "Ad Platforms (Fee Rule)"]
    },
    {
      id: "Art. 21", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (Medium)",
      rule: "Vet Ad Partners First + Ban Fake 'Course/Education' Funnels",
      summary: "Firms must vet platforms before hiring them. Explicitly bans paying platforms to disguise marketing as 'investor education' or 'training courses'.",
      ybDetail: "Kills a common rival MCN tactic (low-cost classes funneling users into insurance). Yuanbao spun off its knowledge-sharing unit before its 2025 IPO, so it's clean.",
      players: ["Course-Funnel MCNs (Existential)", "Yuanbao (Positive)"]
    },
    {
      id: "Art. 22", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral",
      rule: "Written Contracts Required With Every Platform",
      summary: "Deals with ad platforms must be in writing and clearly spell out scope, consumer protection, data security, exit transitions, and breach liability.",
      ybDetail: "Standard contract hygiene already used by major public brokers.",
      players: ["All Licensed Brokers (Low)"]
    },
    {
      id: "Art. 23", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative (Low)",
      rule: "Ongoing Partner Audits & Cut Off Violators",
      summary: "Institutions must continuously monitor platform partners, require fixes for minor issues, and immediately terminate serious violators while reporting them to regulators.",
      ybDetail: "Adds modest vendor-monitoring cost and small disruption risk if a traffic partner gets suspended.",
      players: ["All Online Brokers (Low)"]
    },
    {
      id: "Art. 24", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Slight Positive",
      rule: "Keep Brand Names Separate & Clear",
      summary: "Platforms must clearly display the real financial provider's name or logo so consumers don't confuse the app with the insurer/lender (loans must be posted under the lender's own name). Note: the jump-page warning and forced reading timer are in Art. 5, not here.",
      ybDetail: "Reduces brand-blurring advantages for super-app agencies like AntSure and WeSure while reinforcing transparency.",
      players: ["AntSure/WeSure (Friction)", "Yuanbao (Slight Pos)"]
    },
    {
      id: "Art. 25", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Positive (Medium)",
      rule: "Platforms Must Check Advertiser Licenses & Block Violators",
      summary: "Douyin, Tencent, Baidu, and others must verify advertisers hold valid financial licenses, monitor behavior, and shut down / report illegal sellers.",
      ybDetail: "Ahead of Sept 30, 2026, Douyin announced (Sept 16, 2026) it purged 45,000+ finance posts in Q3 2026—including 30,000+ illegal stock-picking and 15,000+ cross-border/HK-insurance posts—plus 1,000+ accounts and 6,888 'wealth planner' badges.",
      players: ["Yuanbao (Positive)", "Unlicensed Advertisers (Purged)"]
    },
    {
      id: "Art. 26", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "pos", impactLabel: "Slight Positive",
      rule: "Anti-Monopoly Rule for Big Platforms",
      summary: "Internet platforms cannot abuse market power or unfairly block competing licensed firms.",
      ybDetail: "Gives independent brokers like Yuanbao legal protection against unfair throttling by super-apps running rival in-house agencies.",
      players: ["Yuanbao (Slight Pos)", "Super-Apps (Constrained)"]
    },
    {
      id: "Art. 27", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative (Low-Med)",
      rule: "User Consent Required Before Sharing Data",
      summary: "Platforms need user permission before sharing customer data, must encrypt and protect transfers, and cannot illegally pull or reuse a financial firm's customer data.",
      ybDetail: "Yuanbao's 5,100+ AI models depend on data quality. Tighter third-party data walls make first-party customer data more valuable over time.",
      players: ["Yuanbao (Low-Med)", "Waterdrop (Low-Med)", "Data Brokers (High)"]
    },
    {
      id: "Arts. 28–31", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral / Favors Scale",
      rule: "Joint Oversight + Central Disclosure Platform & App Filing",
      summary: "Splits enforcement across financial, market, internet, and telecom regulators (with criminal referral for serious fraud). Under Art. 31, industry associations must build a central marketing disclosure platform and track filings for financial apps.",
      ybDetail: "Raises fixed compliance overhead, which is easier for cash-rich public brokers to absorb than tiny unlicensed shops.",
      players: ["Small Brokers (Neg)", "Large Public Brokers (Relative Pos)"]
    },
    {
      id: "Arts. 32–35", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral (Higher Stakes)",
      rule: "Penalties: Warnings, Talks, Fines & Criminal Referral",
      summary: "Lets financial, market, cyberspace, and telecom regulators issue warnings, hold talks, order fixes, levy fines under existing laws, or refer severe violations to prosecutors.",
      ybDetail: "Raises stakes for everyone. Context: Zhejiang NFRA fined AntSure RMB 300k (~$45k) + RMB 70k on an exec on June 3, 2026 under China's Insurance Law (predating Sept 30, 2026, for extra-contractual perks).",
      players: ["All Market Participants (Higher Stakes)"]
    },
    {
      id: "Art. 36", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Neutral (Out of Scope)",
      rule: "Also Covers Private Funds, FX Exchange & Local FinCos",
      summary: "Extends these rules to private fund managers, licensed currency-exchange firms, and local financial organizations.",
      ybDetail: "Outside Yuanbao's insurance business.",
      players: ["Private Funds / FX / Local FinCos (Only)"]
    },
    {
      id: "Art. 37", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "neg", impactLabel: "Slight Negative (Medium)",
      rule: "Same Partner Rules Apply Between Licensed Firms",
      summary: "Cooperation *between* two licensed firms (like an insurance carrier and a broker) must follow the same Chapter IV vetting, contract, branding, and termination rules.",
      ybDetail: "Gives big insurance carriers more compliance leverage over brokers—worth watching since Yuanbao's top 3 carriers are 67% of revenue.",
      players: ["Yuanbao (Med — Carrier Leverage)", "Waterdrop (Med)", "Huize (Low-Med)"]
    },
    {
      id: "Arts. 38–39", layer: "sep30", layerName: "Official Online Marketing Rule", status: "Effective Sept 30, 2026",
      impact: "mix", impactLabel: "Timing Checkpoint",
      rule: "Official Interpretation & Sept 30, 2026 Start Date",
      summary: "Names the 8 ministries responsible for interpreting the rules and puts all 39 articles into force on September 30, 2026.",
      ybDetail: "Timing matters: Q3 2026 ended Sept 30, 2026, so any real P&L hit to conversion or ad costs only starts showing up in Q4 2026 (results due ~March 2027) and 1H 2027.",
      players: ["All Players (Q4 2026 Test)"]
    }
  ]
};
