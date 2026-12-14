/* ==========================================================================
   YUANBAO (NASDAQ: YB) — Interactive Engine (app.js)
   - Reading progress bar & active navigation highlight
   - 57-rule Article-by-Article Regulatory Explorer (Layer, Impact, Search)
   - Competitor Earnings Call Tab Switcher
   - Live 2031 Protocol V6 Valuation Sandbox (Exact Dated Cash-Flow IRR Solver)
   - Chart.js Visualizations (Quarterly Trajectory + 2031 Payoff Distribution)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initProgressAndNav();
  initRegExplorer();
  initTabs();
  initCharts();
  initValuationSandbox();
});

/* 1. Reading Progress Bar & Active Section Highlight */
function initProgressAndNav() {
  const fill = document.getElementById("progressFill");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    if (fill) fill.style.width = pct.toFixed(1) + "%";

    let current = sections[0];
    const scrollPos = window.scrollY + 140;
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) current = sec;
    }
    navLinks.forEach(a => {
      a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* 2. Article-by-Article Regulatory Explorer */
function initRegExplorer() {
  const listEl = document.getElementById("regList");
  const countEl = document.getElementById("regCount");
  const searchEl = document.getElementById("regSearch");
  if (!listEl || !window.YB_DATA) return;

  let activeLayer = "all";
  let activeImpact = "all";
  let query = "";

  const layerBtns = document.querySelectorAll("[data-layer]");
  const impactBtns = document.querySelectorAll("[data-impact]");

  layerBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      layerBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeLayer = btn.dataset.layer;
      render();
    });
  });

  impactBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      impactBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeImpact = btn.dataset.impact;
      render();
    });
  });

  if (searchEl) {
    searchEl.addEventListener("input", e => {
      query = e.target.value.trim().toLowerCase();
      render();
    });
  }

  function badgeClass(impact) {
    if (impact === "high") return "badge-high";
    if (impact === "neg") return "badge-neg";
    if (impact === "pos") return "badge-pos";
    return "badge-mix";
  }

  function render() {
    const items = window.YB_DATA.regulations.filter(r => {
      if (activeLayer !== "all" && r.layer !== activeLayer) return false;
      if (activeImpact !== "all" && r.impact !== activeImpact) return false;
      if (query) {
        const hay = `${r.id} ${r.layerName} ${r.rule} ${r.summary} ${r.ybDetail} ${r.players.join(" ")}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = `Showing ${items.length} of ${window.YB_DATA.regulations.length} rule entries (covering all 39 Sept 30 Articles + 10 NFRA Draft Items + 8 Nov 25 Enforcement Practices)`;
    }

    if (items.length === 0) {
      listEl.innerHTML = `<div class="reg-item"><p class="reg-impact">No rules match your current filter. Try clearing the search box or switching to "All Layers".</p></div>`;
      return;
    }

    listEl.innerHTML = items.map(r => `
      <article class="reg-item">
        <div class="reg-item-top">
          <div>
            <span class="reg-id">${r.id}</span>
            <span class="badge badge-neu" style="margin-left:0.4rem;">${r.layerName}</span>
            <span style="font-size:0.74rem; color:#686872; margin-left:0.45rem;">${r.status}</span>
          </div>
          <span class="badge ${badgeClass(r.impact)}">${r.impactLabel}</span>
        </div>
        <h5 class="reg-rule">${r.rule}</h5>
        <p class="reg-impact"><strong>The Rule:</strong> ${r.summary}</p>
        <p class="reg-impact" style="margin-top:0.35rem;"><strong>Impartial Reality for Yuanbao:</strong> ${r.ybDetail}</p>
        <div class="reg-players">
          ${r.players.map(p => `<span class="player-chip">${p}</span>`).join("")}
        </div>
      </article>
    `).join("");
  }

  render();
}

/* 3. Competitor Tabs */
function initTabs() {
  const btns = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      btns.forEach(b => b.classList.toggle("active", b === btn));
      panels.forEach(p => p.classList.toggle("active", p.id === target));
    });
  });
}

/* 4. Chart.js Visualizations */
let payoffChartInstance = null;

function initCharts() {
  if (typeof Chart === "undefined" || !window.YB_DATA) return;

  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = "#475569";

  // Chart A: Quarterly Revenue, S&M, Net Income (RMB Millions)
  const qCtx = document.getElementById("quarterlyChart");
  if (qCtx) {
    const qs = window.YB_DATA.quarters;
    new Chart(qCtx, {
      type: "bar",
      data: {
        labels: qs.map(x => x.q),
        datasets: [
          {
            label: "System Services (RMB M)",
            data: qs.map(x => x.sys),
            backgroundColor: "#2563EB",
            borderRadius: 3,
            stack: "rev",
            order: 2
          },
          {
            label: "Insurance Distribution (RMB M)",
            data: qs.map(x => x.dist),
            backgroundColor: "#93C5FD",
            borderRadius: 3,
            stack: "rev",
            order: 2
          },
          {
            label: "New Ad Services (RMB M)",
            data: qs.map(x => x.ads),
            backgroundColor: "#F59E0B",
            borderRadius: 3,
            stack: "rev",
            order: 2
          },
          {
            type: "line",
            label: "GAAP Net Income (RMB M)",
            data: qs.map(x => x.ni),
            borderColor: "#059669",
            backgroundColor: "#059669",
            borderWidth: 2.5,
            pointRadius: 3.5,
            tension: 0.25,
            order: 1
          },
          {
            type: "line",
            label: "Sales & Marketing Spend (RMB M)",
            data: qs.map(x => x.sm),
            borderColor: "#DC2626",
            backgroundColor: "#DC2626",
            borderDash: [5, 4],
            borderWidth: 2,
            pointRadius: 3,
            tension: 0.25,
            order: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, padding: 14, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.dataset.label}: RMB ${ctx.parsed.y.toFixed(1)}M`
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `¥${v}M` }
          }
        }
      }
    });
  }

  // Chart B: 2031 Scenario Proceeds on $10,000 Invested Today
  const pCtx = document.getElementById("payoffChart");
  if (pCtx) {
    payoffChartInstance = new Chart(pCtx, {
      type: "bar",
      data: {
        labels: [
          "Catastrophe\n(Yr 3, 12%)",
          "Bear\n(Yr 5, 23%)",
          "Expected\n(100% Wtd)",
          "Base\n(Yr 5, 45%)",
          "Bull\n(Yr 5, 20%)"
        ],
        datasets: [{
          label: "Cumulative USD Proceeds on $10,000 Invested at $12.10",
          data: [2637, 42859, 73596, 81517, 133696],
          backgroundColor: [
            "#DC2626",
            "#64748B",
            "#4F46E5",
            "#2563EB",
            "#059669"
          ],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const v = ctx.parsed.y;
                return `$${Math.round(v).toLocaleString()} (${(v / 10000).toFixed(2)}x MOIC)`;
              }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 } } },
          y: {
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `$${(v / 1000).toFixed(0)}k` }
          }
        }
      }
    });
  }
}

