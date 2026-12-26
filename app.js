/* ==========================================================================
   YUANBAO (NASDAQ: YB) — Interactive Research App
   - Reading Progress Bar & Sticky Nav Highlight
   - 52-card Regulatory Reading Index (1 online-marketing rule; 4 official P&C documents; 2 press reports)
   - Competitor Earnings Tabs (Full WAI-ARIA Tab Pattern + Lazy ZhongAn Charts)
   - Interactive Plain-English Glossary Tooltips (Hover / Focus / Tap)
   - Live 2031 Cash-Flow Valuation Sandbox (Dynamically Synced Payoff Chart)
   ========================================================================== */

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

document.addEventListener("DOMContentLoaded", () => {
  initProgressAndNav();
  initRegExplorer();
  initTabs();
  initCharts();
  initIndustryCharts();
  initValuationSandbox();
  initGlossaryTooltips();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (typeof Chart !== "undefined" && Chart.instances) {
        Object.values(Chart.instances).forEach(c => {
          if (c && c.canvas && c.canvas.offsetParent !== null) {
            c.resize();
            c.update("none");
          }
        });
      }
    });
  }
});

/* 1. Reading Progress Bar & Active Section Highlight */
function initProgressAndNav() {
  const bar = document.getElementById("readingProgress");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  const sections = Array.from(navLinks)
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && docHeight > 0) {
      bar.style.width = `${Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))}%`;
    }

    let current = sections[0]?.id || "";
    for (const sec of sections) {
      if (scrollTop >= sec.offsetTop - 130) current = sec.id;
    }
    navLinks.forEach(a => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* 2. Regulatory Reading Index: 52 cards = 32 cards for one law (39 articles)
   + 3 cards covering four official NFRA P&C documents + 9 draft themes + 8 memo examples. */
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
    const srcMap = window.YB_DATA.layerSources || {};
    const items = window.YB_DATA.regulations.filter(r => {
      if (activeLayer === "press") {
        if (r.layer !== "draft" && r.layer !== "nov25") return false;
      } else if (activeLayer !== "all" && r.layer !== activeLayer) {
        return false;
      }
      if (activeImpact !== "all" && r.impact !== activeImpact) return false;
      if (query) {
        const hay = `${r.id} ${r.layerName} ${r.rule} ${r.summary} ${r.ybDetail} ${r.players.join(" ")}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = `Showing ${items.length} of ${window.YB_DATA.regulations.length} cards — 32 Online Marketing Rule articles, 3 official NFRA P&C document cards, and 17 press-reported items.`;
    }

    if (items.length === 0) {
      listEl.innerHTML = `<div class="reg-item"><p class="reg-impact">No cards match your current filter. Try clearing the search box or switching to "All Cards".</p></div>`;
      return;
    }

    listEl.innerHTML = items.map(r => {
      const layerMeta = srcMap[r.layer] || {};
      const srcType = r.sourceType || layerMeta.sourceType || "";
      const srcUrl = r.sourceUrl || layerMeta.sourceUrl || "";
      const srcLabel = r.sourceLabel || layerMeta.sourceLabel || "Source";
      const safeUrl = srcUrl.startsWith("https://") ? escapeHtml(srcUrl) : "";
      const srcHtml = safeUrl
        ? `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="color:#1D4ED8; text-decoration:underline; margin-left:0.45rem; font-size:0.74rem;">${escapeHtml(srcLabel)} &#8599;</a>`
        : "";
      return `
      <article class="reg-item">
        <div class="reg-item-top">
          <div style="min-width:0;">
            <span class="reg-id">${escapeHtml(r.id)}</span>
            <span class="badge badge-neu" style="margin-left:0.35rem;">${escapeHtml(srcType || r.layerName)}</span>
            <span style="font-size:0.74rem; color:#475569; margin-left:0.4rem;">${escapeHtml(r.status)}</span>
            ${srcHtml}
          </div>
          <span class="badge ${badgeClass(r.impact)}">${escapeHtml(r.impactLabel)}</span>
        </div>
        <h4 class="reg-rule">${escapeHtml(r.rule)}</h4>
        <p class="reg-impact"><strong>Summary:</strong> ${escapeHtml(r.summary)}</p>
        <p class="reg-impact" style="margin-top:0.35rem;"><strong>Impact on Yuanbao:</strong> ${escapeHtml(r.ybDetail)}</p>
        <div class="reg-players">
          ${r.players.map(p => `<span class="player-chip">${escapeHtml(p)}</span>`).join("")}
        </div>
      </article>
    `;
    }).join("");
  }

  render();
}

