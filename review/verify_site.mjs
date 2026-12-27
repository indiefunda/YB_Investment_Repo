#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataCode = fs.readFileSync(path.join(ROOT, "data.js"), "utf8");
const appCode = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const htmlText = html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
const dossier = fs.readFileSync(path.join(ROOT, "yuanbao-yb-2031-complete-dossier.md"), "utf8");
const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");

// Load data.js and app.js solver functions in isolated VM
const sandbox = {
  window: {},
  document: { addEventListener: () => {} },
  console,
  Math,
  Number,
  Array,
  Object,
  isFinite,
  isNaN
};
vm.createContext(sandbox);
vm.runInContext(dataCode, sandbox);
vm.runInContext(appCode, sandbox);

const YB = sandbox.window.YB_DATA;
const solveScenario = sandbox.solveScenario;
const computeIrr = sandbox.computeIrr;

assert.ok(YB, "YB_DATA must load");
assert.equal(typeof solveScenario, "function", "solveScenario must be defined");

function approx(actual, expected, tol, label) {
  assert.ok(
    Math.abs(actual - expected) <= tol,
    `${label}: expected ${expected} (±${tol}), got ${actual}`
  );
}

// 1. Verify exact preset outputs (Dec 24, 2026 close $12.16 | Spot FX 6.6809 | Cash Credit 60%/80%/85%)
assert.equal(YB.presets.bear.cashCredit, 60, "Bear cash credit must be 60%");
assert.equal(YB.presets.base.cashCredit, 80, "Base cash credit must be 80%");
assert.equal(YB.presets.bull.cashCredit, 85, "Bull cash credit must be 85%");
assert.ok(html.includes('id="slCash" min="0" max="100" step="5" value="80"'), "Sandbox cash credit slider must default to 80%");

const bear = solveScenario({ ...YB.presets.bear, catProb: 10 });
const base = solveScenario({ ...YB.presets.base, catProb: 10 });
const bull = solveScenario({ ...YB.presets.bull, catProb: 10 });

approx(bear.tvUsd, 50.75, 0.01, "Bear TV");
approx(bear.cumDivs, 5.66, 0.01, "Bear Divs");
approx(bear.moic, 4.64, 0.01, "Bear MOIC");
approx(bear.irr * 100, 38.9, 0.1, "Bear IRR");
approx(bear.y5Nopat, 220.8, 0.1, "Bear NOPAT");
approx(bear.y5Cash, 1539, 1, "Bear Cash");

approx(base.tvUsd, 104.46, 0.01, "Base TV");
approx(base.cumDivs, 10.07, 0.01, "Base Divs");
approx(base.moic, 9.42, 0.01, "Base MOIC");
approx(base.irr * 100, 61.8, 0.1, "Base IRR");
approx(base.y5Nopat, 378.3, 0.1, "Base NOPAT");
approx(base.y5Cash, 1781, 1, "Base Cash");

approx(bull.tvUsd, 169.32, 0.01, "Bull TV");
approx(bull.cumDivs, 14.87, 0.01, "Bull Divs");
approx(bull.moic, 15.15, 0.01, "Bull MOIC");
approx(bull.irr * 100, 79.3, 0.1, "Bull IRR");
approx(bull.y5Nopat, 519.3, 0.1, "Bull NOPAT");
approx(bull.y5Cash, 1952, 1, "Bull Cash");

// 2. Verify 4-state metrics and 2-state sandbox default (10/23/47/20 weights)
const m = YB.meta;
assert.equal(m.salesToCap, 40.0, "salesToCap must match Fixed Assumptions table");
assert.equal(m.netIntYield, 0.015, "netIntYield must match Fixed Assumptions table");
assert.equal(m.priceUsd, 12.16, "priceUsd must match Dec 24, 2026 close ($12.16)");
assert.equal(m.fxUsdCny, 6.6809, "fxUsdCny must match Dec 24-26 spot FX (6.6809)");
approx(m.catDiv1, bear.cfs[1], 0.0001, "catDiv1 must match Bear Year 1 net dividend");
approx(m.catDiv2, bear.cfs[2], 0.0001, "catDiv2 must match Bear Year 2 net dividend");

const catRecUsd = (0.75 * m.offshoreCashTcatUsd) / m.dilutedAdsM;
approx(catRecUsd, 1.14, 0.01, "Catastrophe offshore recovery");
const catCfs = [-m.priceUsd, m.catDiv1, m.catDiv2, catRecUsd, 0, 0];
const catMoic = (m.catDiv1 + m.catDiv2 + catRecUsd) / m.priceUsd;
const catIrr = computeIrr([-m.priceUsd, m.catDiv1, m.catDiv2, catRecUsd]);
approx(catMoic, 0.28, 0.01, "Cat MOIC");
approx(catIrr * 100, -43.9, 0.1, "Cat IRR");

const wtdCfs = [0, 1, 2, 3, 4, 5].map(
  i => 0.10 * catCfs[i] + 0.23 * bear.cfs[i] + 0.47 * base.cfs[i] + 0.20 * bull.cfs[i]
);
const wtdCfIrr = computeIrr(wtdCfs) * 100;
const expMoic = 0.10 * catMoic + 0.23 * bear.moic + 0.47 * base.moic + 0.20 * bull.moic;
const avgScenIrr = (0.10 * catIrr + 0.23 * bear.irr + 0.47 * base.irr + 0.20 * bull.irr) * 100;
const annExpMoic = (Math.pow(expMoic, 1 / 5) - 1) * 100;
const asymRatio = (0.23 * (bear.moic - 1) + 0.47 * (base.moic - 1) + 0.20 * (bull.moic - 1)) / (0.10 * (1 - catMoic));

approx(wtdCfIrr, 58.5, 0.1, "4-State Wtd-CF IRR");
approx(expMoic, 8.55, 0.01, "4-State Exp MOIC");
approx(avgScenIrr, 49.5, 0.1, "4-State Avg Scenario IRR");
approx(annExpMoic, 53.6, 0.1, "4-State Ann Exp MOIC");
approx(asymRatio, 106.27, 0.05, "4-State Asymmetry Ratio");

approx(base.expIrr * 100, 58.4, 0.1, "2-State Sandbox Wtd-CF IRR");
approx(base.expMoic, 8.50, 0.01, "2-State Sandbox MOIC");

// 3. Verify all 12 cells of the 4x3 Exit Multiple Matrix + 0.0x and 0.5x no-re-rating
const expectedGrid = {
  bear: { 1.0: [24.92, 22.8], 6.5: [50.75, 38.9], 9.0: [62.46, 44.2], 12.0: [76.50, 49.7] },
  base: { 1.0: [40.12, 37.8], 6.5: [84.40, 55.9], 9.0: [104.46, 61.8], 12.0: [128.51, 67.9] },
  bull: { 1.0: [48.15, 46.3], 6.5: [108.82, 66.3], 9.0: [136.33, 72.7], 12.0: [169.32, 79.3] }
};
for (const [k, cols] of Object.entries(expectedGrid)) {
  for (const [multStr, [expTv, expIrr]] of Object.entries(cols)) {
    const r = solveScenario({ ...YB.presets[k], exitMult: Number(multStr), catProb: 10 });
    approx(r.tvUsd, expTv, 0.01, `Grid ${k} @ ${multStr}x TV`);
    approx(r.irr * 100, expIrr, 0.1, `Grid ${k} @ ${multStr}x IRR`);
    assert.ok(html.includes(`$${r.tvUsd.toFixed(2)}`), `Grid ${k} @ ${multStr}x price must be in HTML`);
    assert.ok(html.includes(`+${(r.irr * 100).toFixed(1)}%`), `Grid ${k} @ ${multStr}x IRR must be in HTML`);
    assert.ok(dossier.includes(`$${r.tvUsd.toFixed(2)}`), `Grid ${k} @ ${multStr}x price must be in dossier`);
    assert.ok(dossier.includes(`${(r.irr * 100).toFixed(1)}%`), `Grid ${k} @ ${multStr}x IRR must be in dossier`);
  }
}

