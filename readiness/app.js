/* GCC Desk: 2027 GCC 6-Market Entry and Regulatory Readiness Check
   Pure logic + DOM wiring. No network calls, no cookies, no storage. */
(function () {
  'use strict';
  var D = window.GCC_READINESS;
  if (!D) { return; }

  var DIM_ORDER = ['setup', 'banking', 'tax', 'vat', 'customs', 'labor', 'visas', 'data', 'tender', 'agency', 'ip', 'health', 'lease'];
  var MAX_ITEMS = 6;
  var MAX_PRODUCTS = 3;

  /* ---------------- Pure logic (exported for tests) ---------------- */
  function priorities(state) {
    var ind = D.industryW[state.industry] || {};
    var st = D.stageW[state.stage] || {};
    var p = {};
    DIM_ORDER.forEach(function (d) {
      p[d] = ((ind[d] || 0) + 0.4) * (st[d] === undefined ? 1 : st[d]);
    });
    (state.activities || []).forEach(function (a) {
      var w = D.activityW[a] || {};
      Object.keys(w).forEach(function (d) { p[d] = (p[d] || 0) + w[d]; });
    });
    return p;
  }

  function rankDims(p) {
    return DIM_ORDER.slice().sort(function (a, b) {
      if (p[b] !== p[a]) { return p[b] - p[a]; }
      return DIM_ORDER.indexOf(a) - DIM_ORDER.indexOf(b);
    });
  }

  function selectedCountries(state) {
    return D.countries.filter(function (c) { return state.markets.indexOf(c.id) !== -1; });
  }

  function buildChecklist(state, p) {
    var countries = selectedCountries(state);
    var dims = rankDims(p);
    var items = [];
    for (var di = 0; di < dims.length; di++) {
      var dim = dims[di];
      for (var ci = 0; ci < countries.length; ci++) {
        var c = countries[ci];
        var it = D.items[c.id] && D.items[c.id][dim];
        if (!it) { continue; }
        items.push({ country: c.id, countryName: c.short, dim: dim, dimLabel: D.dims[dim].label, guide: D.dims[dim].guide, t: it.t, x: it.x, d: it.d, a: it.a });
        if (items.length >= MAX_ITEMS) { return items; }
      }
    }
    return items;
  }

  function recommend(state, p) {
    var list = [];
    D.products.forEach(function (prod) {
      var w = D.productWeights[prod.no] || {};
      var score = 0, bestDim = null, bestVal = 0;
      Object.keys(w).forEach(function (dim) {
        var v = w[dim] * (p[dim] || 0);
        score += v;
        if (v > bestVal) { bestVal = v; bestDim = dim; }
      });
      if (score > 0 && bestDim) {
        list.push({ prod: prod, score: score, dim: bestDim, why: D.productTag[bestDim] });
      }
    });
    list.sort(function (a, b) { return b.score - a.score; });
    return list.slice(0, MAX_PRODUCTS);
  }

  function compute(state) {
    var p = priorities(state);
    var items = buildChecklist(state, p);
    var products = recommend(state, p);
    return { items: items, products: products, priorities: p };
  }

  function marketNames(state) {
    return selectedCountries(state).map(function (c) { return c.name; });
  }
  function marketShortNames(state) {
    return selectedCountries(state).map(function (c) { return c.short; });
  }
  function clip(text, max) {
    if (text.length <= max) { return text; }
    var cut = text.slice(0, max);
    var sp = cut.lastIndexOf(' ');
    if (sp > max * 0.6) { cut = cut.slice(0, sp); }
    return cut.replace(/[;,.:\s]+$/, '') + '...';
  }
  function industryLabel(state) {
    for (var i = 0; i < D.industries.length; i++) { if (D.industries[i].id === state.industry) { return D.industries[i].label; } }
    return '';
  }
  function industryShort(state) {
    for (var i = 0; i < D.industries.length; i++) { if (D.industries[i].id === state.industry) { return D.industries[i].short; } }
    return '';
  }
  function stageShort(state) {
    for (var i = 0; i < D.stages.length; i++) { if (D.stages[i].id === state.stage) { return D.stages[i].short; } }
    return '';
  }
  function stageLabel(state) {
    for (var i = 0; i < D.stages.length; i++) { if (D.stages[i].id === state.stage) { return D.stages[i].label; } }
    return '';
  }

  function shareSummary(state, result) {
    var lines = [];
    lines.push('2027 GCC entry readiness check (GCC Desk, free tool)');
    lines.push(marketShortNames(state).join(', ') + ' | ' + industryShort(state) + ' | ' + stageShort(state));
    lines.push('');
    lines.push('My 2027 priorities:');
    result.items.slice(0, 3).forEach(function (it, i) {
      lines.push((i + 1) + '. ' + it.countryName + ' | ' + it.dimLabel + ': ' + clip(it.t, 62) + ' (' + it.d + ')');
    });
    lines.push('');
    lines.push('Run your own check: https://gccdesk.github.io/readiness/');
    return lines.join('\n');
  }

  function checklistText(state, result) {
    var lines = [];
    lines.push('GCC Desk 2027 readiness checklist');
    lines.push('Markets: ' + marketNames(state).join(', ') + ' | ' + industryLabel(state) + ' | ' + stageLabel(state));
    lines.push('');
    result.items.forEach(function (it, i) {
      lines.push((i + 1) + '. [' + it.countryName + '] ' + it.dimLabel);
      lines.push(it.t);
      lines.push(it.x);
      lines.push('Date: ' + it.d + ' | Authority: ' + it.a);
      lines.push('');
    });
    lines.push('Source: https://gccdesk.github.io/readiness/');
    lines.push('General information only; not legal, tax or investment advice.');
    return lines.join('\n');
  }

  window.GCCReadinessLogic = {
    DIM_ORDER: DIM_ORDER,
    priorities: priorities,
    rankDims: rankDims,
    buildChecklist: buildChecklist,
    recommend: recommend,
    compute: compute,
    shareSummary: shareSummary,
    checklistText: checklistText,
    MAX_ITEMS: MAX_ITEMS,
    MAX_PRODUCTS: MAX_PRODUCTS
  };

  /* ---------------- DOM ---------------- */
  if (typeof document === 'undefined' || !document.getElementById('rcTool')) { return; }

  var state = { markets: [], industry: null, stage: null, activities: [] };
  var lastResult = null;

  function $(id) { return document.getElementById(id); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function flag(code) {
    var c = D.countries.filter(function (x) { return x.id === code; })[0];
    return c ? c.chip : code;
  }

  function buildMarkets() {
    var el = $('rcMarkets');
    el.innerHTML = D.countries.map(function (c) {
      return '<button class="rc-chip rc-market" type="button" data-market="' + c.id + '" aria-pressed="false">'
        + '<span class="rc-chip-name">' + esc(c.chip) + '</span>'
        + '<span class="rc-chip-meta">' + esc(c.meta) + '</span></button>';
    }).join('');
  }

  function buildIndustries() {
    var el = $('rcIndustries');
    el.innerHTML = D.industries.map(function (x) {
      return '<button class="rc-opt" type="button" data-industry="' + x.id + '" aria-pressed="false">'
        + '<span class="rc-opt-title">' + esc(x.short) + '</span>'
        + '<span class="rc-opt-sub">' + esc(x.label) + '</span></button>';
    }).join('');
  }

  function buildStages() {
    var el = $('rcStages');
    el.innerHTML = D.stages.map(function (x) {
      return '<button class="rc-opt" type="button" data-stage="' + x.id + '" aria-pressed="false">'
        + '<span class="rc-opt-title">' + esc(x.short) + '</span>'
        + '<span class="rc-opt-sub">' + esc(x.hint) + '</span></button>';
    }).join('');
  }

  function buildActivities() {
    var el = $('rcActivities');
    el.innerHTML = D.activities.map(function (x) {
      return '<button class="rc-pill" type="button" data-activity="' + x.id + '" aria-pressed="false">'
        + '<span class="rc-pill-plus" aria-hidden="true">+</span><span>' + esc(x.label) + '</span></button>';
    }).join('');
  }

  function sync() {
    qsa('.rc-market').forEach(function (b) {
      var on = state.markets.indexOf(b.getAttribute('data-market')) !== -1;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    qsa('[data-industry]').forEach(function (b) {
      var on = state.industry === b.getAttribute('data-industry');
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    qsa('[data-stage]').forEach(function (b) {
      var on = state.stage === b.getAttribute('data-stage');
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    qsa('[data-activity]').forEach(function (b) {
      var on = state.activities.indexOf(b.getAttribute('data-activity')) !== -1;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var plus = b.querySelector('.rc-pill-plus');
      if (plus) { plus.textContent = on ? '✓' : '+'; }
    });
    var done = 0;
    if (state.markets.length) { done++; }
    if (state.industry) { done++; }
    if (state.stage) { done++; }
    if (state.activities.length) { done++; }
    var meter = $('rcMeter');
    if (meter) { meter.style.width = Math.round(((state.markets.length ? 1 : 0) + (state.industry ? 1 : 0) + (state.stage ? 1 : 0)) / 3 * 100) + '%'; }
    var prog = $('rcProgress');
    if (prog) { prog.textContent = done + ' of 4 answered'; }
    var btn = $('rcRun');
    var ready = state.markets.length > 0 && !!state.industry && !!state.stage;
    if (btn) {
      btn.disabled = !ready;
      btn.setAttribute('aria-disabled', ready ? 'false' : 'true');
    }
    var hint = $('rcNeed');
    if (hint) { hint.textContent = ready ? 'Ready. Your checklist is built from the answers above.' : 'Choose at least one market, one industry and one stage.'; }
  }

  function renderResults() {
    lastResult = compute(state);
    var box = $('rcResults');
    var items = lastResult.items;
    var products = lastResult.products;

    var html = '';
    html += '<div class="rc-res-head">'
      + '<span class="rc-kicker">Your result</span>'
      + '<h2 id="rcResTitle" tabindex="-1">Your 2027 priority checklist</h2>'
      + '<p class="rc-res-sub">' + esc(marketNames(state).join(', ')) + ' · ' + esc(industryLabel(state)) + ' · ' + esc(stageLabel(state)) + '</p>'
      + '</div>';

    html += '<ol class="rc-list">';
    items.forEach(function (it, i) {
      var prod = D.products.filter(function (p) { return p.no === it.guide; })[0];
      html += '<li class="rc-item">'
        + '<span class="rc-num" aria-hidden="true">' + (i + 1) + '</span>'
        + '<div class="rc-item-body">'
        + '<div class="rc-tags"><span class="rc-tag rc-tag-country">' + esc(it.countryName) + '</span><span class="rc-tag rc-tag-dim">' + esc(it.dimLabel) + '</span></div>'
        + '<h3>' + esc(it.t) + '</h3>'
        + '<p>' + esc(it.x) + '</p>'
        + '<div class="rc-meta"><span class="rc-date">' + esc(it.d) + '</span><span class="rc-auth">' + esc(it.a) + '</span>'
        + (prod ? '<a class="rc-guide" href="' + esc(prod.url) + '" target="_blank" rel="noopener">Edition No. ' + esc(prod.no) + ': ' + esc(prod.title) + ' · ' + esc(prod.price) + ' ↗</a>' : '')
        + '</div></div></li>';
    });
    html += '</ol>';

    html += '<div class="rc-rec-head"><span class="rc-kicker">Recommended next</span><h3>Guides that match your answers</h3>'
      + '<p>Pick the one guide that covers your top priority, or take the full library if you need several markets.</p></div>';
    html += '<div class="rc-rec-grid">';
    products.forEach(function (rec) {
      var pr = rec.prod;
      html += '<article class="rc-rec" data-cat="' + esc(pr.catKey) + '">'
        + '<div class="rc-rec-top">'
        + '<img class="rc-cover" src="' + esc(pr.cover) + '" alt="Cover of ' + esc(pr.title) + '" width="78" height="78" loading="lazy">'
        + '<div class="rc-rec-id"><span class="rc-rec-cat">' + esc(pr.cat) + ' · No. ' + esc(pr.no) + '</span>'
        + '<h4>' + esc(pr.title) + '</h4></div></div>'
        + '<p class="rc-rec-why"><strong>Why this one:</strong> ' + esc(rec.why) + '</p>'
        + '<div class="rc-rec-foot"><span class="rc-price">' + esc(pr.price) + ' <em>USD · one-time</em></span>'
        + '<a class="btn btn-grad btn-sm" href="' + esc(pr.url) + '" target="_blank" rel="noopener">View on Gumroad <span aria-hidden="true">→</span></a></div>'
        + '</article>';
    });
    html += '</div>';

    html += '<div class="rc-bundle">'
      + '<div><span class="rc-kicker">Need more than one guide?</span>'
      + '<p>Bundles put several editions in one checkout: the <a href="https://gccdesk.gumroad.com/l/gcc-2027-complete-library" target="_blank" rel="noopener">Complete GCC 2027 Library</a> (17 editions, $149, list value $493), the <a href="https://gccdesk.gumroad.com/l/gcc-saudi-uae-market-entry-core-2027" target="_blank" rel="noopener">Saudi &amp; UAE Market Entry Core</a> (6 editions, $79) and the <a href="https://gccdesk.gumroad.com/l/gcc-tax-customs-legal-compliance-2027" target="_blank" rel="noopener">Tax, Customs &amp; Legal Compliance</a> set (6 editions, $69).</p></div>'
      + '</div>';

    html += '<div class="rc-actions">'
      + '<button class="btn btn-primary" type="button" id="rcCopyShare">Copy summary for LinkedIn or KakaoTalk</button>'
      + '<button class="btn btn-soft" type="button" id="rcCopyList">Copy full checklist</button>'
      + '<button class="btn btn-soft" type="button" id="rcPrint">Print or save as PDF</button>'
      + '<button class="btn btn-soft" type="button" id="rcReset">Start over</button>'
      + '<span class="rc-copied" id="rcCopied" role="status" aria-live="polite"></span>'
      + '</div>';

    html += '<p class="rc-disclaimer">General information only; not legal, tax or investment advice. Dates and thresholds come from the official authorities named in each item, with a 1 January 2027 reference date. Confirm with the authority before you file, ship or sign. Nothing you select is stored or sent anywhere.</p>';

    box.innerHTML = html;
    box.hidden = false;

    $('rcCopyShare').addEventListener('click', function () {
      copyText(shareSummary(state, lastResult), 'Summary copied. Paste it into LinkedIn, X or KakaoTalk.');
    });
    $('rcCopyList').addEventListener('click', function () {
      copyText(checklistText(state, lastResult), 'Checklist copied.');
    });
    $('rcPrint').addEventListener('click', function () { window.print(); });
    $('rcReset').addEventListener('click', function () {
      state = { markets: [], industry: null, stage: null, activities: [] };
      box.hidden = true;
      sync();
      $('rcTool').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    try { $('rcResTitle').focus({ preventScroll: true }); } catch (e) {}
    if (box.scrollIntoView) { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  function copyText(text, okMsg) {
    var msg = $('rcCopied');
    function done(ok) {
      if (!msg) { return; }
      msg.textContent = ok ? okMsg : 'Copy failed. Select the text and copy it manually.';
      window.setTimeout(function () { if (msg.textContent) { msg.textContent = ''; } }, 4000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', 'readonly');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  buildMarkets();
  buildIndustries();
  buildStages();
  buildActivities();
  sync();

  $('rcTool').addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('[data-market],[data-industry],[data-stage],[data-activity]') : null;
    if (!t || !this.contains(t)) { return; }
    var m = t.getAttribute('data-market');
    if (m) {
      var i = state.markets.indexOf(m);
      if (i === -1) { state.markets.push(m); } else { state.markets.splice(i, 1); }
      sync();
      return;
    }
    var ind = t.getAttribute('data-industry');
    if (ind) { state.industry = ind; sync(); return; }
    var st = t.getAttribute('data-stage');
    if (st) { state.stage = st; sync(); return; }
    var act = t.getAttribute('data-activity');
    if (act) {
      var j = state.activities.indexOf(act);
      if (j === -1) { state.activities.push(act); } else { state.activities.splice(j, 1); }
      sync();
    }
  });

  $('rcRun').addEventListener('click', function () {
    if (this.disabled) { return; }
    renderResults();
  });
})();