/* 3. Competitor Tabs (Full WAI-ARIA Tab Pattern) */
function initTabs() {
  const btns = Array.from(document.querySelectorAll(".tab-btn"));
  const panels = Array.from(document.querySelectorAll(".tab-panel"));
  if (!btns.length) return;

  function activate(btn) {
    const target = btn.dataset.tab;
    btns.forEach(b => {
      const isSelected = b === btn;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-selected", isSelected ? "true" : "false");
      b.setAttribute("tabindex", isSelected ? "0" : "-1");
    });
    panels.forEach(p => {
      const isTarget = p.id === target;
      p.classList.toggle("active", isTarget);
      p.hidden = !isTarget;
    });
    if (target === "tab-za") {
      initZaCharts();
    } else if (target === "tab-wdh") {
      wdhChartInstances.forEach(c => c && c.resize());
    }
  }

  btns.forEach((btn, idx) => {
    const target = btn.dataset.tab;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-controls", target);
    const active = btn.classList.contains("active");
    btn.setAttribute("aria-selected", active ? "true" : "false");
    btn.setAttribute("tabindex", active ? "0" : "-1");

    btn.addEventListener("click", () => activate(btn));
    btn.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = btns[(idx + 1) % btns.length];
        activate(next);
        next.focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = btns[(idx - 1 + btns.length) % btns.length];
        activate(prev);
        prev.focus();
      }
    });
  });

  panels.forEach(p => {
    p.setAttribute("role", "tabpanel");
    p.hidden = !p.classList.contains("active");
  });
}

/* 4. Chart.js Visualizations (Dynamically Synced to Valuation Solver + Fallback) */
let payoffChartInstance = null;
let wdhChartInstances = [];
let zaChartInstances = [];