const baseZero = solveScenario({ ...YB.presets.base, exitMult: 0.0, catProb: 10 });
approx(baseZero.tvUsd, 32.01, 0.01, "Base @ 0.0x TV");
approx(baseZero.irr * 100, 33.0, 0.1, "Base @ 0.0x IRR");

const baseHalf = solveScenario({ ...YB.presets.base, exitMult: 0.5, catProb: 10 });
approx(baseHalf.tvUsd, 36.07, 0.01, "Base @ 0.5x TV");
approx(baseHalf.irr * 100, 35.5, 0.1, "Base @ 0.5x IRR");

// 4. Verify 20,000 sampled slider combinations (including 0.0x exit multiple) produce finite outputs
let seed = 42;
function rand() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}
for (let i = 0; i < 20000; i++) {
  const params = {
    cagr: i === 0 ? -10 : -10 + rand() * 35,
    ebit: i === 0 ? 12 : 12 + rand() * 24,
    tax: i === 0 ? 25 : 8 + rand() * 17,
    cashCredit: i === 0 ? 0 : Math.round(rand() * 20) * 5,
    exitMult: i < 100 ? 0.0 : rand() * 16,
    payout: 25 + rand() * 15,
    buyback: 5 + rand() * 10,
    catProb: Math.floor(rand() * 66)
  };
  const r = solveScenario(params);
  assert.ok(Number.isFinite(r.tvUsd) && Number.isFinite(r.irr) && Number.isFinite(r.expIrr), `Non-finite at sample ${i}`);
}

// 5. Verify Regulatory Dataset Integrity & Source Attribution
assert.equal(YB.regulations.length, 52, "Regulatory dataset should have 52 reading cards");
const counts = { sep30: 0, pc_official: 0, draft: 0, nov25: 0 };
for (const reg of YB.regulations) {
  counts[reg.layer] = (counts[reg.layer] || 0) + 1;
  const layerMeta = YB.layerSources[reg.layer] || {};
  const srcType = reg.sourceType || layerMeta.sourceType;
  const srcUrl = reg.sourceUrl || layerMeta.sourceUrl;
  assert.ok(srcType && srcType.length > 3, `Missing sourceType on ${reg.id}`);
  assert.ok(srcUrl && srcUrl.startsWith("https://"), `Missing/invalid sourceUrl on ${reg.id}`);
  assert.ok(!reg.id.includes("Ten Don'ts #10"), `Invented clause ID must not exist: ${reg.id}`);
}
assert.deepEqual(counts, { sep30: 32, pc_official: 3, draft: 9, nov25: 8 }, "Layer entry counts must be 32/3/9/8");

// 6. Verify HTML, Dossier & Handoff Spec Invariants
assert.ok(html.includes('id="readingProgress"'), "index.html must include id=readingProgress matching app.js");
assert.ok(html.includes('integrity="sha384-JUh163oCRItcbPme8pYnROHQMC6fNKTBWtRG3I3I0erJkzNgL7uxKlNwcrcFKeqF"'), "Chart.js SRI hash must be present");
assert.ok(html.includes('role="tab"') && html.includes('role="tabpanel"'), "Static WAI-ARIA tab roles must be present");
assert.ok(html.includes('id="slMult" min="0.0"'), "Exit multiple slider must allow 0.0x");
assert.ok(!html.includes("Ten Don'ts #10"), "Invented 'Ten Don'ts #10' must not appear in index.html");
assert.ok(!html.includes("All 57 Clauses"), "'All 57 Clauses' must be replaced in index.html");
assert.ok(html.includes("$104.46") && html.includes("+58.5%"), "The 80%/85% cash-credit recalculation must appear in index.html");
assert.ok(dossier.includes("$104.46") && dossier.includes("+58.5%") && !dossier.includes("Ten Don'ts #10"), "Dossier must be synced to the updated valuation and cleaned of invented clause IDs");
assert.ok(html.includes("金办发〔2026〕88号") && dossier.includes("金办发〔2026〕88号"), "Official P&C Decree 88号 must appear in both index.html and dossier");
assert.ok(html.includes("Five Official Documents, Two Media Reports") && dossier.includes("Five Official Documents, Two Media Reports"), "The regulation section must lead with an exact, simple inventory");
assert.ok(html.includes("Part 01 &bull; Meet the Company") && html.includes("Part 01B &bull; Chinese Insurance Industry"), "The industry chapter must not duplicate Part 01");
assert.ok(html.includes('<a href="#industry">Industry</a>') && html.includes('<section class="chapter" id="industry">'), "The industry section must have a working navigation link");
assert.ok(html.includes("52 searchable cards summarizing") && dossier.includes("The “52 entries” are reading cards, not 52 separate rules"), "52 entries must be explained concisely as reading cards");
assert.ok(htmlText.includes("The official rulebook: five documents at a glance") && htmlText.includes("4 P&amp;C insurer documents from the NFRA"), "The five-document count and the one-law/four-P&C split must be explicit");
assert.ok(html.includes("52 searchable cards") && !html.includes("3 official NFRA P&amp;C rules"), "The explorer must not imply three NFRA documents when there are four");
assert.ok(!html.includes("2.3x") && !html.includes("2.46×") && html.includes("2.1x") && html.includes("2.17×"), "Headline and peer P/E must be unified on Q3 2026 x 4 annualized earnings");
assert.ok((html.match(/\$67\.8M/g) || []).length <= 3, "$67.8M capital-returns figure should not be repeated more than 3 times across index.html");
assert.ok(html.includes("Official NFRA P&amp;C Rules (2025–26)") && !html.includes("Official P&amp;C Rules + Reported Draft"), "The impact matrix must keep official P&C rules separate from press reports");
assert.ok(appCode.includes('switching to "All Cards"'), "Explorer empty-state copy must match the cards terminology");
assert.ok(!html.includes("Official Final Law") && !dossier.includes("Official Final Law"), "Departmental notices must not be labelled as statutes");
assert.ok(html.includes("mandatory reading time (Art. 5)") && html.includes("brands (Art. 24)"), "The online-marketing row must attribute timers to Art. 5 and brand separation to Art. 24");
assert.ok(!html.includes("jump-page timers and platform responsibilities"), "The imprecise jump-page timer shorthand must be replaced");
assert.ok(html.includes("Not named in the Nov memo. Earlier Zhejiang NFRA fine") && !html.includes("June 3, 2026 AntSure fine"), "The AntSure fine must not be presented as part of the Nov 2026 memo");
assert.ok(html.includes("Issued Sept 30, 2025") && YB.glossary.rule36.text.includes("Issued September 30, 2025"), "The 36号 issue date must be exact in the table and glossary");
assert.ok(YB.regulations.some(r => r.id.includes("Expense Allocation Notice") && !r.summary.includes("not Article 88 or 88 rules")), "the 88号 card must drop the 'not Article 88 or 88 rules' AI-ism");
assert.ok(html.includes('data-layer="pc_official"') && html.includes('data-layer="press"'), "Explorer must provide evidence-group filters");

