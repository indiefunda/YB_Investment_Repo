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
// Expose pure functions from app.js by stubbing document.addEventListener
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

// 1. Verify exact preset outputs (v8 post-Q3 2026 / enacted R&D super-deduction)
const bear = solveScenario({ ...YB.presets.bear, catProb: 10 });
const base = solveScenario({ ...YB.presets.base, catProb: 10 });
const bull = solveScenario({ ...YB.presets.bull, catProb: 10 });

approx(bear.tvUsd, 50.47, 0.01, "Bear TV");
approx(bear.cumDivs, 5.59, 0.01, "Bear Divs");
approx(bear.moic, 4.25, 0.01, "Bear MOIC");
approx(bear.irr * 100, 36.2, 0.1, "Bear IRR");
approx(bear.y5Nopat, 220.0, 0.1, "Bear NOPAT");
approx(bear.y5Cash, 1526, 1, "Bear Cash");

approx(base.tvUsd, 96.44, 0.01, "Base TV");
approx(base.cumDivs, 9.96, 0.01, "Base Divs");
approx(base.moic, 8.07, 0.01, "Base MOIC");
approx(base.irr * 100, 56.5, 0.1, "Base IRR");
approx(base.y5Nopat, 377.0, 0.1, "Base NOPAT");
approx(base.y5Cash, 1765, 1, "Base Cash");

approx(bull.tvUsd, 158.30, 0.01, "Bull TV");
approx(bull.cumDivs, 14.71, 0.01, "Bull Divs");
approx(bull.moic, 13.13, 0.01, "Bull MOIC");
approx(bull.irr * 100, 73.8, 0.1, "Bull IRR");
approx(bull.y5Nopat, 517.5, 0.1, "Bull NOPAT");
approx(bull.y5Cash, 1936, 1, "Bull Cash");

// 2. Verify 4-state metrics and 2-state sandbox default (10/23/47/20 weights)
const m = YB.meta;
assert.equal(m.salesToCap, 40.0, "salesToCap must match Fixed Assumptions table");
assert.equal(m.netIntYield, 0.015, "netIntYield must match Fixed Assumptions table");
const catRecUsd = (0.75 * m.offshoreCashTcatUsd) / m.dilutedAdsM;
approx(catRecUsd, 1.13, 0.01, "Catastrophe offshore recovery");
const catCfs = [-m.priceUsd, m.catDiv1, m.catDiv2, catRecUsd, 0, 0];
const catMoic = (m.catDiv1 + m.catDiv2 + catRecUsd) / m.priceUsd;
const catIrr = computeIrr([-m.priceUsd, m.catDiv1, m.catDiv2, catRecUsd]);
approx(catMoic, 0.26, 0.01, "Cat MOIC");
approx(catIrr * 100, -46.1, 0.1, "Cat IRR");

const wtdCfs = [0, 1, 2, 3, 4, 5].map(
  i => 0.10 * catCfs[i] + 0.23 * bear.cfs[i] + 0.47 * base.cfs[i] + 0.20 * bull.cfs[i]
);
const wtdCfIrr = computeIrr(wtdCfs) * 100;
const expMoic = 0.10 * catMoic + 0.23 * bear.moic + 0.47 * base.moic + 0.20 * bull.moic;
const avgScenIrr = (0.10 * catIrr + 0.23 * bear.irr + 0.47 * base.irr + 0.20 * bull.irr) * 100;
const annExpMoic = (Math.pow(expMoic, 1 / 5) - 1) * 100;

approx(wtdCfIrr, 53.7, 0.1, "4-State Wtd-CF IRR");
approx(expMoic, 7.42, 0.01, "4-State Exp MOIC");
approx(avgScenIrr, 45.0, 0.1, "4-State Avg Scenario IRR");
approx(annExpMoic, 49.3, 0.1, "4-State Ann Exp MOIC");

approx(base.expIrr * 100, 53.2, 0.1, "2-State Sandbox Wtd-CF IRR");
approx(base.expMoic, 7.29, 0.01, "2-State Sandbox MOIC");