function initCharts() {
  if (!window.YB_DATA) return;
  if (typeof Chart === "undefined") {
    document.querySelectorAll(".chart-canvas-wrap").forEach(wrap => {
      wrap.innerHTML = `<p style="font-size:0.84rem; color:#475569; padding:1rem; text-align:center;">Interactive chart unavailable (Chart.js CDN could not load). All figures remain visible in the tables above.</p>`;
    });
    return;
  }

  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = "#475569";

  // Chart A: Quarterly Revenue Mix, S&M, Net Income (USD Millions at central spot FX)
  const fx = window.YB_DATA.meta.fxUsdCny;
  const toUsd = v => +(v / fx).toFixed(1);
  const qCtx = document.getElementById("quarterlyChart");
  if (qCtx) {
    const qs = window.YB_DATA.quarters;
    new Chart(qCtx, {
      type: "bar",
      data: {
        labels: qs.map(x => x.q),
        datasets: [
          {
            label: "System Services ($M)",
            data: qs.map(x => toUsd(x.sys)),
            backgroundColor: "#1E3A8A",
            borderRadius: 3,
            stack: "rev",
            order: 3
          },
          {
            label: "Insurance Distribution ($M)",
            data: qs.map(x => toUsd(x.dist)),
            backgroundColor: "#60A5FA",
            borderRadius: 3,
            stack: "rev",
            order: 3
          },
          {
            label: "Carrier Ad Services ($M)",
            data: qs.map(x => toUsd(x.ads)),
            backgroundColor: "#7C3AED",
            borderRadius: 3,
            stack: "rev",
            order: 3
          },
          {
            label: "Selling & Marketing Cost ($M)",
            data: qs.map(x => toUsd(x.sm)),
            type: "line",
            borderColor: "#DC2626",
            backgroundColor: "#DC2626",
            pointBackgroundColor: "#DC2626",
            pointBorderColor: "#FFFFFF",
            pointBorderWidth: 1.5,
            borderWidth: 2.5,
            borderDash: [6, 4],
            pointRadius: 3.5,
            tension: 0.2,
            order: 1
          },
          {
            label: "GAAP Net Income ($M)",
            data: qs.map(x => toUsd(x.ni)),
            type: "line",
            borderColor: "#F59E0B",
            backgroundColor: "#F59E0B",
            pointBackgroundColor: "#F59E0B",
            pointBorderColor: "#FFFFFF",
            pointBorderWidth: 2,
            borderWidth: 3,
            pointRadius: 4.5,
            fill: false,
            tension: 0.2,
            order: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 12, padding: 14, font: { size: 11 } }
          },
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.dataset.label}: $${ctx.parsed.y.toFixed(1)}M`
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `$${v}M` }
          }
        }
      }
    });
  }

  // Chart B: 2031 Scenario Proceeds on $10,000 Invested Today (Computed Dynamically From Solver)
  const pCtx = document.getElementById("payoffChart");
  if (pCtx) {
    const m = window.YB_DATA.meta;
    const pBear = solveScenario(window.YB_DATA.presets.bear);
    const pBase = solveScenario(window.YB_DATA.presets.base);
    const pBull = solveScenario(window.YB_DATA.presets.bull);
    const catRec = (m.offshoreCashTcatUsd * 0.75) / m.dilutedAdsM;
    const catMoic = (m.catDiv1 + m.catDiv2 + catRec) / m.priceUsd;
    const expMoic4 = 0.10 * catMoic + 0.23 * pBear.moic + 0.47 * pBase.moic + 0.20 * pBull.moic;

    const vals = [
      Math.round(catMoic * 10000),
      Math.round(pBear.moic * 10000),
      Math.round(expMoic4 * 10000),
      Math.round(pBase.moic * 10000),
      Math.round(pBull.moic * 10000)
    ];

    payoffChartInstance = new Chart(pCtx, {
      type: "bar",
      data: {
        labels: [
          ["Catastrophe", "(Yr 3, 10%)"],
          ["Bear", "(Yr 5, 23%)"],
          ["Expected Return", "(4-Scenario)"],
          ["Base", "(Yr 5, 47%)"],
          ["Bull", "(Yr 5, 20%)"]
        ],
        datasets: [{
          label: `Cumulative USD Proceeds on $10,000 Invested at $${m.priceUsd.toFixed(2)}`,
          data: vals,
          backgroundColor: [
            "#B91C1C",
            "#475569",
            "#4338CA",
            "#1D4ED8",
            "#047857"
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
                return `$${Math.round(v).toLocaleString()} (${(v / 10000).toFixed(2)}x total return)`;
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

  // Chart C: Waterdrop Tab — Quarterly Revenue vs. S&M Spend (USD Millions, Q3 25 – Q3 26)
  const wsCtx = document.getElementById("wdhSmRevChart");
  if (wsCtx && window.YB_DATA.wdhCompare) {
    const wc = window.YB_DATA.wdhCompare.quarters;
    wdhChartInstances.push(new Chart(wsCtx, {
      type: "bar",
      data: {
        labels: wc.map(x => x.q),
        datasets: [
          {
            label: "YB Revenue ($M)",
            data: wc.map(x => toUsd(x.ybRev)),
            backgroundColor: "rgba(30, 58, 138, 0.88)",
            borderRadius: 4,
            barPercentage: 0.78,
            categoryPercentage: 0.68,
            order: 2
          },
          {
            label: "WDH Revenue ($M)",
            data: wc.map(x => toUsd(x.wdhRev)),
            backgroundColor: "rgba(148, 163, 184, 0.78)",
            borderRadius: 4,
            barPercentage: 0.78,
            categoryPercentage: 0.68,
            order: 2
          },
          {
            label: "YB S&M Spend ($M)",
            data: wc.map(x => toUsd(x.ybSm)),
            type: "line",
            borderColor: "#F59E0B",
            backgroundColor: "#F59E0B",
            pointBackgroundColor: "#F59E0B",
            pointBorderColor: "#FFFFFF",
            pointBorderWidth: 1.5,
            borderWidth: 2.8,
            pointRadius: 4.2,
            tension: 0.2,
            fill: false,
            order: 1
          },
          {
            label: "WDH S&M Spend ($M)",
            data: wc.map(x => toUsd(x.wdhSm)),
            type: "line",
            borderColor: "#DC2626",
            backgroundColor: "#DC2626",
            pointBorderColor: "#FFFFFF",
            pointBorderWidth: 1.5,
            borderWidth: 2.5,
            borderDash: [5, 4],
            pointRadius: 4,
            tension: 0.2,
            fill: false,
            order: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 11, padding: 12, font: { size: 11 } }
          },
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.dataset.label}: $${ctx.parsed.y.toFixed(1)}M`
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            suggestedMax: 240,
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `$${v}M` }
          }
        }
      }
    }));
  }

  // Chart D: Waterdrop Tab — Q3 2026 Cost & EBIT Stack (% of Revenue)
  const wcCtx = document.getElementById("wdhCostStackChart");
  if (wcCtx && window.YB_DATA.wdhCompare) {
    const st = window.YB_DATA.wdhCompare.q3StackPct;
    wdhChartInstances.push(new Chart(wcCtx, {
      type: "bar",
      data: {
        labels: [["Yuanbao (YB)", "$214.9M"], ["Waterdrop (WDH)", "$204.9M"]],
        datasets: [
          {
            label: "O&S / Ops Costs",
            data: [st.yb.direct, st.wdh.direct],
            backgroundColor: "#64748B",
            borderRadius: 2
          },
          {
            label: "Sales & Marketing",
            data: [st.yb.sm, st.wdh.sm],
            backgroundColor: "#EF4444",
            borderRadius: 2
          },
          {
            label: "R&D + G&A",
            data: [st.yb.rdGa, st.wdh.rdGa],
            backgroundColor: "#60A5FA",
            borderRadius: 2
          },
          {
            label: "Operating Profit (EBIT)",
            data: [st.yb.ebit, st.wdh.ebit],
            backgroundColor: "#059669",
            borderRadius: 2
          }
        ]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { left: 10, right: 10 } },
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 10, padding: 8, font: { size: 10.5 } }
          },
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.dataset.label}: ${ctx.parsed.x.toFixed(1)}% of revenue`
            }
          }
        },
        scales: {
          x: {
            stacked: true,
            max: 100,
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `${v}%` }
          },
          y: {
            stacked: true,
            grid: { display: false },
            ticks: { font: { weight: "600", size: 11 } }
          }
        }
      }
    }));
  }
}

/* 4a. Industry charts — English recreations from the 2025 China Internet Insurance
   Consumer Insight Report (Tsinghua PBCSF × Yuanbao, May 2026; n=4,054). */
function initIndustryCharts() {
  if (typeof Chart === "undefined" || !window.YB_DATA || !window.YB_DATA.industryReport) return;
  const r = window.YB_DATA.industryReport;
  const fx = window.YB_DATA.meta.fxUsdCny;
  const legendBottom = { position: "bottom", labels: { boxWidth: 11, padding: 10, font: { size: 10.5 } } };
  const pctTick = v => `${v}%`;

  const premiums = document.getElementById("industryPremiumsChart");
  if (premiums) {
    new Chart(premiums, {
      type: "bar",
      data: {
        labels: r.premiumSeries.years,
        datasets: [
          {
            type: "bar",
            label: "Internet premiums ($B)",
            data: r.premiumSeries.premiumsRmbB.map(v => +(v / fx).toFixed(1)),
            backgroundColor: "#2563EB",
            borderRadius: 5,
            yAxisID: "y",
            order: 2
          },
          {
            type: "line",
            label: "Penetration (% of total premiums)",
            data: r.premiumSeries.penetrationPct,
            borderColor: "#F59E0B",
            backgroundColor: "#F59E0B",
            pointBackgroundColor: "#F59E0B",
            pointBorderColor: "#FFFFFF",
            pointBorderWidth: 1.5,
            borderWidth: 2.8,
            pointRadius: 4.2,
            tension: 0.2,
            yAxisID: "y1",
            order: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: legendBottom,
          tooltip: {
            callbacks: {
              label: ctx => ctx.dataset.yAxisID === "y1"
                ? `${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}%`
                : `${ctx.dataset.label}: $${ctx.parsed.y.toFixed(1)}B`
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `$${v}B` }
          },
          y1: {
            position: "right",
            beginAtZero: true,
            max: 15,
            grid: { drawOnChartArea: false },
            ticks: { callback: pctTick }
          }
        }
      }
    });
  }

  const channels = document.getElementById("industryNewChannelChart");
  if (channels) {
    new Chart(channels, {
      type: "bar",
      data: {
        labels: r.newChannels2025.labels,
        datasets: [
          { label: "Internet insurance intermediary", data: r.newChannels2025.intermediary, backgroundColor: "#1D4ED8", borderRadius: 4 },
          { label: "Traditional insurer — online", data: r.newChannels2025.insurerOnline, backgroundColor: "#94A3B8", borderRadius: 4 },
          { label: "Internet-only insurer", data: r.newChannels2025.internetInsurer, backgroundColor: "#93C5FD", borderRadius: 4 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 10, padding: 8, font: { size: 10 } } },
          tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: named by ${ctx.parsed.y}% of surveyed buyers` } }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10.5 } } },
          y: { beginAtZero: true, max: 75, grid: { color: "#E2E8F0" }, ticks: { callback: pctTick } }
        }
      }
    });
  }

  const discovery = document.getElementById("industryDiscoveryChart");
  if (discovery) {
    new Chart(discovery, {
      type: "bar",
      data: {
        labels: r.discoveryShift.labels,
        datasets: [{
          label: "Change in share of consumers naming channel",
          data: r.discoveryShift.yoyPct,
          backgroundColor: r.discoveryShift.yoyPct.map(v => v >= 0 ? "#047857" : "#DC2626"),
          borderRadius: 4
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { left: 8, right: 12 } },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const i = ctx.dataIndex;
                const level = r.discoveryShift.usage2025Pct[i];
                const novice = r.discoveryShift.noviceUsage2025Pct[i];
                const parts = [`${ctx.parsed.x > 0 ? "+" : ""}${ctx.parsed.x}% YoY`];
                if (level !== null) parts.push(`${level}% of all consumers named it in 2025`);
                if (novice !== null) parts.push(`${novice}% of insurance novices`);
                return parts.join(" · ");
              }
            }
          }
        },
        scales: {
          x: { min: -40, max: 80, grid: { color: "#E2E8F0" }, ticks: { stepSize: 20, callback: v => `${v > 0 ? "+" : ""}${v}%` } },
          y: { grid: { display: false }, ticks: { font: { size: 10.5 }, padding: 6 } }
        }
      }
    });
  }

  const wrapLabel = str => {
    const map = {
      "Only to learn — no decision role": ["Only to learn —", "no decision role"],
      "One of several references": ["One of several", "references"],
      "Accuracy hard to verify": ["Accuracy hard", "to verify"],
      "Online-only households": ["Online-only", "households"],
      "Hybrid online + offline": ["Hybrid online", "+ offline"]
    };
    return map[str] || str;
  };

  const aiDecision = document.getElementById("industryAiDecisionChart");
  if (aiDecision) {
    new Chart(aiDecision, {
      type: "bar",
      data: {
        labels: r.aiDecision.labels.map(wrapLabel),
        datasets: [{
          label: "Share of consumers",
          data: r.aiDecision.pct,
          backgroundColor: ["#047857", "#2563EB", "#93C5FD", "#CBD5E1", "#E2E8F0"],
          borderRadius: 4
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { left: 10, right: 12 } },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => `${ctx.parsed.x}% of respondents` } }
        },
        scales: {
          x: { beginAtZero: true, max: 60, grid: { color: "#E2E8F0" }, ticks: { callback: pctTick } },
          y: { grid: { display: false }, ticks: { font: { size: 10.5 }, padding: 6 } }
        }
      }
    });
  }

  const aiPain = document.getElementById("industryAiPainChart");
  if (aiPain) {
    new Chart(aiPain, {
      type: "bar",
      data: {
        labels: r.aiPain.labels.map(wrapLabel),
        datasets: [{
          label: "Share of consumers",
          data: r.aiPain.pct,
          backgroundColor: r.aiPain.pct.map((_, i) => i === r.aiPain.pct.length - 1 ? "#047857" : "#F59E0B"),
          borderRadius: 4
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { left: 10, right: 12 } },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => `${ctx.parsed.x}% of AI users` } }
        },
        scales: {
          x: { beginAtZero: true, max: 60, grid: { color: "#E2E8F0" }, ticks: { callback: pctTick } },
          y: { grid: { display: false }, ticks: { font: { size: 10.5 }, padding: 6 } }
        }
      }
    });
  }

  const spending = document.getElementById("industrySpendChart");
  if (spending) {
    new Chart(spending, {
      type: "doughnut",
      data: {
        labels: r.spending.labels,
        datasets: [{
          data: r.spending.pct,
          backgroundColor: ["#047857", "#94A3B8", "#DC2626"],
          borderColor: "#FFFFFF",
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "58%",
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 11, padding: 12, font: { size: 11 } } },
          tooltip: { callbacks: { label: ctx => `${ctx.label}: ${ctx.parsed}% of households` } }
        }
      }
    });
  }

  const claims = document.getElementById("industryClaimsChart");
  if (claims) {
    new Chart(claims, {
      type: "line",
      data: {
        labels: r.claimsSatisfaction.labels,
        datasets: [{
          label: "Online claims satisfaction",
          data: r.claimsSatisfaction.pct,
          borderColor: "#047857",
          backgroundColor: "#047857",
          borderWidth: 2.5,
          pointRadius: 3.5,
          tension: 0.25,
          fill: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => `${ctx.parsed.y}% satisfied` } }
        },
        scales: {
          x: { grid: { display: false } },
          y: { min: 85, max: 100, grid: { color: "#E2E8F0" }, ticks: { stepSize: 5, callback: pctTick } }
        }
      }
    });
  }

  const highSpend = document.getElementById("industryHighSpendChart");
  if (highSpend) {
    new Chart(highSpend, {
      type: "bar",
      data: {
        labels: ["Online-only households", "Hybrid online + offline"].map(wrapLabel),
        datasets: [{
          label: "Households spending at least ~$750/yr",
          data: [r.spending.onlineOnly5000, r.spending.hybrid5000],
          backgroundColor: ["#60A5FA", "#047857"],
          borderRadius: 5
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { left: 10, right: 12 } },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => `${ctx.parsed.x}% of surveyed households` } }
        },
        scales: {
          x: { beginAtZero: true, max: 100, grid: { color: "#E2E8F0" }, ticks: { callback: pctTick } },
          y: { grid: { display: false }, ticks: { font: { size: 11 }, padding: 6 } }
        }
      }
    });
  }

  const drivers = document.getElementById("industryDriversChart");
  if (drivers) {
    new Chart(drivers, {
      type: "bar",
      data: {
        labels: r.purchaseFactors.labels,
        datasets: [
          { label: "Commercial medical", data: r.purchaseFactors.commercialMedical, backgroundColor: "#1D4ED8", borderRadius: 4 },
          { label: "Critical illness", data: r.purchaseFactors.criticalIllness, backgroundColor: "#60A5FA", borderRadius: 4 },
          { label: "Accident", data: r.purchaseFactors.accident, backgroundColor: "#93C5FD", borderRadius: 4 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: legendBottom,
          tooltip: { callbacks: { label: ctx => ctx.parsed.y === null ? "" : `${ctx.dataset.label}: ${ctx.parsed.y}%` } }
        },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, max: 70, grid: { color: "#E2E8F0" }, ticks: { callback: pctTick } }
        }
      }
    });
  }
}