const jsonMatch = html.match(/<!-- valuation-summary-json (\{.*?\}) -->/);
assert.ok(jsonMatch, "valuation-summary-json comment must exist");
const summaryJson = JSON.parse(jsonMatch[1]);
assert.equal(summaryJson.base_price_usd, 104.46, "summary JSON base_price_usd");
assert.equal(summaryJson.bear_price_usd, 50.75, "summary JSON bear_price_usd");
assert.equal(summaryJson.bull_price_usd, 169.32, "summary JSON bull_price_usd");
assert.equal(summaryJson.wtd_cf_irr_pct, 58.5, "summary JSON wtd_cf_irr_pct");
assert.equal(summaryJson.avg_scenario_irr_pct, 49.5, "summary JSON avg_scenario_irr_pct");
assert.equal(summaryJson.catastrophe_recovery_usd, 1.14, "summary JSON catastrophe_recovery_usd");
assert.equal(summaryJson.catastrophe_total_return_pct, -71.7, "summary JSON catastrophe_total_return_pct");
assert.equal(summaryJson.catastrophe_irr_pct, -43.9, "summary JSON catastrophe_irr_pct");
assert.equal(summaryJson.asymmetry_ratio, 106.27, "summary JSON asymmetry_ratio");
assert.equal(summaryJson.current_price_usd, 12.16, "summary JSON current_price_usd");
assert.equal(summaryJson.market_price_date, "2026-12-24", "summary JSON market_price_date");
assert.equal(YB.meta.valuationDate, summaryJson.valuation_date, "data.js valuationDate must match summary JSON valuation_date");
assert.equal(YB.meta.marketPriceDate, summaryJson.market_price_date, "data.js marketPriceDate must match summary JSON market_price_date");
assert.equal(summaryJson.current_price_original, YB.meta.priceUsd, "summary JSON original price must match meta");
assert.equal(summaryJson.current_price_usd, YB.meta.priceUsd, "summary JSON USD price must match meta");
assert.equal(summaryJson.diluted_shares_m, YB.meta.dilutedAdsM, "summary JSON share count must match meta");
assert.equal(summaryJson.base_moic, Number(base.moic.toFixed(2)), "summary JSON base MOIC must be derived from the solver");
assert.equal(summaryJson.expected_moic, Number(expMoic.toFixed(2)), "summary JSON expected MOIC must be derived from the solver");
assert.equal(summaryJson.base_irr_pct, Number((base.irr * 100).toFixed(1)), "summary JSON base IRR must be derived from the solver");
assert.equal(summaryJson.wtd_cf_irr_pct, Number(wtdCfIrr.toFixed(1)), "summary JSON weighted CF IRR must be derived from the solver");
assert.equal(summaryJson.bear_moic, Number(bear.moic.toFixed(2)), "summary JSON bear MOIC must agree with solver");
assert.equal(summaryJson.bull_moic, Number(bull.moic.toFixed(2)), "summary JSON bull MOIC must agree with solver");
assert.equal(summaryJson.catastrophe_moic, Number(catMoic.toFixed(2)), "summary JSON catastrophe MOIC must agree with solver");
assert.equal(summaryJson.bear_irr_pct, Number((bear.irr * 100).toFixed(1)), "summary JSON bear IRR must agree with solver");
assert.equal(summaryJson.bull_irr_pct, Number((bull.irr * 100).toFixed(1)), "summary JSON bull IRR must agree with solver");
assert.equal(summaryJson.catastrophe_irr_pct, Number((catIrr * 100).toFixed(1)), "summary JSON catastrophe IRR must agree with solver");
assert.equal(summaryJson.avg_scenario_irr_pct, Number(avgScenIrr.toFixed(1)), "summary JSON average scenario IRR must agree with solver");
assert.equal(summaryJson.ann_expected_moic_pct, Number(annExpMoic.toFixed(1)), "summary JSON annualized expected MOIC must agree with solver");
assert.equal(summaryJson.expected_total_return_pct, Number(((expMoic - 1) * 100).toFixed(1)), "summary JSON expected total return must agree with solver");

for (const [name, r] of Object.entries({ bear, base, bull })) {
  assert.ok(html.includes(`$${r.tvUsd.toFixed(2)}`), `${name} terminal price must be refreshed in HTML`);
  assert.ok(html.includes(`${r.irr >= 0 ? "+" : ""}${(r.irr * 100).toFixed(1)}%`), `${name} IRR must be refreshed in HTML`);
  assert.ok(html.includes(`${r.moic.toFixed(2)}x`), `${name} MOIC must be refreshed in HTML`);
}
for (const stale of ["$96.91", "$158.99", "+59.7%", "+56.8%", "8.09x", "8.80x", "14.30x", "$87,987", "$80,903", "$142,978", "$96.44", "$50.47", "$158.30", "+56.5%", "8.07x", "7.42x", "+53.7% IRR", "$623.0M", "2.68×", "4.66×", "$76.44", "$97.99", "Dec 18, 2026 close", "$680.6M", "$500.2M", "$71.3M"]) {
  assert.ok(!html.includes(stale), `Stale valuation value remains in HTML: ${stale}`);
  assert.ok(!dossier.includes(stale), `Stale valuation value remains in dossier: ${stale}`);
}
assert.ok(html.includes("HK$8.05") && dossier.includes("HK$8.05"), "ZhongAn comparison must use the Dec 24, 2026 HK$8.05 close");
assert.ok(!html.includes("HK$7.815") && !dossier.includes("HK$7.815"), "Stale ZhongAn Dec 18 quote must be removed from both copies");

const ebitCells = [...html.matchAll(/class="num ebit-cell" style="--bar:([0-9.]+)%;--heat:([0-9.]+);">.*?<strong class="ebit-pct">([0-9.]+)%<\/strong>/g)];
assert.equal(ebitCells.length, 6, "EBIT margin heat row must have six cells");
for (const [, bar, heat, pct] of ebitCells) {
  approx(Number(bar), Number(pct) * 2.5, 0.001, `EBIT bar width for ${pct}%`);
  approx(Number(heat), Number(pct) * 0.004, 0.00001, `EBIT heat tint for ${pct}%`);
}

