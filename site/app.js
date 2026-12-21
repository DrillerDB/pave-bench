/* PaveBench site: renders the leaderboard bars, the score-vs-cost chart and the
   all-setups table from the results bundle the build step embeds
   (results/leaderboard.json + site/content.json). Charts show each model's best
   setup; the table lists every setup. */
(function () {
  "use strict";
  const BUNDLE = JSON.parse(document.getElementById("pb-data").textContent);
  const DATA = BUNDLE.results;
  const META = DATA.meta || {};
  const VENDOR_COLOR = { OpenAI: "var(--openai)", Google: "var(--google)", Anthropic: "var(--anthropic)", Meta: "var(--meta)" };
  const color = (p) => VENDOR_COLOR[p] || "var(--other)";
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pct = (v, d = 0) => (v == null ? "–" : (v * 100).toFixed(d) + "%");
  const secs = (ms) => (ms == null ? "–" : ms < 10000 ? (ms / 1000).toFixed(1) + " s" : Math.round(ms / 1000) + " s");
  const usd = (v) => (v == null ? "flat fee" : "$" + (v < 0.01 ? v.toFixed(4).replace(/0+$/, "") : v < 0.1 ? v.toFixed(3) : v.toFixed(2)));
  const modelOf = (s) => s.split(",")[0].trim();
  const setupOf = (s) => (s.includes(",") ? s.slice(s.indexOf(",") + 1).trim() : "");
  const providerOf = (s) => (/^GPT/.test(s) ? "OpenAI" : /^Gemini/.test(s) ? "Google" : /^Claude/.test(s) ? "Anthropic" : /^Muse/.test(s) ? "Meta" : "Other");
  const tip = document.getElementById("tip");
  const date = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  // ---- Rows per task -------------------------------------------------------
  const judged = (DATA.judged || [])[0] || null;
  // The striping judge compares every drawing with one reference system's drawing. That system's striping score
  // (and so its full-takeoff score) is measured against itself, so it is tagged wherever it is ranked.
  const REF = judged ? judged.reference : null;
  const isRef = (t, r) => REF && (t === "stripe" || t === "composite") && r.system === REF;
  const refTag = (t, r) => (isRef(t, r) ? `<span class="ref-tag">${t === "stripe" ? "judge's reference" : "striping reference"}</span>` : "");
  const ROWS = {
    composite: (DATA.tasks.composite || []).map((r) => ({ ...r, time: r.p50 })),
    area: DATA.tasks.area.map((r) => ({ ...r, time: r.p50 })),
    stall: DATA.tasks.stall.map((r) => ({ ...r, time: r.p50 })),
    stripe: judged
      ? judged.systems.filter((s) => s.meanUsability != null).map((s) => ({
          system: s.system, provider: providerOf(s.system), excluded: false,
          accuracy: s.meanUsability / 10, usability: s.meanUsability, win: s.winRateVsReference,
          hatch: s.faults?.hatchingOutlineOrMissingRate, rowsMissed: s.faults?.rowsMissedMean,
          cost: s.meanCostUsd, time: s.p50LatencyMs, notes: s.note || "",
        }))
      : [],
  };

  function bestPerModel(rows) {
    const best = new Map();
    for (const r of rows) {
      if (r.excluded) continue;
      const m = modelOf(r.system);
      if (!best.has(m) || r.accuracy > best.get(m).accuracy) best.set(m, r);
    }
    return [...best.values()];
  }

  function pareto(rows, key) {
    const pts = rows.filter((r) => r[key] > 0).sort((a, b) => a[key] - b[key] || b.accuracy - a.accuracy);
    const out = []; let best = -Infinity;
    for (const r of pts) if (r.accuracy > best) { out.push(r); best = r.accuracy; }
    return out;
  }

  const bar = (v, w) => `<span class="bar" style="width:${Math.round(v * w)}px"></span>`;
  const TASKS = {
    composite: {
      name: "Full takeoff", job: "all three jobs, 1 is perfect",
      lead: (r) => r.accuracy.toFixed(2) + " of 1", gap: (a, b) => (a.accuracy - b.accuracy).toFixed(3), lotsKey: null,
      head: "outline + stalls + striping, 1 is perfect", y: "score",
      value: (r) => r.accuracy, fmt: (r) => r.accuracy.toFixed(2), max: () => 1,
      score: (r) => r.accuracy.toFixed(3),
      cols: [
        ["Score", (r) => r.accuracy, (r) => bar(r.accuracy, 60) + r.accuracy.toFixed(3)],
        ["Outline", (r) => r.components.area, (r) => r.components.area.toFixed(3)],
        ["Stalls", (r) => r.components.stall, (r) => pct(r.components.stall, 1)],
        ["Striping", (r) => r.components.stripe, (r) => (r.components.stripe * 10).toFixed(1)],
        ["Time", (r) => -(r.time ?? 1e12), (r) => secs(r.time)],
        ["Cost", (r) => -(r.cost ?? 1e9), (r) => usd(r.cost)],
      ],
    },
    area: {
      name: "Lot outline", job: "match with a hand trace (IoU), 1 is perfect",
      lead: (r) => r.accuracy.toFixed(3) + " of 1", gap: (a, b) => (a.accuracy - b.accuracy).toFixed(3), lotsKey: "click_connected_polygon",
      head: "IoU with the hand trace, 1 is perfect", y: "IoU",
      value: (r) => r.accuracy, fmt: (r) => r.accuracy.toFixed(3), max: () => 1,
      score: (r) => r.accuracy.toFixed(3),
      cols: [
        ["IoU", (r) => r.accuracy, (r) => bar(r.accuracy, 60) + r.accuracy.toFixed(3)],
        ["Pass", (r) => r.passRate, (r) => pct(r.passRate)],
        ["Valid", (r) => r.valid, (r) => pct(r.valid), (r) => r.valid < 0.9],
        ["Islands", (r) => r.cutoutRecovery, (r) => pct(r.cutoutRecovery)],
        ["Area error", (r) => -(r.medianAreaDelta ?? 9), (r) => pct(r.medianAreaDelta, 1)],
        ["Time", (r) => -(r.time ?? 1e12), (r) => secs(r.time)],
        ["Cost", (r) => -(r.cost ?? 1e9), (r) => usd(r.cost)],
      ],
    },
    stall: {
      name: "Stall count", job: "miss vs. a hand count, lower is better",
      lead: (r) => pct(r.meanErr, 1) + " off", gap: (a, b) => ((b.meanErr - a.meanErr) * 100).toFixed(1) + " points", lotsKey: "stall_count",
      head: "mean miss vs. a hand count, lower is better", y: "count accuracy", asc: true,
      value: (r) => r.meanErr, fmt: (r) => pct(r.meanErr, 1), max: (rows) => Math.max(...rows.map((r) => r.meanErr)),
      score: (r) => pct(r.meanErr, 1) + " error",
      cols: [
        ["Error", (r) => -r.meanErr, (r) => bar(r.meanErr, 60) + pct(r.meanErr, 1)],
        ["Within 10%", (r) => r.passRate, (r) => pct(r.passRate)],
        ["p90 error", (r) => -r.p90Err, (r) => pct(r.p90Err)],
        ["Time", (r) => -(r.time ?? 1e12), (r) => secs(r.time)],
        ["Cost", (r) => -(r.cost ?? 1e9), (r) => usd(r.cost)],
      ],
    },
    stripe: {
      name: "Striping", job: "judged for a restripe quote, out of 10",
      lead: (r) => r.usability.toFixed(1) + " / 10", gap: (a, b) => (a.usability - b.usability).toFixed(1), lotsKey: "stripe_lines",
      head: "judged usability for a restripe quote, 0 to 10", y: "usability / 10",
      value: (r) => r.usability, fmt: (r) => r.usability.toFixed(1), max: () => 10,
      score: (r) => r.usability.toFixed(1) + " / 10",
      cols: [
        ["Usability", (r) => r.usability, (r) => bar(r.usability / 10, 60) + r.usability.toFixed(1)],
        ["Preferred", (r) => r.win ?? 0.5, (r) => (r.win == null ? "ref." : pct(r.win))],
        ["Hatch missed", (r) => -(r.hatch ?? 0), (r) => pct(r.hatch)],
        ["Rows missed", (r) => -(r.rowsMissed ?? 0), (r) => (r.rowsMissed ?? 0).toFixed(1)],
        ["Time", (r) => -(r.time ?? 1e12), (r) => secs(r.time)],
        ["Cost", (r) => -(r.cost ?? 1e9), (r) => usd(r.cost)],
      ],
    },
  };

  // ---- Static text from the data -------------------------------------------
  const byTask = META.casesByTask || {};
  const lots = (n, what) => `${n} ${what ? what + " " : ""}lot${n === 1 ? "" : "s"}`;
  // "claude-opus-5-5" -> "Claude Opus 5.5"; any other judge id is shown as given.
  const prettyModel = (id) => {
    const m = /^([a-z]+(?:-[a-z]+)*)-(\d+(?:-\d+)*)$/.exec(id || "");
    return m ? m[1].split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ") + " " + m[2].replace(/-/g, ".") : id || "";
  };
  const judgeName = judged ? prettyModel(judged.judge) : "";
  // How far to trust the judge, from judged.calibration (same wording as the HTML report).
  const cal = (judged && judged.calibration) || null;
  const CAL = cal
    ? `Judge check: ${REF} against its own second try won ${pct(cal.referenceSelfWinRate)} (a fair judge is near 50%), and the judge gave the same verdict in both orders on ${pct(cal.orderAgreement)} of ${cal.pairs} pairs.`
    : "";
  const allSystems = new Set(Object.values(ROWS).flat().map((r) => modelOf(r.system)));
  const makers = (META.providers || []).slice();
  const andList = (xs) => (xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1]);
  const jobLots = Object.values(byTask).filter((n) => n > 0);
  const perJob = jobLots.length ? (Math.min(...jobLots) === Math.max(...jobLots) ? `${Math.min(...jobLots)}` : `${Math.min(...jobLots)} to ${Math.max(...jobLots)}`) : "";
  document.getElementById("status").textContent =
    `${META.systems} setups of ${allSystems.size} models from ${andList(makers)}. Updated ${date(META.updated)}.`;
  document.getElementById("caveat").innerHTML =
    `<b>Unofficial results.</b> Scored on ${esc(META.cases)} private lots whose imagery is not redistributed${perJob ? ` (each job uses ${perJob} of them)` : ""}. ` +
    `Maintainers rerun a system on these lots before its result is official.`;
  document.getElementById("leaders-date").textContent = date(META.updated);
  document.getElementById("board-sub").textContent = `Unofficial. ${META.cases} private lots, updated ${date(META.updated)}.`;
  document.getElementById("judge-text").textContent = judged
    ? `Draw every stripe line, including faded paint. There are no hand-traced stripes yet, so ${judgeName} judges each drawing for a restripe quote against ${judged.reference}'s, blind and in both orders, from 0 to 10. ${CAL}`
    : "";
  const WHAT = {
    composite: "Full takeoff is the mean of the three job scores, each scaled 0 to 1. Higher is better." +
      (REF ? ` Its striping part is judged against ${REF}, so ${REF}'s own striping is compared with itself.` : ""),
    area: `IoU is how closely the model's outline matches a hand trace, from 0 to 1. Higher is better. ${lots(byTask.click_connected_polygon || 0, "outline")}.`,
    stall: `Error is how far the stall count misses a hand count, as a share of the true count. Lower is better. ${lots(byTask.stall_count || 0, "stall")}.`,
    stripe: judged
      ? `Usability for a restripe quote, 0 to 10, judged blind by ${judgeName} against ${judged.reference}. Higher is better. ${lots(byTask.stripe_lines || 0, "striping")}. ${CAL}`
      : "",
  };
  const facts = [
    ["Full takeoff", "Mean of the three job scores, each 0 to 1."],
    ["Cost", "API list price per lot. Flat fee: a subscription tool."],
    ["Test set", `${byTask.click_connected_polygon || 0} outline, ${byTask.stall_count || 0} stall and ${byTask.stripe_lines || 0} striping lots on Mapbox imagery (not redistributed), 2–3 tries each.`],
    ["Charts", "Best setup per model. Every setup is in the table."],
  ];
  document.getElementById("facts").innerHTML = facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");

  // ---- Tooltip ---------------------------------------------------------------
  function showTip(e, r) {
    tip.hidden = false;
    tip.innerHTML = `<b>${esc(modelOf(r.system))}</b>${setupOf(r.system) ? `<br>${esc(setupOf(r.system))}` : ""}<br>${esc(TASKS[task].score(r))}<br>${usd(r.cost)} per lot, ${secs(r.time)}`;
    tip.style.left = Math.max(8, Math.min(e.clientX + 14, innerWidth - 300)) + "px";
    tip.style.top = e.clientY + 14 + "px";
  }
  const hideTip = () => (tip.hidden = true);
  function bindTips(root, sel, find) {
    root.querySelectorAll(sel).forEach((el) => {
      const r = find(el.dataset.s);
      el.addEventListener("mousemove", (e) => showTip(e, r));
      el.addEventListener("click", (e) => showTip(e, r));
      el.addEventListener("mouseleave", hideTip);
    });
  }
  addEventListener("scroll", hideTip, { passive: true });

  // ---- Leaders: the best model per job, and the next model --------------------
  const ORDER = ["composite", "area", "stall", "stripe"];
  const ranked = (t) => bestPerModel(ROWS[t]).sort((a, b) => (TASKS[t].asc ? 1 : -1) * (TASKS[t].value(a) - TASKS[t].value(b)));
  function renderLeaders() {
    document.getElementById("lead-list").innerHTML = ORDER.filter((t) => ROWS[t].length).map((t) => {
      const cfg = TASKS[t], [a, b] = ranked(t);
      const setup = setupOf(a.system);
      return `<li><button type="button" data-task="${t}" aria-label="${esc(cfg.name)}: see every model">` +
        `<span class="lj"><b>${esc(cfg.name)}</b><small>${esc(cfg.job)}; ${esc(cfg.lotsKey ? lots(byTask[cfg.lotsKey] || 0) : perJob ? perJob + " lots per job" : "")}</small></span>` +
        `<span class="lm"><i class="vdot" style="background:${color(a.provider)}"></i><b>${esc(modelOf(a.system))}</b>${refTag(t, a)}${setup ? `<small>${esc(setup)}</small>` : ""}</span>` +
        `<span class="ls"><b>${esc(cfg.lead(a))}</b><small>${esc(usd(a.cost))}${a.cost == null ? "" : " per lot"}</small></span>` +
        (b ? `<span class="ln">Next: ${esc(modelOf(b.system))}${refTag(t, b)}, ${esc(cfg.lead(b))}, ${esc(usd(b.cost))} <em>(${esc(cfg.gap(a, b))} behind)</em></span>` : "") +
        `</button></li>`;
    }).join("");
    document.querySelectorAll("#lead-list button").forEach((el) => el.addEventListener("click", () => {
      selectTask(el.dataset.task);
      document.getElementById("leaderboard").scrollIntoView();
    }));
  }

  // ---- Bars ------------------------------------------------------------------
  let task = "composite";
  function renderIntro() {
    document.getElementById("task-what").textContent = WHAT[task];
    const seen = [...new Set(ROWS[task].map((r) => r.provider))].sort();
    document.getElementById("legend").innerHTML = seen.map((p) => `<li><i class="vdot" style="background:${color(p)}"></i>${esc(p === "Other" ? "Other" : p)}</li>`).join("");
  }
  function renderBars() {
    const cfg = TASKS[task];
    const rows = bestPerModel(ROWS[task]).sort((a, b) => (cfg.asc ? 1 : -1) * (cfg.value(a) - cfg.value(b)));
    const max = cfg.max(rows);
    const el = document.getElementById("bars");
    el.innerHTML = `<div class="bars-head"><span></span><span>${esc(cfg.head)}</span><span>cost per lot</span></div>` + rows.map((r) =>
      `<div class="bar-row" data-s="${esc(r.system)}"><span class="bn">${esc(modelOf(r.system))}${refTag(task, r)}</span>` +
      `<span class="bt"><i style="width:${(78 * cfg.value(r) / max).toFixed(1)}%;background:${color(r.provider)}"></i><b>${esc(cfg.fmt(r))}</b></span>` +
      `<span class="bc">${esc(usd(r.cost))}</span></div>`).join("");
    bindTips(el, ".bar-row", (s) => rows.find((r) => r.system === s));
  }

  // ---- Score vs. cost chart --------------------------------------------------
  let axis = "cost";
  const svg = document.getElementById("chart");
  const measure = document.createElement("canvas").getContext("2d");
  const wrap = document.getElementById("chart-wrap");
  function renderChart() {
    const key = axis;
    const rows = bestPerModel(ROWS[task]).filter((r) => r[key] > 0);
    const W = Math.max(300, wrap.clientWidth - 16), H = Math.round(Math.min(520, Math.max(320, W * 0.52)));
    const narrow = W < 560;
    const L = 44, R = 14, T = 14, B = 40, pw = W - L - R, ph = H - T - B;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("width", W); svg.setAttribute("height", H);
    document.getElementById("chart-h").textContent = `Score vs. ${axis === "cost" ? "cost" : "time"}`;
    if (!rows.length) { svg.innerHTML = ""; document.getElementById("front-list").innerHTML = ""; return; }
    const xs = rows.map((r) => r[key]);
    const lo = Math.min(...xs) / 1.8, hi = Math.max(...xs) * 1.8;
    const yMin = Math.max(0, Math.floor((Math.min(...rows.map((r) => r.accuracy)) - 0.05) * 10) / 10);
    const sx = (v) => L + ((Math.log10(v) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo))) * pw;
    const sy = (v) => T + (1 - (v - yMin) / (1 - yMin)) * ph;
    let g = `<title id="chart-title">${esc(TASKS[task].y)} against ${axis} per lot</title>`;
    for (let e = Math.floor(Math.log10(lo)); 10 ** e <= hi; e++) for (const m of narrow ? [1] : [1, 2, 5]) {
      const v = m * 10 ** e; if (v < lo || v > hi) continue;
      const label = axis === "cost" ? "$" + +v.toPrecision(2) : +(v / 1000).toPrecision(2) + " s";
      g += `<line class="gl" x1="${sx(v)}" x2="${sx(v)}" y1="${T}" y2="${T + ph}"/><text class="ax" x="${sx(v)}" y="${T + ph + 18}" text-anchor="middle">${label}</text>`;
    }
    for (let v = yMin; v <= 1.0001; v += narrow ? 0.2 : 0.1) g += `<line class="gl" x1="${L}" x2="${L + pw}" y1="${sy(v)}" y2="${sy(v)}"/><text class="ax" x="${L - 8}" y="${sy(v) + 4}" text-anchor="end">${task === "stripe" ? (v * 10).toFixed(0) : v.toFixed(1)}</text>`;
    g += `<text class="axl" x="${L + pw}" y="${H - 4}" text-anchor="end">${axis === "cost" ? "cost" : "time"} per lot, log scale</text>`;
    g += `<text class="axl" x="${L + 6}" y="${T + 14}">${esc(TASKS[task].y)}</text>`;
    const front = pareto(rows, key);
    const on = new Set(front.map((r) => r.system));
    // The same frontier as a list, so every point on the yellow line is named even where the chart has no room.
    document.getElementById("front-list").innerHTML = front.length
      ? `<p>Nothing scores higher for ${key === "cost" ? "less money" : "less time"}, ${key === "cost" ? "cheapest" : "fastest"} first:</p><ol>` +
        front.map((r) => `<li><b>${esc(modelOf(r.system))}</b><span>${esc(TASKS[task].fmt(r))}, ${esc(key === "cost" ? usd(r.cost) : secs(r.time))}</span></li>`).join("") + "</ol>"
      : "";
    const pts = front.map((r) => [sx(r[key]), sy(r.accuracy)]);
    if (pts.length > 1) {
      let d = "";
      pts.forEach(([x, y], i) => { d += (i ? ` L${x},${pts[i - 1][1]} L` : "M") + `${x},${y}`; });
      g += `<path class="front" d="${d}"/>`;
    }
    rows.forEach((r) => {
      g += `<circle class="pt${on.has(r.system) ? " on" : ""}" data-s="${esc(r.system)}" cx="${sx(r[key])}" cy="${sy(Math.max(yMin, r.accuracy))}" r="${on.has(r.system) ? 8 : 6.5}" fill="${color(r.provider)}"/>`;
    });
    // Label every point; labels avoid each other, the points and the frontier line.
    const obstacles = [];
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      obstacles.push([ax, bx, ay - 3, ay + 3], [bx - 3, bx + 3, Math.min(ay, by), Math.max(ay, by)]);
    }
    rows.forEach((r) => { const x = sx(r[key]), y = sy(Math.max(yMin, r.accuracy)); obstacles.push([x - 10, x + 10, y - 10, y + 10]); });
    const over = (b) => (o) => b[0] < o[1] && b[1] > o[0] && b[2] < o[3] && b[3] > o[2];
    const dots = rows.map((r) => [sx(r[key]), sy(Math.max(yMin, r.accuracy))]);
    const fs = narrow ? 11 : 13;
    // Label widths are measured in the font the chart is drawn in (the old 0.56 x size estimate ran about 10% wide).
    measure.font = `600 ${fs}px ${getComputedStyle(svg).fontFamily}`;
    // One placement pass over the points in the given order; returns the label markup and the points it named.
    const place = (order) => {
      const labels = [], named = new Set();
      const hits = (b) => obstacles.filter(over(b)).length + labels.filter(over(b)).length;
      let out = "";
      order.forEach((r) => {
        const x = sx(r[key]), y = sy(Math.max(yMin, r.accuracy));
        const text = narrow ? modelOf(r.system).replace(/^Claude |^Gemini 4 /, "") : modelOf(r.system);
        const w = measure.measureText(text).width || text.length * fs * 0.56, h = fs + 2;
        const near = [[x + 13, y + 4], [x - 13 - w, y + 4], [x - w / 2, y - 13], [x - w / 2, y + 20],
          [x + 10, y - 11], [x - 10 - w, y - 11], [x + 10, y + 18], [x - 10 - w, y + 18], [x - 4, y - 14], [x - 4, y + 22]];
        const inside = ([l, b]) => l >= L + 2 && l + w <= L + pw && b - h > T;
        const cost = (s) => hits([s[0], s[0] + w, s[1] - h + 3, s[1] + 3]);
        const pick = (ss) => ss.reduce((best, s) => (cost(s) < cost(best) ? s : best));
        // Penalty for a spot that would hide or misname something: on another label (with a 3 px margin), over
        // another point, nearer (or within 2 px of as near) another point than its own, or, off the frontier, more than 14 px
        // from its own point. Touching the line or a point's margin counts 1, as in cost().
        const front = on.has(r.system);
        // Distance from a point to the label's drawn box (text runs from about 0.85 x size above the baseline to 0.37 below).
        const gap = ([l, b], [px, py]) => Math.hypot(Math.max(l - px, 0, px - l - w), Math.max(b - 0.85 * fs - py, 0, py - b - 0.37 * fs));
        const onLabel = ([l, b]) => labels.filter(over([l - 3, l + w + 3, b - h + 1, b + 5])).length;
        const wcost = ([l, b]) => obstacles.filter(over([l, l + w, b - h + 3, b + 3])).length +
          10 * onLabel([l, b]) +
          10 * dots.filter((d) => (d[0] !== x || d[1] !== y) && (gap([l, b], d) < gap([l, b], [x, y]) + 2 || gap([l, b], d) < 7)).length +
          (!front && gap([l, b], [x, y]) > 14 ? 10 : 0);
        let spots = near.filter(inside);
        let best = spots.length ? pick(spots) : null;
        // The nearby spot is kept when it is clear. Otherwise (or when no nearby spot is inside the plot, e.g. a
        // point at the right edge) try spots further out and nearby spots slid back inside the plot; take the
        // clearest, then the closest; and leave the point unlabeled when even that one would hide or misname
        // something (its tooltip and the all-setups table still name it). A frontier point also tries every spot on
        // a 4 px grid around it, up to about 30 px away, since naming it matters more than keeping the label close.
        if (!best || cost(best) > 0 || wcost(best) >= 10) {
          const far = [[x - w / 2, y - 26], [x - w / 2, y + 33], [x + 13, y + 17], [x - 13 - w, y + 17],
            [x + 13, y - 9], [x - 13 - w, y - 9], [x - w - 4, y - 24], [x + 4, y - 24], [x - w - 4, y + 31], [x + 4, y + 31]];
          const slide = ([l, b]) => [Math.min(Math.max(l, L + 2), L + pw - w), b];
          const dist = ([l, b]) => Math.hypot(l + w / 2 - x, b - h / 2 - y);
          const grid = [];
          if (front) for (let dx = -w - 16; dx <= 16; dx += 4) for (let dy = -30; dy <= 36; dy += 4) grid.push([x + dx, y + dy]);
          spots = [...near, ...far, ...grid].map(slide).filter((s) => inside(s) && s[1] < T + ph);
          if (best) spots.push(best);
          if (!spots.length) return;
          best = spots.reduce((a, s) => (wcost(s) < wcost(a) || (wcost(s) === wcost(a) && dist(s) < dist(a)) ? s : a));
          if (wcost(best) >= 10) return;
        }
        const [l, b] = best;
        labels.push([l, l + w, b - h + 3, b + 3]);
        named.add(r.system);
        out += `<text class="lab" data-s="${esc(r.system)}" x="${l.toFixed(1)}" y="${b.toFixed(1)}" style="font-size:${fs}px">${esc(text)}</text>`;
      });
      return { out, named };
    };
    // Frontier points are labeled first (they are the ones the chart is about), then the rest; by score within each.
    // If a frontier point is left unlabeled, try again with it placed first, and keep the pass that names the most
    // frontier points, then the most points (at most 3 retries).
    let order = [...rows].sort((a, b) => Number(on.has(b.system)) - Number(on.has(a.system)) || b.accuracy - a.accuracy);
    let res = place(order);
    const score = (x) => [...x.named].filter((s) => on.has(s)).length * 1000 + x.named.size;
    for (let i = 0; i < 3; i++) {
      const miss = order.filter((r) => on.has(r.system) && !res.named.has(r.system));
      if (!miss.length) break;
      const next = [...miss, ...order.filter((r) => !miss.includes(r))];
      const alt = place(next);
      if (score(alt) <= score(res)) break;
      order = next; res = alt;
    }
    svg.innerHTML = g + res.out;
    bindTips(svg, ".pt", (s) => rows.find((r) => r.system === s));
  }
  document.querySelectorAll("#seg-axis button").forEach((b) => b.addEventListener("click", () => {
    axis = b.dataset.axis;
    document.querySelectorAll("#seg-axis button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.axis === axis)));
    renderChart();
  }));
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(renderChart, 120); });
  // The web font can arrive after the first draw; draw again so label widths match the text on screen.
  if (document.fonts) document.fonts.ready.then(renderChart);

  // ---- All-setups table --------------------------------------------------------
  let sortCol = 0, sortDir = -1;
  function renderTable() {
    const cfg = TASKS[task];
    const all = ROWS[task];
    const front = new Set(pareto(all.filter((r) => !r.excluded), "cost").map((r) => r.system));
    // Rank only the setups on the charts; an off-chart row keeps its place in the sort but shows no rank.
    const ranked = all.filter((r) => !r.excluded).sort((a, b) => b.accuracy - a.accuracy);
    // sortDir -1 = best first (each column's sort key is larger-is-better), the order the table opens in.
    const rows = [...all].sort((a, b) => sortDir * (cfg.cols[sortCol][1](a) - cfg.cols[sortCol][1](b)) || b.accuracy - a.accuracy);
    const head = `<thead><tr><th scope="col">#</th><th scope="col">Setup</th>${cfg.cols.map((c, i) => `<th scope="col"><button type="button" data-col="${i}"${i === sortCol ? ` data-dir="${sortDir < 0 ? "↓" : "↑"}"` : ""}>${esc(c[0])}</button></th>`).join("")}</tr></thead>`;
    const body = rows.map((r) => {
      const badge = front.has(r.system) ? '<span class="badge">frontier</span>' : r.excluded ? `<span class="badge off">off charts</span>` : "";
      return `<tr><td class="rank">${r.excluded ? "–" : ranked.indexOf(r) + 1}</td><td class="sys"><span class="vdot" style="background:${color(r.provider)}"></span><span class="sysname">${esc(r.system)}</span>${refTag(task, r)}${badge}${r.excluded && r.frontierNote ? `<span class="note off">Off charts: ${esc(r.frontierNote)}</span>` : ""}${r.notes ? `<span class="note">${esc(r.notes)}</span>` : ""}</td>${cfg.cols.map((c) => `<td class="${c[3] && c[3](r) ? "bad" : ""}">${c[2](r)}</td>`).join("")}</tr>`;
    }).join("");
    const t = document.getElementById("lb");
    t.innerHTML = head + `<tbody>${body}</tbody>`;
    t.querySelectorAll("th button").forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.col);
      if (i === sortCol) sortDir = -sortDir; else { sortCol = i; sortDir = -1; }
      renderTable();
    }));
    document.getElementById("all-sum").textContent = `All ${all.length} ${cfg.name.toLowerCase()} setups`;
  }

  // ---- Tabs ----------------------------------------------------------------------
  function selectTask(t) {
    task = t; sortCol = 0; sortDir = -1;
    document.querySelectorAll(".tabs [role=tab]").forEach((x) => x.setAttribute("aria-selected", String(x.dataset.task === task)));
    document.getElementById("panel").setAttribute("aria-labelledby", "tab-" + task);
    render();
  }
  document.querySelectorAll(".tabs [role=tab]").forEach((b) => b.addEventListener("click", () => selectTask(b.dataset.task)));
  function render() { hideTip(); renderIntro(); renderBars(); renderChart(); renderTable(); }

  // ---- Citation ------------------------------------------------------------------
  document.getElementById("copy-bib").addEventListener("click", (e) => {
    const text = document.getElementById("bib").textContent;
    const done = () => { e.target.textContent = "Copied"; setTimeout(() => (e.target.textContent = "Copy citation"), 1600); };
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(done, () => {
      const range = document.createRange(); range.selectNodeContents(document.getElementById("bib"));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
    });
  });

  // ---- Draw the trace on the example photo when it scrolls into view ------------
  const sheet = document.querySelector(".method .sheet");
  if (sheet && "IntersectionObserver" in window) {
    sheet.classList.add("anim");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { sheet.classList.add("play"); io.disconnect(); }
    }), { threshold: 0.35 });
    io.observe(sheet);
  }

  renderLeaders();
  render();
})();