/* 4b. Lazy ZhongAn (HKEX: 6060) Chart Initialization on Tab Activation */
function initZaCharts() {
  if (zaChartInstances.length > 0) {
    zaChartInstances.forEach(c => c && c.resize());
    return;
  }
  if (!window.YB_DATA || !window.YB_DATA.zaCompare || typeof Chart === "undefined") return;
  const z = window.YB_DATA.zaCompare;

  const gCtx = document.getElementById("zaGrowthChart");
  if (gCtx) {
    zaChartInstances.push(new Chart(gCtx, {
      type: "bar",
      data: {
        labels: z.periods,
        datasets: [
          {
            label: "Yuanbao (YB) YoY %",
            data: z.ybRevGrowthPct,
            backgroundColor: "#1D4ED8",
            borderRadius: 5
          },
          {
            label: "ZhongAn (6060.HK) Ins. Rev YoY %",
            data: z.zaRevGrowthPct,
            backgroundColor: "#94A3B8",
            borderRadius: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, padding: 12, font: { size: 11 } } },
          tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: +${ctx.parsed.y.toFixed(1)}%` } }
        },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v}%` } }
        }
      }
    }));
  }

  const mCtx = document.getElementById("zaMarginChart");
  if (mCtx) {
    zaChartInstances.push(new Chart(mCtx, {
      type: "bar",
      data: {
        labels: z.periods,
        datasets: [
          {
            label: "Yuanbao (YB) Net Margin %",
            data: z.ybNetMarginPct,
            backgroundColor: "#047857",
            borderRadius: 5
          },
          {
            label: "ZhongAn (6060.HK) Net Margin %*",
            data: z.zaNetMarginPct,
            backgroundColor: "#94A3B8",
            borderRadius: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, padding: 12, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: ctx => {
                const note = (ctx.datasetIndex === 1 && ctx.dataIndex === 2) ? " (incl. inv. gains; 4.5% underwriting)" : "";
                return `${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}%${note}`;
              }
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, max: 35, grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v}%` } }
        }
      }
    }));
  }
}

/* 5. Live Interactive 2031 Valuation Sandbox */
function computeIrr(cfs) {
  if (cfs.slice(1).every(c => c <= 0)) return -1.0;
  let lo = -0.9999, hi = 5.0;
  for (let i = 0; i < 140; i++) {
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
  const ebitStart = 0.335; // Y0 9M26 run-rate EBIT margin (Q3 standalone: 34.9%)
  const taxFlat = params.tax / 100;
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
    const taxRate = (params.taxes && params.taxes.length === 5)
      ? params.taxes[t - 1]
      : taxFlat;
    const ebit = revs[t] * ebitM;
    const nopat = ebit * (1 - taxRate);
    const reinv = Math.max(revs[t + 1] - revs[t], 0) / m.salesToCap;
    const ufcf = nopat - reinv;
    const afterTaxInt = Math.max(cashP1, 0) * m.netIntYield;
    const grossDiv = Math.max(ufcf, 0) * payout;
    const corpWht = grossDiv * m.corpDivWht; // 10% flat approximation (~$0.10/ADS vs 11.11% gross-up)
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

  // Live 2-State Tail-Risk Blend (Active Survival Scenario + Year 3 Catastrophe @ catProb)
  const pCat = params.catProb / 100;
  const pSurv = 1 - pCat;
  const catRec = (m.offshoreCashTcatUsd * 0.75) / m.dilutedAdsM; // $1.1353
  const catCfs = [-m.priceUsd, m.catDiv1, m.catDiv2, catRec, 0, 0];
  const catTot = m.catDiv1 + m.catDiv2 + catRec;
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
    cfs,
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

  let currentPresetKey = "base";
  let currentPayout = 30;
  let currentBuyback = 12.0;

  const scenCards = document.querySelectorAll(".scen-card[data-preset]");
  const resetBtn = document.getElementById("resetSandbox");
  const noteEl = document.getElementById("sandboxPresetNote");

  function closeEq(a, b) {
    return Math.abs(a - b) < 1e-6;
  }

  function applyPreset(key) {
    const p = window.YB_DATA.presets[key];
    if (!p) return;
    currentPresetKey = key;
    sl.cagr.value = p.cagr;
    sl.ebit.value = p.ebit;
    sl.tax.value = p.tax;
    sl.cashCredit.value = p.cashCredit;
    sl.exitMult.value = p.exitMult;
    sl.catProb.value = p.catProb;
    currentPayout = p.payout;
    currentBuyback = p.buyback;
    if (noteEl) noteEl.textContent = `${p.label}: ${p.note}`;
    scenCards.forEach(c => c.classList.toggle("selected", c.dataset.preset === key));
    recalc();
  }

  function recalc() {
    const cagrVal = parseFloat(sl.cagr.value);
    const ebitVal = parseFloat(sl.ebit.value);
    const taxVal = parseFloat(sl.tax.value);
    const cashVal = parseFloat(sl.cashCredit.value);
    const multVal = parseFloat(sl.exitMult.value);
    const catVal = parseFloat(sl.catProb.value);

    // Preserve/restore preset vectors whenever a slider matches the active preset's value (eliminates round-trip path discontinuity)
    const ref = window.YB_DATA.presets[currentPresetKey];
    const useGs = ref && closeEq(cagrVal, ref.cagr);
    const useEbits = ref && closeEq(ebitVal, ref.ebit);
    const useTaxes = ref && closeEq(taxVal, ref.tax);
    const exactPresetMatch = ref && useGs && useEbits && useTaxes &&
      closeEq(cashVal, ref.cashCredit) && closeEq(multVal, ref.exitMult) && closeEq(catVal, ref.catProb);

    scenCards.forEach(c => c.classList.toggle("selected", exactPresetMatch && c.dataset.preset === currentPresetKey));
    if (noteEl && ref) {
      noteEl.textContent = exactPresetMatch
        ? `${ref.label}: ${ref.note}`
        : `Custom Scenario (anchored to ${ref.label} payout ${currentPayout}% / $${currentBuyback.toFixed(1)}M/yr buyback) — returning sliders to preset values restores exact preset paths.`;
    }

    const params = {
      cagr: cagrVal,
      ebit: ebitVal,
      tax: taxVal,
      cashCredit: cashVal,
      exitMult: multVal,
      catProb: catVal,
      payout: currentPayout,
      buyback: currentBuyback,
      gs: useGs ? ref.gs : null,
      ebits: useEbits ? ref.ebits : null,
      taxes: useTaxes ? ref.taxes : null,
      gTerm: useGs ? ref.gTerm : null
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
    irrEl.style.color = res.irr >= 0 ? "#047857" : "#B91C1C";

    document.getElementById("outDivs").textContent = `+$${res.cumDivs.toFixed(2)} / ADS`;
    document.getElementById("outMoic").textContent = `${res.moic.toFixed(2)}x ($${Math.round(res.moic * 10000).toLocaleString()})`;
    document.getElementById("outNopat").textContent = `$${res.y5Nopat.toFixed(1)}M`;
    document.getElementById("outCash").textContent = `$${res.y5Cash.toFixed(0)}M`;

    const expEl = document.getElementById("outExpIrr");
    expEl.textContent = `${res.expIrr >= 0 ? "+" : ""}${(res.expIrr * 100).toFixed(1)}% (${res.expMoic.toFixed(2)}x)`;
    expEl.style.color = res.expIrr >= 0 ? "#047857" : "#B91C1C";

    // Dynamically sync payoffChartInstance with live slider state
    if (payoffChartInstance) {
      const m = window.YB_DATA.meta;
      const pBear = solveScenario({ ...window.YB_DATA.presets.bear, catProb: catVal });
      const pBase = solveScenario({ ...window.YB_DATA.presets.base, catProb: catVal });
      const pBull = solveScenario({ ...window.YB_DATA.presets.bull, catProb: catVal });
      const catRec = (m.offshoreCashTcatUsd * 0.75) / m.dilutedAdsM;
      const catMoic = (m.catDiv1 + m.catDiv2 + catRec) / m.priceUsd;

      const pCatW = catVal / 100;
      const survScale = (1 - pCatW) / 0.90;
      const wBear = 0.23 * survScale;
      const wBase = 0.47 * survScale;
      const wBull = 0.20 * survScale;

      const onlyCatChanged = ref && useGs && useEbits && useTaxes &&
        closeEq(cashVal, ref.cashCredit) && closeEq(multVal, ref.exitMult);
      const isCustomSurv = !onlyCatChanged;

      const bearMoic = (isCustomSurv && currentPresetKey === "bear") ? res.moic : pBear.moic;
      const baseMoic = (isCustomSurv && currentPresetKey === "base") ? res.moic : pBase.moic;
      const bullMoic = (isCustomSurv && currentPresetKey === "bull") ? res.moic : pBull.moic;
      const expMoic4 = pCatW * catMoic + wBear * bearMoic + wBase * baseMoic + wBull * bullMoic;

      const customIdx = isCustomSurv
        ? (currentPresetKey === "bear" ? 1 : currentPresetKey === "bull" ? 4 : 3)
        : -1;
      const activeIdx = currentPresetKey === "bear" ? 1 : currentPresetKey === "bull" ? 4 : 3;

      const fmtPct = w => `${Math.round(w * 100)}%`;
      payoffChartInstance.data.labels = [
        ["Catastrophe", `(Yr 3, ${catVal.toFixed(0)}%)`],
        customIdx === 1 ? ["Custom", `(Yr 5, ${fmtPct(wBear)})`] : ["Bear", `(Yr 5, ${fmtPct(wBear)})`],
        ["Expected Return", "(4-Scenario)"],
        customIdx === 3 ? ["Custom", `(Yr 5, ${fmtPct(wBase)})`] : ["Base", `(Yr 5, ${fmtPct(wBase)})`],
        customIdx === 4 ? ["Custom", `(Yr 5, ${fmtPct(wBull)})`] : ["Bull", `(Yr 5, ${fmtPct(wBull)})`]
      ];
      payoffChartInstance.data.datasets[0].data = [
        Math.round(catMoic * 10000),
        Math.round(bearMoic * 10000),
        Math.round(expMoic4 * 10000),
        Math.round(baseMoic * 10000),
        Math.round(bullMoic * 10000)
      ];
      payoffChartInstance.data.datasets[0].backgroundColor = [
        "#B91C1C",
        customIdx === 1 ? "#0EA5E9" : (activeIdx === 1 ? "#1D4ED8" : "#475569"),
        "#4338CA",
        customIdx === 3 ? "#0EA5E9" : (activeIdx === 3 ? "#1D4ED8" : "#64748B"),
        customIdx === 4 ? "#0EA5E9" : (activeIdx === 4 ? "#1D4ED8" : "#047857")
      ];
      payoffChartInstance.update("none");
    }
  }

  Object.values(sl).forEach(el => {
    el.addEventListener("input", () => recalc());
  });

  scenCards.forEach(card => {
    card.addEventListener("click", () => applyPreset(card.dataset.preset));
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => applyPreset("base"));
  }

  applyPreset("base");
}

/* 6. Interactive Plain-English Glossary Tooltips (Hover, Keyboard Focus & Mobile Tap) */
function initGlossaryTooltips() {
  if (!window.YB_DATA || !window.YB_DATA.glossary) return;
  const dict = window.YB_DATA.glossary;
  const terms = document.querySelectorAll(".glossary-term[data-term]");
  if (!terms.length) return;

  let pop = document.getElementById("glossaryTooltip");
  if (!pop) {
    pop = document.createElement("div");
    pop.id = "glossaryTooltip";
    pop.className = "glossary-popover";
    pop.setAttribute("role", "tooltip");
    pop.hidden = true;
    (document.querySelector("main") || document.body).appendChild(pop);
  }

  let activeEl = null;

  function hideTip() {
    pop.hidden = true;
    if (activeEl) {
      activeEl.removeAttribute("aria-describedby");
      activeEl = null;
    }
  }

  function showTip(el) {
    const key = (el.dataset.term || "").toLowerCase();
    const entry = dict[key];
    if (!entry) return;
    activeEl = el;
    pop.innerHTML = `<strong>${escapeHtml(entry.title)}</strong><span>${escapeHtml(entry.text)}</span>`;
    pop.hidden = false;
    el.setAttribute("aria-describedby", "glossaryTooltip");

    const rect = el.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const pad = 12;
    const headerBottom = document.querySelector(".masthead")?.getBoundingClientRect().bottom || 0;
    const safeTop = Math.max(pad, headerBottom + 8);
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(pad, Math.min(window.innerWidth - popRect.width - pad, left));
    const above = rect.top - popRect.height - 8;
    const below = rect.bottom + 8;
    let top = above >= safeTop
      ? above
      : (below + popRect.height <= window.innerHeight - pad
          ? below
          : Math.max(safeTop, window.innerHeight - popRect.height - pad));
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }

  terms.forEach(el => {
    el.addEventListener("mouseenter", () => showTip(el));
    el.addEventListener("mouseleave", () => hideTip());
    el.addEventListener("focus", () => showTip(el));
    el.addEventListener("blur", () => hideTip());
    el.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      // Touch devices fire focus before click. Always show here so the
      // focus-then-click sequence cannot immediately toggle the tip closed.
      showTip(el);
    });
  });

  document.addEventListener("click", e => {
    if (!pop.hidden && !pop.contains(e.target) && !e.target.classList.contains("glossary-term")) {
      hideTip();
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") hideTip();
  });
  window.addEventListener("scroll", hideTip, { passive: true });
}