// 7. Industry context and peer benchmark (Dec 24, 2026 @ $12.16 YB / $1.00 WDH)
const industryIdx = html.indexOf('id="industry"');
const whyCheapIdx = html.indexOf('id="why-cheap"');
assert.ok(industryIdx > -1 && whyCheapIdx > industryIdx, "The industry section must sit between Meet Yuanbao and the valuation-discount chapter");
const industryCanvases = [
  "industryPremiumsChart", "industryNewChannelChart", "industryDiscoveryChart",
  "industryAiDecisionChart", "industryAiPainChart", "industrySpendChart",
  "industryHighSpendChart", "industryClaimsChart", "industryDriversChart"
];
for (const id of industryCanvases) {
  assert.ok(html.includes(`id="${id}"`), `Industry canvas ${id} must exist`);
  assert.ok(appCode.includes(`"${id}"`), `app.js must initialize ${id}`);
}
assert.equal((html.match(/<canvas\b/g) || []).length, 15, "The current page must render all 15 charts");
const industry = YB.industryReport;
assert.ok(industry, "Industry report dataset must be present");
assert.deepEqual([...industry.premiumSeries.premiumsRmbB], [269.6, 290.9, 377.9, 478.3, 494.9, 558.8, 702.8]);
assert.deepEqual([...industry.premiumSeries.penetrationPct], [6.3, 6.4, 8.4, 10.2, 9.7, 9.8, 11.5]);
assert.deepEqual([...industry.newChannels2025.intermediary], [62, 58, 55, 49]);
assert.deepEqual([...industry.discoveryShift.yoyPct], [15, 5, 60, -29, -26, -31]);
assert.deepEqual([...industry.discoveryShift.usage2025Pct], [39, 42, 16, 20, 37, 31]);
assert.deepEqual([...industry.discoveryShift.noviceUsage2025Pct], [45, 47, 18, 21, 31, 19]);
assert.ok(appCode.includes("noviceUsage2025Pct") && html.includes("Overall 2025 usage: 39%, 42%, 16%, 20%, 37% and 31%"), "All six Chart 3 hover values and their accessible summary must be populated");
assert.deepEqual([...industry.aiDecision.pct], [1, 15, 53, 29, 2]);
assert.deepEqual([...industry.aiPain.pct], [47, 47, 40, 28, 6]);
assert.deepEqual([...industry.spending.pct], [45, 50, 5]);
assert.equal(industry.spending.onlineOnly5000, 52);
assert.equal(industry.spending.hybrid5000, 70);
assert.deepEqual([...industry.claimsSatisfaction.pct], [90, 95, 93, 96, 97, 96]);
assert.deepEqual([...industry.purchaseFactors.commercialMedical], [56, 55, 52, 49, 45]);
assert.equal((html.match(/class="industry-rebut"/g) || []).length, 6, "Six thesis exhibits must each state the bear claim they challenge");
assert.ok(!html.includes("assets/frost-") && !dossier.includes("assets/frost-"), "2024 Frost chart images must not remain in the rendered thesis");
assert.ok(html.includes("Tsinghua PBCSF &amp; Yuanbao, 2025 China Internet Insurance Consumer Insight Report") && !html.includes("No original chart images are republished"), "Industry charts must attribute the report cleanly without meta-commentary");
assert.ok(html.includes("Already taking share in a crowded market") && !html.includes("Not a blank map") && !html.includes("uncontested white space"), "Industry competition heading must be direct and jargon-free");
assert.ok(html.includes("Waterdrop launched three years earlier in 2016") && !html.includes("already a listed independent distributor") && !html.includes("That is evidence it can win share"), "Competition paragraph must state Waterdrop's earlier launch cleanly without implying Yuanbao is unlisted");
assert.ok(html.includes("Share of buyers naming each channel") && html.includes("not market share") && html.includes("multiple answers allowed"), "Channel chart must explain that overlapping multi-response percentages are not market share");
assert.ok(!html.includes("2. Intermediaries win new online purchases"), "Channel chart headline must not imply exclusive market share");
assert.ok(html.includes("What the 2025 report shows: six charts") && html.includes("$105.2B in 2025E"), "Industry section must lead with the 2025 report's published figures in USD");
assert.ok(html.includes("survey n=4,054") && html.includes("co-authored with Yuanbao"), "2025 evidence must disclose its survey basis and conflict");
assert.ok(!html.includes("This is medium-term potential, not a current-quarter catalyst."), "The repetitive valuation/caveat paragraph must be removed");
assert.ok(html.includes("17.3% six-year CAGR") && html.includes("largest independent distributor and second-largest overall distributor"), "Industry thesis key growth and competitive proof points must appear");

// Peer benchmark (WDH Dec 24, 2026 @ $12.16 YB / $1.00 WDH — Clean Q3x4 + June-Nov 2026 Buybacks)
assert.ok(html.includes('id="peer-benchmark"'), "The detailed YB-vs-WDH peer benchmark must be present");
const wdhTabIdx = html.indexOf('id="tab-wdh"');
const benchmarkIdx = html.indexOf('id="peer-benchmark"');
const huizTabIdx = html.indexOf('id="tab-huiz"');
assert.ok(wdhTabIdx > -1 && benchmarkIdx > wdhTabIdx && benchmarkIdx < huizTabIdx, "#peer-benchmark must be nested inside #tab-wdh so it only shows when Waterdrop is selected");
assert.ok(/id="tabbtn-wdh"[^>]*class="tab-btn active"|class="tab-btn active"[^>]*id="tabbtn-wdh"/.test(html), "Waterdrop tab must be active by default");
assert.ok(html.includes('id="wdhSmRevChart"') && html.includes('id="wdhCostStackChart"'), "Waterdrop comparison Chart.js canvases must be present");
assert.ok(YB.wdhCompare && YB.wdhCompare.quarters.length === 5, "YB_DATA.wdhCompare must hold 5 quarters");
assert.ok(!html.includes("$381.0M short-term loans") && !html.includes("$20.6M lease liabilities"), "Currency unit typo ($381.0M/$20.6M instead of RMB) must be fixed");
assert.ok(html.includes("$57.0M") && html.includes("$3.1M") && html.includes("$60.1M"), "WDH debt note must show exact USD equivalents ($57.0M + $3.1M = $60.1M)");
assert.ok(html.includes("364.95M") && !html.includes("3,649.5M ord."), "Peer table must use WDH Q3 2026 diluted ADSs without ordinary-share clutter");
assert.ok(!html.includes("$367.3M") && !html.includes("$189.8M") && !html.includes("$186.7M"), "Stale WDH market cap / current-cash-only EV clutter must not remain in peer tables");
assert.ok(html.includes("2.17×") && html.includes("4.10×") && html.includes("47% cheaper"), "Peer GAAP P/E comparison must use clean Q3 2026 × 4 basis");
assert.ok(html.includes("$10.6M") && html.includes("$4.1M") && html.includes("2.6×") && dossier.includes("$4.1M"), "Peer buybacks must compare apples-to-apples June–Nov 2026 ($10.6M YB vs $4.1M WDH = 2.6×)");
assert.ok(!html.includes("compressing GAAP net profit") && html.includes("Operating profit still rose +20.8%"), "Waterdrop net-profit wording must not attribute the GAAP decline to S&M");
assert.ok(!html.includes("thicker trading liquidity"), "Unsupported WDH liquidity claim must not remain");