/* 5. Live Interactive 2031 Valuation Sandbox */
function computeIrr(cfs) {
  if (cfs.slice(1).every(c => c <= 0)) return -1.0;
  let lo = -0.9999, hi = 5.0;
  for (let i = 0; i < 120; i++) {
    const mid = (lo + hi) / 2;
    let npv = 0;
    for (let t = 0; t < cfs.length; t++) {
      npv += cfs[t] / Math.pow(1 + mid, t);
    }
    if (npv > 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function solveScenario(params) {
  const m = window.YB_DATA.meta;
  const g = params.cagr / 100;
  const ebitEnd = params.ebit / 100;
  const ebitStart = 0.328; // Y0 run-rate EBIT margin
  const tax = params.tax / 100;
  const cashCredit = params.cashCredit / 100;
  const exitMult = params.exitMult;
  const payout = params.payout / 100;
  const buybackYr = params.buyback;

  const revs = [m.y0RevUsd];
  if (params.gs && params.gs.length === 5) {
    for (let t = 1; t <= 5; t++) revs.push(revs[t - 1] * (1 + params.gs[t - 1]));
    revs.push(revs[5] * (1 + (params.gTerm ?? 0.03)));
  } else {
    for (let t = 1; t <= 5; t++) revs.push(revs[t - 1] * (1 + g));
    revs.push(revs[5] * (1 + Math.max(0.015, g * 0.30)));
  }

  // Pass 1 (zero buybacks; corporate cash funds gross dividend + 10% corporate PRC dividend WHT)
  let cashP1 = m.startingExcessCashUsd;
  const rows = [];
  for (let t = 1; t <= 5; t++) {
    const ebitM = (params.ebits && params.ebits.length === 5)
      ? params.ebits[t - 1]
      : ebitStart + ((ebitEnd - ebitStart) * t) / 5;
    const ebit = revs[t] * ebitM;
    const nopat = ebit * (1 - tax);
    const reinv = Math.max(revs[t + 1] - revs[t], 0) / m.salesToCap;
    const ufcf = nopat - reinv;
    const afterTaxInt = Math.max(cashP1, 0) * m.netIntYield;
    const grossDiv = Math.max(ufcf, 0) * payout;
    const corpWht = grossDiv * m.corpDivWht;
    cashP1 = cashP1 + ufcf + afterTaxInt - grossDiv - corpWht;
    rows.push({ t, rev: revs[t], nopat, ufcf, grossDiv, corpWht });
  }

  const ev5 = rows[4].nopat * exitMult;
  const credCashP1 = Math.max(cashP1, 0) * cashCredit + Math.min(cashP1, 0);
  const tvP1 = (ev5 + credCashP1) / m.dilutedAdsM;

  // One-pass buyback calculation
  const avgBbPx = 0.5 * (m.priceUsd + Math.max(tvP1, 0.01));
  const retiredM = (buybackYr * 5) / avgBbPx;
  const y5AdsM = Math.max(10.0, m.dilutedAdsM - retiredM);

  // Pass 2 (with buybacks & investor net dividends: 0% Cayman WHT, -$0.05 Citibank ADR fee)
  let cash = m.startingExcessCashUsd;
  let curSh = m.dilutedAdsM;
  const annRet = retiredM / 5;
  const netDivs = [];
  for (let t = 0; t < 5; t++) {
    const r = rows[t];
    const afterTaxInt = Math.max(cash, 0) * m.netIntYield;
    cash = cash + r.ufcf + afterTaxInt - r.grossDiv - r.corpWht - buybackYr;
    const avgSh = curSh - 0.5 * annRet;
    curSh -= annRet;
    const netD = Math.max((r.grossDiv / avgSh) - m.adrFee, 0);
    netDivs.push(netD);
  }

  const credCash5 = Math.max(cash, 0) * cashCredit + Math.min(cash, 0);
  const tvUsd = (ev5 + credCash5) / y5AdsM;
  const cfs = [-m.priceUsd, netDivs[0], netDivs[1], netDivs[2], netDivs[3], netDivs[4] + tvUsd];
  const irr = computeIrr(cfs);
  const totProc = cfs.slice(1).reduce((a, b) => a + b, 0);
  const moic = totProc / m.priceUsd;

  // Compute live 2-State Tail-Risk Blend (Active Survival Scenario + Year 3 Catastrophe @ catProb)
  const pCat = params.catProb / 100;
  const pSurv = 1 - pCat;
  const catRec = (m.offshoreCashTcatUsd * 0.75) / m.dilutedAdsM; // $1.1137
  const catCfs = [-m.priceUsd, 1.03461, 1.04232, catRec, 0, 0];
  const catTot = 1.03461 + 1.04232 + catRec;
  const expCfs = [-m.priceUsd];
  for (let t = 1; t <= 5; t++) {
    expCfs.push(pCat * catCfs[t] + pSurv * cfs[t]);
  }
  const expIrr = computeIrr(expCfs);
  const expMoic = pCat * (catTot / m.priceUsd) + pSurv * moic;

  return {
    y5Rev: revs[5],
    y5Nopat: rows[4].nopat,
    y5Cash: cash,
    tvUsd,
    cumDivs: netDivs.reduce((a, b) => a + b, 0),
    moic,
    irr,
    expIrr,
    expMoic
  };
}

function initValuationSandbox() {
  const sl = {
    cagr: document.getElementById("slCagr"),
    ebit: document.getElementById("slEbit"),
    tax: document.getElementById("slTax"),
    cashCredit: document.getElementById("slCash"),
    exitMult: document.getElementById("slMult"),
    catProb: document.getElementById("slCat")
  };
  if (!sl.cagr || !window.YB_DATA) return;

  let currentPayout = 30;
  let currentBuyback = 7.1;
  let activeVectors = null;

  const scenCards = document.querySelectorAll(".scen-card[data-preset]");
  const resetBtn = document.getElementById("resetSandbox");
  const noteEl = document.getElementById("sandboxPresetNote");

  function applyPreset(key) {
    const p = window.YB_DATA.presets[key];
    if (!p) return;
    sl.cagr.value = p.cagr;
    sl.ebit.value = p.ebit;
    sl.tax.value = p.tax;
    sl.cashCredit.value = p.cashCredit;
    sl.exitMult.value = p.exitMult;
    sl.catProb.value = p.catProb;
    currentPayout = p.payout;
    currentBuyback = p.buyback;
    activeVectors = { gs: p.gs, ebits: p.ebits, gTerm: p.gTerm };
    if (noteEl) noteEl.textContent = `${p.label}: ${p.note}`;
    scenCards.forEach(c => c.classList.toggle("selected", c.dataset.preset === key));
    recalc();
  }

  function recalc() {
    const params = {
      cagr: parseFloat(sl.cagr.value),
      ebit: parseFloat(sl.ebit.value),
      tax: parseFloat(sl.tax.value),
      cashCredit: parseFloat(sl.cashCredit.value),
      exitMult: parseFloat(sl.exitMult.value),
      catProb: parseFloat(sl.catProb.value),
      payout: currentPayout,
      buyback: currentBuyback,
      gs: activeVectors ? activeVectors.gs : null,
      ebits: activeVectors ? activeVectors.ebits : null,
      gTerm: activeVectors ? activeVectors.gTerm : null
    };

    document.getElementById("valCagr").textContent = `${params.cagr.toFixed(1)}%`;
    document.getElementById("valEbit").textContent = `${params.ebit.toFixed(1)}%`;
    document.getElementById("valTax").textContent = `${params.tax.toFixed(1)}%`;
    document.getElementById("valCash").textContent = `${params.cashCredit.toFixed(0)}%`;
    document.getElementById("valMult").textContent = `${params.exitMult.toFixed(1)}x`;
    document.getElementById("valCat").textContent = `${params.catProb.toFixed(0)}%`;

    const res = solveScenario(params);
    document.getElementById("outPrice").textContent = `$${res.tvUsd.toFixed(2)}`;
    const irrEl = document.getElementById("outIrr");
    irrEl.textContent = `${res.irr >= 0 ? "+" : ""}${(res.irr * 100).toFixed(1)}% / yr`;
    irrEl.style.color = res.irr >= 0 ? "#059669" : "#DC2626";

    document.getElementById("outDivs").textContent = `+$${res.cumDivs.toFixed(2)} / ADS`;
    document.getElementById("outMoic").textContent = `${res.moic.toFixed(2)}x ($${Math.round(res.moic * 10000).toLocaleString()})`;
    document.getElementById("outNopat").textContent = `$${res.y5Nopat.toFixed(1)}M`;
    document.getElementById("outCash").textContent = `$${res.y5Cash.toFixed(0)}M`;

    const expEl = document.getElementById("outExpIrr");
    expEl.textContent = `${res.expIrr >= 0 ? "+" : ""}${(res.expIrr * 100).toFixed(1)}% (${res.expMoic.toFixed(2)}x)`;
    expEl.style.color = res.expIrr >= 0 ? "#059669" : "#DC2626";
  }

  Object.values(sl).forEach(el => {
    el.addEventListener("input", () => {
      activeVectors = null;
      scenCards.forEach(c => c.classList.remove("selected"));
      if (noteEl) noteEl.textContent = "Custom Scenario — live 5-year cash-flow solver active.";
      recalc();
    });
  });

  scenCards.forEach(card => {
    card.addEventListener("click", () => applyPreset(card.dataset.preset));
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => applyPreset("base"));
  }

  applyPreset("base");
}