// 3. Verify all 12 cells of the 4x3 Exit Multiple Matrix + 0.0x and 0.5x no-re-rating
const expectedGrid = {
  bear: { 1.0: [24.72, 20.2], 6.5: [50.47, 36.2], 9.0: [62.14, 41.5], 12.0: [76.13, 46.9] },
  base: { 1.0: [32.22, 30.4], 6.5: [76.44, 50.3], 9.0: [96.44, 56.5], 12.0: [120.42, 62.8] },
  bull: { 1.0: [37.44, 38.1], 6.5: [97.99, 60.1], 9.0: [125.42, 66.9], 12.0: [158.30, 73.8] }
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
approx(baseZero.tvUsd, 24.09, 0.01, "Base @ 0.0x TV");
approx(baseZero.irr * 100, 24.9, 0.1, "Base @ 0.0x IRR");

const baseHalf = solveScenario({ ...YB.presets.base, exitMult: 0.5, catProb: 10 });
approx(baseHalf.tvUsd, 28.16, 0.01, "Base @ 0.5x TV");
approx(baseHalf.irr * 100, 27.8, 0.1, "Base @ 0.5x IRR");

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
assert.ok(html.includes("$96.44") && html.includes("+53.7%"), "The Dec 18 close recalculation must appear in index.html");
assert.ok(dossier.includes("$96.44") && dossier.includes("+53.7%") && !dossier.includes("Ten Don'ts #10"), "Dossier must be synced to the Dec 18 close and cleaned of invented clause IDs");
assert.ok(html.includes("金办发〔2026〕88号") && dossier.includes("金办发〔2026〕88号"), "Official P&C Decree 88号 must appear in both index.html and dossier");
assert.ok(html.includes("Five Official Documents, Two Media Reports") && dossier.includes("Five Official Documents, Two Media Reports"), "The regulation section must lead with an exact, simple inventory");
assert.ok(html.includes("Part 01 &bull; Meet the Company") && html.includes("Part 01B &bull; Chinese Insurance Industry"), "The industry chapter must not duplicate Part 01");
assert.ok(html.includes('<a href="#industry">Industry</a>') && html.includes('<section class="chapter" id="industry">'), "The industry section must have a working navigation link");
assert.ok(html.includes("What are the “52 entries”?") && dossier.includes("The “52 entries” are reading cards, not 52 separate rules"), "52 entries must be explained as reading cards, not 52 separate rules");
assert.ok(htmlText.includes("The official rulebook: five documents at a glance") && htmlText.includes("Four P&amp;C insurer documents from the NFRA."), "The five-document count and the one-law/four-P&C split must be explicit");
assert.ok(html.includes("four official NFRA P&amp;C documents") && !html.includes("3 official NFRA P&amp;C rules"), "The explorer must not imply three NFRA documents when there are four");
assert.ok(html.includes("Official NFRA P&amp;C Rules (2025–26)") && !html.includes("Official P&amp;C Rules + Reported Draft"), "The impact matrix must keep official P&C rules separate from press reports");
assert.ok(appCode.includes('switching to "All Cards"'), "Explorer empty-state copy must match the cards terminology");
assert.ok(!html.includes("Official Final Law") && !dossier.includes("Official Final Law"), "Departmental notices must not be labelled as statutes");
assert.ok(html.includes("mandatory reading time (Art. 5)") && html.includes("brands (Art. 24)"), "The online-marketing row must attribute timers to Art. 5 and brand separation to Art. 24");
assert.ok(!html.includes("jump-page timers and platform responsibilities"), "The imprecise jump-page timer shorthand must be replaced");
assert.ok(html.includes("Not named in the Nov memo. Earlier Zhejiang NFRA fine") && !html.includes("June 3, 2026 AntSure fine"), "The AntSure fine must not be presented as part of the Nov 2026 memo");
assert.ok(html.includes("Issued Sept 30, 2025") && YB.glossary.rule36.text.includes("Issued September 30, 2025"), "The 36号 issue date must be exact in the table and glossary");
assert.ok(YB.regulations.some(r => r.id.includes("Expense Allocation Notice") && !r.summary.includes("not Article 88 or 88 rules")), "the 88号 card must drop the 'not Article 88 or 88 rules' AI-ism");
assert.ok(html.includes('data-layer="pc_official"') && html.includes('data-layer="press"'), "Explorer must provide evidence-group filters");

const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
const jsonMatch = html.match(/<!-- valuation-summary-json (\{.*?\}) -->/);
assert.ok(jsonMatch, "valuation-summary-json comment must exist");
const summaryJson = JSON.parse(jsonMatch[1]);
assert.equal(summaryJson.base_price_usd, 96.44, "summary JSON base_price_usd");
assert.equal(summaryJson.bear_price_usd, 50.47, "summary JSON bear_price_usd");
assert.equal(summaryJson.bull_price_usd, 158.30, "summary JSON bull_price_usd");
assert.equal(summaryJson.wtd_cf_irr_pct, 53.7, "summary JSON wtd_cf_irr_pct");
assert.equal(summaryJson.avg_scenario_irr_pct, 45.0, "summary JSON avg_scenario_irr_pct");
assert.equal(summaryJson.catastrophe_recovery_usd, 1.13, "summary JSON catastrophe_recovery_usd");
assert.equal(summaryJson.catastrophe_total_return_pct, -74.4, "summary JSON catastrophe_total_return_pct");
assert.equal(summaryJson.catastrophe_irr_pct, -46.1, "summary JSON catastrophe_irr_pct");
assert.equal(summaryJson.asymmetry_ratio, 87.34, "summary JSON asymmetry_ratio");
assert.equal(summaryJson.current_price_usd, 13.18, "summary JSON current_price_usd");
assert.equal(summaryJson.market_price_date, "2026-12-18", "summary JSON market_price_date");
assert.equal(YB.meta.valuationDate, summaryJson.valuation_date, "data.js valuationDate must match summary JSON valuation_date");
assert.equal(YB.meta.marketPriceDate, summaryJson.market_price_date, "data.js marketPriceDate must match summary JSON market_price_date");
assert.equal(summaryJson.current_price_original, YB.meta.priceUsd, "summary JSON original price must match meta");
assert.equal(summaryJson.current_price_usd, YB.meta.priceUsd, "summary JSON USD price must match meta");
assert.equal(summaryJson.current_price_usd, 13.18, "Latest close must be the Dec 18, 2026 $13.18 regular-session close");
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
for (const stale of ["$12.77", "$96.45", "+57.6%", "8.33x", "7.66x", "54.8%", "$603.6M", "2.59×", "4.57×", "$76.45", "$98.00", "Dec 16, 2026 close"]) {
  assert.ok(!html.includes(stale), `Stale pre-recalculation value remains in HTML: ${stale}`);
}
assert.ok(html.includes("HK$7.815") && dossier.includes("HK$7.815"), "ZhongAn comparison must use the Dec 18, 2026 HK$7.815 close");
assert.ok(!html.includes("HK$7.95") && !dossier.includes("HK$7.95"), "Stale ZhongAn Dec 16 quote must be removed from both copies");

const ebitCells = [...html.matchAll(/class="num ebit-cell" style="--bar:([0-9.]+)%;--heat:([0-9.]+);">.*?<strong class="ebit-pct">([0-9.]+)%<\/strong>/g)];
assert.equal(ebitCells.length, 7, "EBIT margin heat row must have seven cells");
for (const [, bar, heat, pct] of ebitCells) {
  approx(Number(bar), Number(pct) * 2.5, 0.001, `EBIT bar width for ${pct}%`);
  approx(Number(heat), Number(pct) * 0.004, 0.00001, `EBIT heat tint for ${pct}%`);
}

// 7. Industry context and peer benchmark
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
assert.ok(html.includes("No original chart images are republished") && html.includes("Tsinghua PBCSF &amp; Yuanbao, 2025 China Internet Insurance Consumer Insight Report"), "Industry charts must attribute the report and avoid republishing original chart images");
assert.ok(html.includes("Already taking share in a crowded market") && !html.includes("Not a blank map") && !html.includes("uncontested white space"), "Industry competition heading must be direct and jargon-free");
assert.ok(html.includes("Waterdrop was founded in 2016—three years before Yuanbao") && !html.includes("That is evidence it can win share"), "Competition paragraph must give Waterdrop's earlier founding and drop the editorial qualifier");
assert.ok(html.includes("share of buyers naming the channel") && html.includes("not market share") && html.includes("multiple answers allowed"), "Channel chart must explain that overlapping multi-response percentages are not market share");
assert.ok(!html.includes("2. Intermediaries win new online purchases"), "Channel chart headline must not imply exclusive market share");
assert.ok(html.includes("What the 2025 report shows: six charts") && html.includes("RMB 702.8B in 2025E"), "Industry section must lead with the 2025 report's published figures");
assert.ok(html.includes("survey n=4,054") && html.includes("co-authored with Yuanbao"), "2025 evidence must disclose its survey basis and conflict");
assert.ok(!html.includes("This is medium-term potential, not a current-quarter catalyst."), "The repetitive valuation/caveat paragraph must be removed");
assert.ok(html.includes("17.3% six-year CAGR") && html.includes("largest independent distributor and second-largest overall distributor"), "Industry thesis key growth and competitive proof points must appear");

// Peer benchmark (WDH canonical Dec 18, 2026 @ $13.18)
assert.ok(html.includes('id="peer-benchmark"'), "The detailed YB-vs-WDH peer benchmark must be present");
const wdhTabIdx = html.indexOf('id="tab-wdh"');
const benchmarkIdx = html.indexOf('id="peer-benchmark"');
const huizTabIdx = html.indexOf('id="tab-huiz"');
assert.ok(wdhTabIdx > -1 && benchmarkIdx > wdhTabIdx && benchmarkIdx < huizTabIdx, "#peer-benchmark must be nested inside #tab-wdh so it only shows when Waterdrop is selected");
assert.ok(/id="tabbtn-wdh"[^>]*class="tab-btn active"|class="tab-btn active"[^>]*id="tabbtn-wdh"/.test(html), "Waterdrop tab must be active by default");
assert.ok(html.includes('id="wdhSmRevChart"') && html.includes('id="wdhCostStackChart"'), "Waterdrop comparison Chart.js canvases must be present");
assert.ok(YB.wdhCompare && YB.wdhCompare.quarters.length === 5, "YB_DATA.wdhCompare must hold 5 quarters");
assert.ok(!html.includes("$381.0M short-term loans") && !html.includes("$20.6M lease liabilities"), "Currency unit typo ($381.0M/$20.6M instead of RMB) must be fixed");
assert.ok(html.includes("RMB 381.0M ($56.8M)") && html.includes("RMB 20.6M ($3.1M)"), "WDH debt note must show RMB and USD equivalents");
assert.ok(html.includes("364.95M") && html.includes("3,649.5M ord."), "Peer table must use WDH Q3 2026 diluted ADSs, not the Q2 2026 count");
assert.ok(!html.includes("$367.3M") && !html.includes("$189.8M"), "Stale WDH Q2 2026 diluted market cap / EV must not remain in peer tables");
assert.ok(html.includes("2.68×") && html.includes("4.66×") && html.includes("43% cheaper"), "Peer GAAP P/E comparison must use canonical Dec 18, 2026 $13.18 close");
assert.ok(html.includes("0.29×") && html.includes("3.05× current-cash-only") && html.includes("0.57×"), "Peer EV/EBITDA and EV/FCF must use corrected WDH diluted shares");
assert.ok(!html.includes("compressing GAAP net profit") && html.includes("Operating profit still rose +20.8%"), "Waterdrop net-profit wording must not attribute the GAAP decline to S&M");
assert.ok(!html.includes("thicker trading liquidity"), "Unsupported WDH liquidity claim must not remain");

// 8. Handoff Spec Automated Checks (Section 9)
// (1) Zero Oscar Health
assert.ok(!/oscar|oscr/i.test(html) && !/oscar|oscr/i.test(dossier), "Oscar Health must be removed from index.html and dossier");
// (2) US Insurtechs Q3 2026 & NOT inside .two-col
assert.ok(html.includes("-$43.7M") && html.includes("18.6%") && html.includes("9M: 6.2%") && html.includes("LMND-Shareholder-Letter-Q3-2026.pdf") && html.includes("maxq32026-earningsreleasex.htm"), "US Insurtech Q3 2026 figures and source links for LMND, EVER, MAX must appear");
const usInsIdx = html.indexOf("Cash &amp; <span class=\"glossary-term\" tabindex=\"0\" data-term=\"sbc\">SBC</span> Discipline vs. U.S. Insurtechs");
assert.ok(usInsIdx > -1, "US Insurtech table heading must exist");
const beforeUsIns = html.slice(Math.max(0, usInsIdx - 3000), usInsIdx);
assert.ok(!beforeUsIns.includes('class="two-col"'), "US Insurtech table must NOT be nested inside .two-col");
// (3) Glossary Tooltips Present
assert.ok(YB.glossary && Object.keys(YB.glossary).length === 38, "YB.glossary must contain 38 plain-English entries");
assert.ok(appCode.includes("initGlossaryTooltips"), "app.js must define initGlossaryTooltips");
assert.ok(html.includes('data-term="etr"') && html.includes('data-term="eit"'), "index.html must wrap ETR/EIT in glossary tooltips");
for (const key of ["nfra","pc","nonauto","mkt2026","rule36","rule68","rule9","rule88","doccode","pressdraft","pressmemo","tendonts","eightministries"]) {
  assert.ok(YB.glossary[key], `Missing regulatory glossary entry: ${key}`);
  assert.ok(html.includes(`data-term="${key}"`), `Regulatory term ${key} must be bound in the page`);
}
const boundTerms = [...new Set([...html.matchAll(/data-term="([^"]+)"/g)].map(m => m[1]))];
assert.equal(boundTerms.length, Object.keys(YB.glossary).length, "Every glossary entry must be bound to at least one term");
assert.ok(boundTerms.every(k => YB.glossary[k]), "No glossary binding may point to an unknown entry");
// (4) Sina Black Cat Links Verified
assert.ok(html.includes("couid=1851973114") && html.includes("couid=6210090912"), "index.html must link to verified Yuanbao and Waterdrop Insurance Mall Black Cat profiles");
assert.ok(dossier.includes("couid=1851973114") && dossier.includes("couid=6210090912"), "dossier must link to verified Yuanbao and Waterdrop Insurance Mall Black Cat profiles");
assert.ok(!html.includes("tousu.sina.com.cn/index/search/") && !dossier.includes("tousu.sina.com.cn/index/search/"), "Unverified Black Cat keyword searches must be removed; keep only direct verified profiles");
assert.ok(YB.regulations.every(r => !r.ybDetail.startsWith("Author take:")), "Regulatory cards must not repeat 'Author take:' after the rendered author-assessment label");
assert.ok(!dossier.includes("Author take:"), "Dossier must not repeat the redundant Author take prefix");
// (5) ZhongAn Comparison Tab Complete
assert.ok(YB.zaCompare && YB.zaCompare.periods.length === 3, "YB.zaCompare must exist in data.js");
const zaTabIdx = html.indexOf('id="tab-za"');
const zaGrowthIdx = html.indexOf('id="zaGrowthChart"');
const zaMarginIdx = html.indexOf('id="zaMarginChart"');
assert.ok(zaTabIdx > -1 && zaGrowthIdx > zaTabIdx && zaMarginIdx > zaTabIdx, "zaGrowthChart and zaMarginChart must be inside #tab-za");
assert.ok(html.includes("hkexnews.hk/listedco/listconews/sehk/2026/0907/2026090701085.pdf"), "ZhongAn HKEXnews H1 2026 PDF must be linked");
// (6) Dossier Sync Guards
assert.ok(dossier.includes("364.95M") && dossier.includes("zero consumer/credit loans") && !/zero loans(?!\/)/i.test(dossier), "dossier must include 364.95M, 'zero consumer/credit loans', and no bare 'zero loans'");
assert.ok(dossier.includes("539.377M") && dossier.includes("630.443M") && dossier.includes("Peer Benchmark A") && dossier.includes("Peer Benchmark B"), "dossier must mirror WDH restatement footnote plus both WDH and ZhongAn tables");
// (7) Footer Cleanliness
assert.ok(!html.includes("Primary &amp; Secondary Sources Cited:") && !html.includes("Primary & Secondary Sources Cited:"), "Bloated footer source wall must be removed");
assert.ok(!html.includes("Chart 1 uses those consistent lines"), "Dead 'Chart 1' reference must be removed");
// (8) Date Hygiene Guard (no bare undated phrases in prose)
const bareDateMatches = html.match(/\b(in July|on Dec 17|post-Sept 30|Q3 EBIT)\b(?!,? 202[0-9]|–November 2026)/g) || [];
assert.equal(bareDateMatches.length, 0, `Undated prose phrases found in index.html: ${bareDateMatches.join(", ")}`);
// (9) HTTPS Link Integrity
const httpExternalLinks = [...html.matchAll(/href="(http:\/\/[^"]+)"/g)].map(m => m[1]);
assert.equal(httpExternalLinks.length, 0, `Insecure http:// external links found: ${httpExternalLinks.join(", ")}`);

assert.ok(html.includes("fgk.chinatax.gov.cn") && html.includes("ird.gov.hk") && html.includes("oecd.org"), "Primary tax source links must appear in index.html");
assert.ok(html.includes("Cloudflare Web Analytics"), "Cloudflare Web Analytics disclosure must appear in index.html");
assert.ok(!/netlify/i.test(readme) && !/netlify/i.test(dossier) && !/netlify/i.test(html), "No Netlify references should remain in README, dossier, or index.html");

// 10. Dec 21 independent review regression guards
const divOpens = (html.replace(/<!--[\s\S]*?-->/g, "").match(/<div\b/g) || []).length;
const divCloses = (html.replace(/<!--[\s\S]*?-->/g, "").match(/<\/div>/g) || []).length;
assert.equal(divOpens, divCloses, `Unbalanced <div> tags in index.html: ${divOpens} opens vs ${divCloses} closes`);
const regSec = html.slice(html.indexOf('id="regulation"'), html.indexOf('id="reality"'));
const regWideOpen = regSec.indexOf('<div class="wide-wrap">');
const regMatrix = regSec.indexOf("How the 2026 Rules Hit Each Player Differently");
const regExplorer = regSec.indexOf('id="regList"');
assert.ok(regWideOpen > -1 && regMatrix > regWideOpen && regExplorer > regMatrix, "Part 03 matrix and 52-card explorer must remain inside .wide-wrap");
assert.ok(!html.includes("$187.3M") && html.includes("giving $194.6M EV"), "Stale Dec 17 WDH current-cash-only EV ($187.3M) must be updated to $194.6M");
const recalcSlice = appCode.slice(appCode.indexOf("function initValuationSandbox()"));
assert.ok(!recalcSlice.includes("0.10 * catMoic + 0.23 * pBear.moic"), "payoffChart live recalc must dynamically reweight using catVal slider, not hardcoded 0.10");
assert.ok(!/labels:\s*\[[^\]]*\\n/.test(appCode), "Chart.js labels must use string arrays instead of literal \\n newlines");
assert.ok(!/<summary>(?!<span>)[^<]*<span class="glossary-term"/.test(html), "Accordion <summary> with inline glossary term must wrap text in a single span to prevent flex gap splitting");
assert.ok(!/online-marketing law/i.test(html) && !/online-marketing law/i.test(appCode) && !/online-marketing law/i.test(dossier), "Leftover 'online-marketing law' phrasing must be standardized to 'online-marketing rule'");
assert.ok(!html.includes("Not Law"), "Press-Only filter button must not use 'Not Law'");
assert.ok(!html.includes("founded in 2020"), "Founding year must align with 2019 incorporation / March 2020 launch");
assert.ok(html.includes("SEC Rule 10b-18") && dossier.includes("SEC Rule 10b-18") && html.includes("final 30 minutes"), "Rule 10b-18 buyback-pace note must be synced in index.html and dossier");
assert.ok(html.includes('id="offshore-cash-bridge"') && html.includes("~$254M–$264M") && dossier.includes("~$254M–$264M"), "Year-End 2026E Offshore & WHT-Paid Cash Bridge must be synced in index.html and dossier");

console.log("ALL VERIFICATION CHECKS PASSED:");
console.log(`  Bear: $${bear.tvUsd.toFixed(2)} (+${(bear.irr * 100).toFixed(1)}% IRR, ${bear.moic.toFixed(2)}x)`);
console.log(`  Base: $${base.tvUsd.toFixed(2)} (+${(base.irr * 100).toFixed(1)}% IRR, ${base.moic.toFixed(2)}x)`);
console.log(`  Bull: $${bull.tvUsd.toFixed(2)} (+${(bull.irr * 100).toFixed(1)}% IRR, ${bull.moic.toFixed(2)}x)`);
console.log(`  4-State: +${wtdCfIrr.toFixed(1)}% Wtd-CF IRR | ${expMoic.toFixed(2)}x Exp MOIC (+${annExpMoic.toFixed(1)}% 5Y ann) | +${avgScenIrr.toFixed(1)}% Avg Scen IRR`);
console.log(`  2-State Sandbox Default: +${(base.expIrr * 100).toFixed(1)}% (${base.expMoic.toFixed(2)}x)`);
console.log(`  Base 0.0x No-Re-Rating: $${baseZero.tvUsd.toFixed(2)} (+${(baseZero.irr * 100).toFixed(1)}% IRR)`);
console.log(`  20,000 Monte-Carlo slider samples: 100% finite | 52 regulatory reading cards (32/3/9/8): 100% sourced | ${Object.keys(YB.glossary).length} glossary terms.`);