// 8. Handoff Spec & Editorial Overhaul Automated Checks
assert.ok(!/oscar|oscr/i.test(html) && !/oscar|oscr/i.test(dossier), "Oscar Health must be removed from index.html and dossier");
assert.ok(
  html.includes("&minus;13.0% <em>(&minus;13.8%)</em>") &&
  html.includes("+2.2% <em>(+0.4%)</em>") &&
  html.includes("6.9% <em>(7.8%)</em>") &&
  html.includes("18.6% <em>(15.6%)</em>") &&
  html.includes("5.7% <em>(6.2%)</em>") &&
  html.includes("LMND-Shareholder-Letter-Q3-2026.pdf") &&
  html.includes("maxq32026-earningsreleasex.htm"),
  "US Insurtech table must use uniform apples-to-apples Q3 & 9M 2026 figures for YB, LMND, EVER, MAX"
);
assert.ok(
  dossier.includes("−13.0% *(−13.8%)*") && dossier.includes("+2.2% *(+0.4%)*") && dossier.includes("5.7% *(6.2%)*"),
  "Dossier US Insurtech table must mirror uniform Q3 & 9M 2026 figures"
);
const usInsIdx = html.indexOf("Cash &amp; <span class=\"glossary-term\" tabindex=\"0\" data-term=\"sbc\">SBC</span> Discipline vs. U.S. Insurtechs");
assert.ok(usInsIdx > -1, "US Insurtech table heading must exist");
const beforeUsIns = html.slice(Math.max(0, usInsIdx - 3000), usInsIdx);
assert.ok(!beforeUsIns.includes('class="two-col"'), "US Insurtech table must NOT be nested inside .two-col");
assert.ok(YB.glossary && Object.keys(YB.glossary).length === 44, "YB.glossary must contain 44 plain-English entries");
assert.ok(appCode.includes("initGlossaryTooltips"), "app.js must define initGlossaryTooltips");
assert.ok(
  html.includes('data-term="etr"') && html.includes('data-term="eit"') &&
  html.includes('data-term="proforma"') && html.includes('data-term="ar"') &&
  html.includes('data-term="base_irr_split"') && html.includes('data-term="hnte"') &&
  html.includes('data-term="adtv"') && html.includes('data-term="gwp"') &&
  html.includes('data-term="rsu"') && html.includes('data-term="cac"'),
  "index.html must bind ETR, EIT, proforma, AR, base_irr_split, HNTE, ADTV, GWP, RSU, and CAC tooltips"
);
for (const key of ["nfra","pc","nonauto","mkt2026","rule36","rule68","rule9","rule88","doccode","pressdraft","pressmemo","tendonts","eightministries"]) {
  assert.ok(YB.glossary[key], `Missing regulatory glossary entry: ${key}`);
  assert.ok(html.includes(`data-term="${key}"`), `Regulatory term ${key} must be bound in the page`);
}
const boundTerms = [...new Set([...html.matchAll(/data-term="([^"]+)"/g)].map(m => m[1]))];
assert.equal(boundTerms.length, Object.keys(YB.glossary).length, "Every glossary entry must be bound to at least one term");
assert.ok(boundTerms.every(k => YB.glossary[k]), "No glossary binding may point to an unknown entry");
assert.ok(html.includes("couid=1851973114") && html.includes("couid=6210090912"), "index.html must link to verified Yuanbao and Waterdrop Insurance Mall Black Cat profiles");
assert.ok(dossier.includes("couid=1851973114") && dossier.includes("couid=6210090912"), "dossier must link to verified Yuanbao and Waterdrop Insurance Mall Black Cat profiles");
assert.ok(!html.includes("tousu.sina.com.cn/index/search/") && !dossier.includes("tousu.sina.com.cn/index/search/"), "Unverified Black Cat keyword searches must be removed");
assert.ok(YB.regulations.every(r => !r.ybDetail.startsWith("Author take:")), "Regulatory cards must not repeat 'Author take:'");
assert.ok(!dossier.includes("Author take:"), "Dossier must not repeat the redundant Author take prefix");
assert.ok(YB.zaCompare && YB.zaCompare.periods.length === 3, "YB.zaCompare must exist in data.js");
const zaTabIdx = html.indexOf('id="tab-za"');
const zaGrowthIdx = html.indexOf('id="zaGrowthChart"');
const zaMarginIdx = html.indexOf('id="zaMarginChart"');
assert.ok(zaTabIdx > -1 && zaGrowthIdx > zaTabIdx && zaMarginIdx > zaTabIdx, "zaGrowthChart and zaMarginChart must be inside #tab-za");
assert.ok(html.includes("hkexnews.hk/listedco/listconews/sehk/2026/0907/2026090701085.pdf"), "ZhongAn HKEXnews H1 2026 PDF must be linked");
assert.ok(dossier.includes("364.95M") && dossier.includes("zero consumer/credit loans") && !/zero loans(?!\/)/i.test(dossier), "dossier must include 364.95M, 'zero consumer/credit loans', and no bare 'zero loans'");
assert.ok(dossier.includes("539.377M") && dossier.includes("630.443M") && dossier.includes("Peer Benchmark A") && dossier.includes("Peer Benchmark B"), "dossier must mirror WDH restatement footnote plus both WDH and ZhongAn tables");
assert.ok(!html.includes("Primary &amp; Secondary Sources Cited:") && !html.includes("Primary & Secondary Sources Cited:"), "Bloated footer source wall must be removed");
assert.ok(!html.includes("Chart 1 uses those consistent lines"), "Dead 'Chart 1' reference must be removed");
const bareDateMatches = html.match(/\b(in July|on Dec 17|post-Sept 30|Q3 EBIT)\b(?!,? 202[0-9]|–November 2026)/g) || [];
assert.equal(bareDateMatches.length, 0, `Undated prose phrases found in index.html: ${bareDateMatches.join(", ")}`);
const httpExternalLinks = [...html.matchAll(/href="(http:\/\/[^"]+)"/g)].map(m => m[1]);
assert.equal(httpExternalLinks.length, 0, `Insecure http:// external links found: ${httpExternalLinks.join(", ")}`);
assert.ok(html.includes("fgk.chinatax.gov.cn") && html.includes("ird.gov.hk") && html.includes("oecd.org"), "Primary tax source links must appear in index.html");
assert.ok(html.includes("Cloudflare Web Analytics"), "Cloudflare Web Analytics disclosure must appear in index.html");
assert.ok(!/netlify/i.test(readme) && !/netlify/i.test(dossier) && !/netlify/i.test(html), "No Netlify references should remain in README, dossier, or index.html");

// 9. Markup, Chart, UX & UI Integrity Guards
const divOpens = (html.replace(/<!--[\s\S]*?-->/g, "").match(/<div\b/g) || []).length;
const divCloses = (html.replace(/<!--[\s\S]*?-->/g, "").match(/<\/div>/g) || []).length;
assert.equal(divOpens, divCloses, `Unbalanced <div> tags in index.html: ${divOpens} opens vs ${divCloses} closes`);
const regSec = html.slice(html.indexOf('id="regulation"'), html.indexOf('id="reality"'));
const regWideOpen = regSec.indexOf('<div class="wide-wrap">');
const regMatrix = regSec.indexOf("How the 2026 Rules Hit Each Player Differently");
const regExplorer = regSec.indexOf('id="regList"');
assert.ok(regWideOpen > -1 && regMatrix > regWideOpen && regExplorer > regMatrix, "Part 03 matrix and 52-card explorer must remain inside .wide-wrap");
const recalcSlice = appCode.slice(appCode.indexOf("function initValuationSandbox()"));
assert.ok(!recalcSlice.includes("0.10 * catMoic + 0.23 * pBear.moic"), "payoffChart live recalc must dynamically reweight using catVal slider, not hardcoded 0.10");
assert.ok(!/labels:\s*\[[^\]]*\\n/.test(appCode), "Chart.js labels must use string arrays instead of literal \\n newlines");
assert.ok(!/<summary>(?!<span>)[^<]*<span class="glossary-term"/.test(html), "Accordion <summary> with inline glossary term must wrap text in a single span to prevent flex gap splitting");
assert.ok(!/online-marketing law/i.test(html) && !/online-marketing law/i.test(appCode) && !/online-marketing law/i.test(dataCode) && !/online-marketing law/i.test(dossier), "Leftover 'online-marketing law' phrasing must be standardized to 'online-marketing rule' across all files");
assert.ok(!/Sept 30(, 2026)? law/i.test(dataCode) && !/Sept 30(, 2026)? law/i.test(dossier), "Leftover 'Sept 30 law' phrasing must be standardized to 'rule'");
assert.ok(!html.includes("Not Law"), "Press-Only filter button must not use 'Not Law'");
assert.ok(!html.includes("founded in 2020"), "Founding year must align with 2019 incorporation / March 2020 launch");
assert.ok(html.includes("How Yuanbao Actually Makes Money: Three Distinct Engines") && html.includes('id="evolution-2026"'), "Part 01 must include Three Distinct Engines and evergreen 2026 Evolution section");
assert.ok(html.includes("sm-col sm-g1") && html.includes("sm-col sm-g5 best"), "Operating leverage cards must include progressive color grades");
assert.ok(html.includes("Where Every $100 of Revenue Goes") && html.includes("Q1 2024 – Q3 2026 &bull; USD Millions"), "Charts must be presented in USD across the site");
const visibleHtml = html.replace(/<!--[\s\S]*?-->/g, "");
assert.equal((visibleHtml.match(/6\.6809/g) || []).length, 1, "Spot FX rate 6.6809 must appear only once (in the Hero note)");
assert.equal((visibleHtml.match(/1 YB ADS = 6 shares|1 ADS = 6/g) || []).length, 1, "ADS share ratio must appear only once (in the Hero note)");

// Verify Base IRR price vs. dividend return split
const basePriceOnlyCagr = (Math.pow(base.tvUsd / m.priceUsd, 1 / 5) - 1) * 100;
const baseDivPts = base.irr * 100 - basePriceOnlyCagr;
approx(basePriceOnlyCagr, 53.7, 0.1, "Base 5-yr price-only CAGR");
approx(baseDivPts, 8.0, 0.1, "Base dividend contribution to IRR (pts/yr)");
assert.ok(YB.glossary.base_irr_split.text.includes("+53.7%/yr") && YB.glossary.base_irr_split.text.includes("+8.0 percentage points/yr") && !YB.glossary.base_irr_split.text.startsWith("Yes"), "base_irr_split tooltip must state price vs. dividend split cleanly without chat-reply phrasing");

// Verify Sept 16, 2026 Form 4 SBC grant math
const sept16AdsTotal = (1219362 + 930000) / 6; // 203,227 RSUs + 155,000 options = 358,227 ADSs
approx(sept16AdsTotal, 358227, 1, "Sept 16 Form 4 total insider ADS grant");
approx((sept16AdsTotal / (m.dilutedAdsM * 1e6)) * 100, 0.76, 0.01, "Sept 16 Form 4 grant % of diluted shares");
assert.ok(html.includes("Sept 16, 2026 insider") && html.includes("203.2k ADSs") && html.includes("0.76%"), "index.html must document the verified Sept 16 Form 4 RSU/option grant");
assert.ok(dossier.includes("Sept 16, 2026 insider") && dossier.includes("203.2k` ADSs") && dossier.includes("0.76%"), "dossier must document the verified Sept 16 Form 4 RSU/option grant");

// 10. Programmatic Consistency Checks (Dec 26 Review Upgrades)
// (a) Scenario tax arrays must match dynamic 2027-2028 (12.5% SE - R&D) and 2029-2031 (15% HNTE - R&D) tax cards
assert.deepEqual([...YB.presets.bear.taxes], [0.100, 0.099, 0.128, 0.128, 0.128], "Bear taxes[] must model 12.5% SE (2027-28) -> 15% HNTE Pillar Two floor (2029-31)");
assert.deepEqual([...YB.presets.base.taxes], [0.102, 0.103, 0.124, 0.125, 0.126], "Base taxes[] must model 12.5% SE (2027-28) -> 15% HNTE - R&D (2029-31)");
assert.deepEqual([...YB.presets.bull.taxes], [0.104, 0.105, 0.127, 0.129, 0.130], "Bull taxes[] must model 12.5% SE (2027-28) -> 15% HNTE - R&D (2029-31)");
for (const [name, p] of Object.entries(YB.presets)) {
  assert.ok(p.taxes[0] >= 0.098 && p.taxes[0] <= 0.106 && p.taxes[1] >= 0.098 && p.taxes[1] <= 0.106, `${name} 2027-28 operating EIT must sit inside 12.5% SE - R&D band (9.8%-10.6%)`);
  assert.ok(p.taxes[2] >= 0.123 && p.taxes[4] <= 0.131, `${name} 2029-31 operating EIT must sit inside 15% HNTE - R&D band (12.3%-13.1%)`);
}
const taxStoryHtml = html.slice(html.indexOf('id="tax-story"'), html.indexOf('id="quarterlyChart"'));
assert.ok(
  taxStoryHtml.includes("~10.3%") &&
  taxStoryHtml.includes("~12.5% Base EIT") && taxStoryHtml.includes("$22.8M") &&
  taxStoryHtml.includes("$30.3M") && taxStoryHtml.includes("$7.5M above") &&
  taxStoryHtml.includes("7.6%") && taxStoryHtml.includes("66.9%") && taxStoryHtml.includes("94") &&
  taxStoryHtml.includes("rounded to the ~15% floor"),
  "Tax cards must present single central USD numbers, HNTE renewal proof, and Bear rounded ~15% floor label"
);

// Recompute exact 9M 2026 operating tax and alternative interim provisioning baselines in USD
const ebt9mRmb = 1453.034;
const bookedTax9mExact = 202.539;
const rd9mRmb = 316.266;
const pureWfoe9mRmb = ebt9mRmb * 0.125 - rd9mRmb * 0.80 * 0.125; // 150.00M (10.32%) -> $22.45M
const wfoePlusPerm9mRmb = pureWfoe9mRmb + ebt9mRmb * 0.003;       // 154.36M (10.62%) -> $23.10M
const midOp9mUsd = ((pureWfoe9mRmb + wfoePlusPerm9mRmb) / 2) / m.fxUsdCny; // $22.78M
const bookedTax9mUsd = bookedTax9mExact / m.fxUsdCny;            // $30.32M
const residMid9mUsd = bookedTax9mUsd - midOp9mUsd;               // $7.54M
approx(pureWfoe9mRmb / m.fxUsdCny, 22.5, 0.1, "9M 2026 pure WFOE operating tax (USD)");
approx(midOp9mUsd, 22.8, 0.1, "9M 2026 central operating tax est. (USD)");
approx(bookedTax9mUsd, 30.3, 0.1, "9M 2026 booked tax (USD)");
approx(residMid9mUsd, 7.5, 0.1, "9M 2026 tax residual above est. operating tax (USD)");

// (b) Recompute Offshore Liquidity & WHT-Provisioned Transfer Capacity Bridge programmatically in USD
const offParentCashRmb = 175.993;
const offSubCashRmb = 1.842;
const offTimeDepRmb = 151.826;
const offStInvRmb = 148.379;
const offTotalRmb = offParentCashRmb + offSubCashRmb + offTimeDepRmb + offStInvRmb;
approx(offTotalRmb, 478.040, 0.01, "Audited FY2025 offshore liquid assets sum (RMB)");
const offTotalUsd = offTotalRmb / m.fxUsdCny;
const offPureCashUsd = (offParentCashRmb + offSubCashRmb) / m.fxUsdCny;
const offTimeDepUsd = offTimeDepRmb / m.fxUsdCny;
const offStInvUsd = offStInvRmb / m.fxUsdCny;
const dtlFy25NetUsd = (1300.0 * 0.90) / m.fxUsdCny;
const indefReinvUsd = 521.9 / m.fxUsdCny;
const capReturns2026Usd = 57.2 + 6.5 + 15.0; // $78.7M incl. full $15M authorization
const tier1NetUsd = offTotalUsd + dtlFy25NetUsd - capReturns2026Usd;
const tier1Coverage = tier1NetUsd / 75.0;
const ann9mNiUsd = (1250.5 * 4 / 3) / m.fxUsdCny;
const plannedPayoutPctOfNi = (75.0 / ann9mNiUsd) * 100;
const tier2MidUsd = residMid9mUsd * 10 * (4 / 3) * 0.90; // ~$90.4M net
const combinedMidUsd = tier1NetUsd + tier2MidUsd;        // ~$258.4M net

const fy25OpTaxPlusVaRmb = 101.171 - 130.0; // -28.829M (-2.0% of 1,408.7M EBT)
approx((fy25OpTaxPlusVaRmb / 1408.712) * 100, -2.05, 0.05, "FY2025 operating ETR before WHT");

approx(offTotalUsd, 71.6, 0.1, "Bridge Row 1: Audited offshore liquid assets (USD)");
approx(offPureCashUsd, 26.6, 0.1, "Bridge Row 1 component: cash & equivalents");
approx(offTimeDepUsd, 22.7, 0.1, "Bridge Row 1 component: time deposits");
approx(offStInvUsd, 22.2, 0.1, "Bridge Row 1 component: ST investments");
approx(dtlFy25NetUsd, 175.1, 0.1, "Bridge Row 2: FY2025 WHT-provisioned DTL capacity (net USD)");
approx(indefReinvUsd, 78.1, 0.1, "Indefinitely reinvested onshore earnings (USD)");
approx(tier1NetUsd, 168.0, 0.1, "Bridge Audited Entering-2027 Capacity (net USD)");
approx(tier1Coverage, 2.24, 0.02, "Bridge Audited Coverage of $75M/yr payouts");
approx(plannedPayoutPctOfNi, 30.0, 0.3, "$75M/yr planned payout % of annualized 9M 2026 NI");
approx(tier2MidUsd, 90.4, 0.5, "Bridge Assumed 2026 Additional WHT Capacity (net USD)");
approx(combinedMidUsd, 258.4, 0.6, "Bridge Assumed 2026 Running Total Entering 2027 (net USD)");

const bridgeHtml = html.slice(html.indexOf('id="offshore-cash-bridge"'), html.indexOf('id="regulation"'));
assert.ok(
  bridgeHtml.includes("Audited Baseline (FY2025 Filings Less 2026 Returns)") &&
  !html.includes("from audited FY2025 disclosures alone") &&
  !dossier.includes("from audited FY2025 disclosures alone") &&
  !html.includes("~$207M") &&
  !dossier.includes("~$207M") &&
  bridgeHtml.includes("100% of the jump to 7.2% ETR was $19.5M") &&
  dossier.includes("100% of the jump to `7.2%` ETR was `$19.5M`") &&
  bridgeHtml.includes("Assumed 2026 Running Total (Unaudited*)") &&
  bridgeHtml.includes("Assumed 2026 Running Total (Entering 2027E)") &&
  bridgeHtml.includes("$71.6M") &&
  bridgeHtml.includes("$26.6M") &&
  bridgeHtml.includes("$22.7M") &&
  bridgeHtml.includes("$22.2M") &&
  bridgeHtml.includes("+$175.1M") &&
  bridgeHtml.includes("$194.6M gross") &&
  bridgeHtml.includes("$168.0M") &&
  bridgeHtml.includes("2.24&times;") &&
  bridgeHtml.includes("+$90M") &&
  bridgeHtml.includes("~$258M"),
  "#offshore-cash-bridge (consolidated in Part 02) must match recomputed single-number USD Audited & Assumed 2026 Running Total values"
);
assert.ok(
  dossier.includes("Audited Baseline (FY2025 Filings Less 2026 Returns)") &&
  dossier.includes("Assumed 2026 Running Total (Entering 2027E)") &&
  dossier.includes("$168.0M") && dossier.includes("2.24×") && dossier.includes("+$90M") && dossier.includes("~$258M") && dossier.includes("$194.6M` gross"),
  "Dossier offshore bridge must stay synced with recomputed USD Audited & Assumed 2026 Running Total values"
);

// (c) Programmatic current vs. deferred tax reconciliation check in USD (Q3 2026 6-K balance sheet)
const dtlDeltaUsd = (199.730 - 169.701) / m.fxUsdCny; // +$4.49M
const dtaDeltaUsd = (86.474 - 33.337) / m.fxUsdCny;   // +$7.95M
const netDefTaxUsd = dtlDeltaUsd - dtaDeltaUsd;       // -$3.46M
const impliedCurrTaxUsd = bookedTax9mUsd - netDefTaxUsd; // ~$33.77M
approx(dtlDeltaUsd, 4.5, 0.1, "9M 2026 DTL delta (USD)");
approx(dtaDeltaUsd, 8.0, 0.1, "9M 2026 DTA delta (USD)");
approx(netDefTaxUsd, -3.5, 0.1, "9M 2026 net deferred tax benefit (USD)");
approx(impliedCurrTaxUsd, 33.8, 0.1, "9M 2026 face-implied current tax (USD)");
assert.ok(
  bridgeHtml.includes("+$4.5M") && bridgeHtml.includes("+$8.0M") && bridgeHtml.includes("&minus;$3.5M net deferred benefit") && bridgeHtml.includes("~$33.8M of current tax"),
  "#offshore-cash-bridge must disclose exact deferred vs. current tax reconciliation in USD"
);
assert.ok(
  dossier.includes("-$3.5M` net deferred benefit") && dossier.includes("~$33.8M` of current tax"),
  "Dossier must mirror exact deferred vs. current tax reconciliation in USD"
);

// (d) Terminology, SEC Rule 10b-18 safe-harbor accuracy & editorial cleanliness guards
assert.ok(!/repatriat/i.test(html) && !/repatriat/i.test(dossier), "The word 'repatriation' must not appear in index.html or dossier");
assert.ok(!/WHT-paid/i.test(html) && !/WHT-paid/i.test(dossier), "Imprecise 'WHT-paid' label must not appear in index.html or dossier");
assert.ok(
  html.includes("voluntary <strong>Rule 10b-18</strong> safe harbor") &&
  html.includes("steady, meaningful daily bid") &&
  !html.includes("acts as a <em>price floor</em>") &&
  dossier.includes("SEC Rule 10b-18 Safe Harbor") &&
  dossier.includes("steady, meaningful daily bid") &&
  !dossier.includes("acts as a *price floor*"),
  "Rule 10b-18 must be framed as a voluntary safe harbor with steady daily bid wording in both HTML and dossier"
);

// (e) Programmatic FY2025 20-F Cap Table, Pre-IPO VC separation, IPO 424B4 baseline & Yahoo Finance volume source
const ipo6VcOrd = 45302428 + 29796364 + 22824170 + 18211852 + 18090086 + 14362929;
const ipoTotalOrd = 270481206;
const fy25FoundersOrd = 82132500 + 21802125; // For Ring (Class B) + Global Running Lion (Class A)
const fy256VcOrd = 42391300 + 29448541 + 19428260 + 18211852 + 18350955 + 14362929;
const fy25TotalOrd = 276481206;
const fy25PublicOrd = fy25TotalOrd - fy25FoundersOrd - fy256VcOrd;
approx((ipo6VcOrd / ipoTotalOrd) * 100, 54.93, 0.05, "IPO 424B4 6-VC ownership %");
approx((fy25FoundersOrd / fy25TotalOrd) * 100, 37.59, 0.05, "FY2025 20-F Founders & Mgmt ownership %");
approx((fy256VcOrd / fy25TotalOrd) * 100, 51.43, 0.05, "FY2025 20-F 6-VC ownership %");
approx((fy25PublicOrd / fy25TotalOrd) * 100, 10.98, 0.05, "FY2025 20-F Public & Other ownership %");
approx(fy25FoundersOrd / 6e6, 17.32, 0.01, "FY2025 20-F Founders ADSs (M)");
approx(fy256VcOrd / 6e6, 23.70, 0.01, "FY2025 20-F 6-VC ADSs (M)");
approx(fy25PublicOrd / 6e6, 5.06, 0.01, "FY2025 20-F Public & Other ADSs (M)");

const dedupForm144Sales = 24277 + 100256 + 34067 + 90907; // 249,507 ADSs (~250k)
const hikeEvidenced = dedupForm144Sales + 591000;          // 840,507 ADSs (~841k)
const totalCombinedDelta = 1962002 + 1631213;              // 3,593,215 ADSs (~3.59M)
const unspecifiedDelta = 1962002 + (949306 - (24277 + 100256 + 34067)); // 2,752,708 ADSs
assert.equal(dedupForm144Sales, 249507, "De-duplicated Form 144 past-sales total must equal 249,507 ADSs");
assert.equal(hikeEvidenced, 840507, "HIKE directly evidenced completed sales + block must equal 840,507 ADSs");
assert.equal(hikeEvidenced + unspecifiedDelta, totalCombinedDelta, "Evidenced + unspecified reductions must sum exactly to 3,593,215 ADSs");

const volJul25Nov26 = 17683800; // Yahoo Finance consolidated daily volume, 357 trading days
approx((totalCombinedDelta / volJul25Nov26) * 100, 20.3, 0.1, "3.59M net reduction as % of Jul 2025-Nov 2026 volume");
approx(((totalCombinedDelta - 591000) / volJul25Nov26) * 100, 17.0, 0.1, "Ex-block net reduction as % of Jul 2025-Nov 2026 volume");

for (const banned of [
  "Documented Sold",
  "liquidated in 15–18 months",
  "already liquidated",
  "already sold <strong>3.59M",
  "sold by one fund",
  "completes the exact 1%",
  "explains why Yuanbao drifts lower",
  "~51% at the April",
  "ADSs-eq.",
  "Cl.A",
  "cause unspecified",
  "remaining VC concentration",
  "≤7.76M",
  "&le;7.76M",
  "Wtd-CF",
  "avg scen",
  "Q2 2026 dip is retained",
  "(balanced, non-causal)",
  "Yes—dividends",
  "trimmed Catastrophe",
  "held intact post-Q3",
  "not the 367.33M",
  "pre-Q3 2026 excess-cash target",
  "¥788.1M",
  "¥219.1M",
  "$172.7M",
  "4-Scenario Wtd",
  "Canonical anchor",
  "Non-Double-Counting",
  "already a listed independent distributor",
  "Default View",
  "Deeply de-rated",
  "Negative (negative EV)",
  "Matters Hugely",
  "Full Transparency",
  "Plain-English Basis",
  "own their own",
  "No original chart images are republished",
  "outlier offender",
  "Slapping a 10x",
  "2.0M-ADS IPO float",
  "IPO Float: 2.00M",
  "thin public float",
  "Strict Net Cash",
  "strict net cash",
  "Strict Cash",
  "Strict Alt",
  "$502.0M",
  "$510.1M",
  "$94.43",
  "$72.8M",
  "Tier 1",
  "Tier 2",
  "vs. 2.24",
  "The Rest Is Detail",
  "Bear Ops",
  "Base Ops",
  "Bull Ops",
  "Direct Profit",
  "Direct profit",
  "direct profit",
  ", not guidance",
  "$186.7M current-cash-only",
  "incl. non-controlling interests",
  "pending FY2026 20-F Note 8 confirmation",
  "3,649.5M ord.",
  "288.5M ord.",
  "EV / EBITDA",
  "EV / Free Cash Flow",
  "skip the open and final 30 minutes",
  "your active case",
  "2-Scenario vs. 4-Scenario",
  "hover Base"
]) {
  assert.ok(!html.includes(banned) && !dossier.includes(banned) && !dataCode.includes(banned) && !appCode.includes(banned), `Forbidden, chat-reply, changelog, or stale phrasing must not appear: ${banned}`);
}
assert.ok(html.includes("$172.8M") && dossier.includes("$172.8M") && !html.includes('<td class="num">*</td>'), "FY2023 Top 3 customer concentration total must equal exact rounded USD sum $172.8M and concentration Share cells must not contain '*'");
assert.ok(
  html.includes('id="vc-overhang"') &&
  html.includes("Who Owns Yuanbao?") &&
  html.includes("37.6%") && html.includes("51.4%") && html.includes("11.0%") &&
  html.includes("17.32M") && html.includes("23.70M") && html.includes("5.06M") &&
  html.includes("1.84M") && html.includes("6.60M") && html.includes("21.84M") && html.includes("21.16M") &&
  html.includes("54.9%") && html.includes("17.68M") && html.includes("Yahoo Finance consolidated reported daily volume") &&
  html.includes("no Qiming Form 144 on EDGAR") && html.includes("233k") &&
  dossier.includes("37.6%") && dossier.includes("51.4%") && dossier.includes("11.0%") &&
  dossier.includes("17.32M") && dossier.includes("23.70M") && dossier.includes("5.06M") &&
  dossier.includes("1.84M") && dossier.includes("6.60M") && dossier.includes("21.84M") && dossier.includes("21.16M") &&
  dossier.includes("54.9%") && dossier.includes("17.68M") && dossier.includes("Yahoo Finance consolidated reported daily volume") &&
  dossier.includes("no Qiming Form 144 on EDGAR"),
  "Option 1 Ownership Bar, compact 4-row Pre-IPO VC table, Yahoo Finance volume source, and conditional Qiming note must be synced"
);

console.log("ALL VERIFICATION CHECKS PASSED:");
console.log(`  Entry: $${m.priceUsd.toFixed(2)}/ADS (${m.marketPriceDate} close) | Spot FX: ${m.fxUsdCny} CNY/USD`);
console.log(`  Bear (60% cash): $${bear.tvUsd.toFixed(2)} (+${(bear.irr * 100).toFixed(1)}% IRR, ${bear.moic.toFixed(2)}x)`);
console.log(`  Base (80% cash): $${base.tvUsd.toFixed(2)} (+${(base.irr * 100).toFixed(1)}% IRR [${basePriceOnlyCagr.toFixed(1)}% price + ${baseDivPts.toFixed(1)} pts divs], ${base.moic.toFixed(2)}x)`);
console.log(`  Bull (85% cash): $${bull.tvUsd.toFixed(2)} (+${(bull.irr * 100).toFixed(1)}% IRR, ${bull.moic.toFixed(2)}x)`);
console.log(`  4-Scenario: +${wtdCfIrr.toFixed(1)}%/yr | ${expMoic.toFixed(2)}x Return (+${annExpMoic.toFixed(1)}% 5Y equiv) | +${avgScenIrr.toFixed(1)}% Avg Scen IRR | ${asymRatio.toFixed(2)}x Asym`);
console.log(`  2-Scenario Sandbox Default: +${(base.expIrr * 100).toFixed(1)}% (${base.expMoic.toFixed(2)}x)`);
console.log(`  Base 0.0x No-Re-Rating: $${baseZero.tvUsd.toFixed(2)} (+${(baseZero.irr * 100).toFixed(1)}% IRR)`);
console.log(`  Offshore Bridge (USD): Audited = $${tier1NetUsd.toFixed(1)}M (${tier1Coverage.toFixed(2)}x) | Assumed 2026 Running Total = ~$${combinedMidUsd.toFixed(0)}M | Face Def Tax = ${netDefTaxUsd.toFixed(1)}M USD (Implied Curr Tax = $${impliedCurrTaxUsd.toFixed(1)}M)`);
console.log(`  20,000 Monte-Carlo slider samples: 100% finite | 52 regulatory reading cards (32/3/9/8): 100% sourced | ${Object.keys(YB.glossary).length} glossary terms.`);
