(() => {
  'use strict';
  const D = window.SA3AR;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const day = iso => new Date(iso + 'T00:00:00');
  const fmt = iso => iso ? day(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '—';
  const commitUrl = h => `${D.repo}/commit/${D.hashes[h] || h}`;
  const hashLink = h => `<a class="hash" href="${commitUrl(h)}" target="_blank" rel="noopener">${h}</a>`;
  const linkHashes = s => esc(s).replace(/\b([0-9a-f]{7})\b/g, m => D.hashes[m] ? hashLink(m) : m);
  const svgEl = (tag, attrs = {}, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; };
  const A = Object.fromEntries(D.acts.map(a => [a.id, a]));
  const M = Object.fromEntries(D.members.map(m => [m.key, m]));

  /* ============ theme ============ */
  const setTheme = t => {
    document.documentElement.dataset.theme = t;
    $('meta[name="theme-color"]').content = t === 'dark' ? '#010102' : '#f6f9fc';
    try { localStorage.setItem('sa3ar-theme', t); } catch (e) {}
  };
  $('#theme').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

  /* ============ tooltip ============ */
  const tip = $('#tip');
  const showTip = (e, html) => {
    tip.innerHTML = html; tip.classList.add('on');
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let x = e.clientX + 14, y = e.clientY + 14;
    if (x + w > innerWidth - 10) x = e.clientX - w - 14;
    if (y + h > innerHeight - 10) y = e.clientY - h - 14;
    tip.style.left = Math.max(8, x) + 'px'; tip.style.top = Math.max(8, y) + 'px';
  };
  const hideTip = () => tip.classList.remove('on');
  const bindTip = (n, html) => { n.addEventListener('mousemove', e => showTip(e, typeof html === 'function' ? html() : html)); n.addEventListener('mouseleave', hideTip); };

  /* ============ drawer ============ */
  const drawer = $('#drawer'), scrim = $('#scrim');
  let lastFocus = null;
  const openDrawer = ({ kicker, title, html, wide = false, flush = false }) => {
    hideTip();
    lastFocus = document.activeElement;
    $('#d-kicker').textContent = kicker; $('#d-title').textContent = title;
    const body = $('#d-body'); body.innerHTML = html; body.classList.toggle('flush', flush); body.scrollTop = 0;
    drawer.classList.toggle('wide', wide);
    drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false');
    setTimeout(() => $('#d-close').focus(), 50);
  };
  const closeDrawer = () => {
    drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true');
    setTimeout(() => { if (!drawer.classList.contains('on')) $('#d-body').innerHTML = ''; }, 600);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  $('#d-close').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);

  /* ============ router / tabs ============ */
  const VIEWS = ['overview', 'guidance', 'schedule', 'critical', 'team', 'risks', 'vault'];
  const G = window.gsap || null;
  if (G && !reduce) document.documentElement.classList.add('gsap');
  const tabs = $$('.tab'), ind = $('.tab-ind');
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;   // desktop-only effects
  const MOBILE = () => innerWidth <= 768;
  const EASE = 'cubic-bezier(.22,1,.36,1)';
  const dockBtns = $$('#dock button'), dockInd = $('.dock-ind');
  const placeInd = () => {
    const t = tabs.find(x => x.getAttribute('aria-selected') === 'true');
    if (t && t.offsetWidth) {
      ind.style.width = t.offsetWidth + 'px';                               // width snaps; only transform animates
      if (G && !reduce && ind.dataset.ready) G.to(ind, { x: t.offsetLeft, duration: .9, ease: 'elastic.out(1, 0.62)', overwrite: true });
      else { if (G) G.set(ind, { x: t.offsetLeft }); else ind.style.transform = `translateX(${t.offsetLeft}px)`; ind.dataset.ready = 1; }
    }
    const d = dockBtns.find(x => x.getAttribute('aria-current') === 'true');
    if (d && d.offsetWidth) { dockInd.style.width = d.offsetWidth + 'px'; dockInd.style.transform = `translate3d(${d.offsetLeft}px,0,0)`; }
  };
  const rendered = {};
  const viewHooks = [];
  let current = null;
  const show = (v, push = true, dir = 0) => {
    if (!VIEWS.includes(v)) v = 'overview';
    if (v === current) return;
    const from = current; current = v;
    if (!dir && from) dir = VIEWS.indexOf(v) > VIEWS.indexOf(from) ? 1 : -1;
    tabs.forEach(t => { const on = t.dataset.view === v; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    dockBtns.forEach(b => b.setAttribute('aria-current', b.dataset.view === v));
    const prev = $('.view.on'), next = $(`.view[data-view="${v}"]`);
    // only the active view is ever displayed; heavy SVGs are built the first time a view opens
    $$('.view').forEach(s => s.classList.toggle('on', s === next));
    if (!rendered[v]) { rendered[v] = true; (RENDER[v] || (() => {}))(); }
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!reduce && from && next.animate) {
      const dx = MOBILE() ? 18 * dir : 0;
      next.animate([{ opacity: 0, transform: `translate3d(${dx}px,14px,0) scale(.992)` }, { opacity: 1, transform: 'none' }], { duration: 560, easing: EASE });
      const kids = $$('.stagger>*, .bento>*, .panel, .view-head, .showcase', next).slice(0, 14);
      kids.forEach((k, i) => k.animate([{ opacity: 0, transform: 'translate3d(0,16px,0)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: 40 + i * 28, easing: EASE, fill: 'backwards' }));
    }
    placeInd();
    if (v === 'overview') runCounters();
    viewHooks.forEach(h => h(v, from));
    if (push) history.replaceState(null, '', '#' + v);
  };
  dockBtns.forEach(b => b.addEventListener('click', () => show(b.dataset.view)));
  // swipe left / right between views on touch screens (not while panning a chart or reading a drawer)
  (() => {
    let x0 = 0, y0 = 0, t0 = 0, ok = false;
    const main = $('#main');
    main.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now();
      ok = e.touches.length === 1 && !e.target.closest('.pan, .scrollx, .pms, .sc-list, .seg, .filters, input') && !drawer.classList.contains('on'); }, { passive: true });
    main.addEventListener('touchend', e => {
      if (!ok) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Date.now() - t0 < 600 && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) {
        const i = VIEWS.indexOf(current) + (dx < 0 ? 1 : -1);
        if (i >= 0 && i < VIEWS.length) show(VIEWS[i], true, dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  })();
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.dataset.view));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); show(n.dataset.view);
    });
  });
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); show(g.dataset.go); } });
  addEventListener('hashchange', () => show(location.hash.slice(1), false));
  addEventListener('resize', placeInd);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('on')) return closeDrawer();
    if (e.target.matches('input,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^[1-7]$/.test(e.key)) show(VIEWS[+e.key - 1]);
    if (e.key === 't' || e.key === 'T') $('#theme').click();
  });

  /* ============ counters ============ */
  // odometer: every digit is a 0-9 column that rolls with transform only
  function odoSet(el, text) {
    if (!el._odo) { el._odo = true; el.innerHTML = ''; el.classList.add('odo'); }
    const chars = [...text];
    while (el.children.length > chars.length) el.removeChild(el.firstChild);
    while (el.children.length < chars.length) el.insertBefore(document.createElement('span'), el.firstChild);
    chars.forEach((c, i) => {
      const slot = el.children[i];
      if (/\d/.test(c)) {
        if (!slot.classList.contains('d')) { slot.className = 'd'; slot.innerHTML = '<span>' + [...'0123456789'].map(n => `<i>${n}</i>`).join('') + '</span>'; slot.firstChild.style.transform = 'translate3d(0,0,0)'; void slot.offsetWidth; }
        slot.firstChild.style.transitionDelay = (reduce ? 0 : (chars.length - i) * 40) + 'ms';
        slot.firstChild.style.transform = `translate3d(0,-${+c * 10}%,0)`;
      } else { slot.className = 's'; slot.textContent = c; }
    });
  }
  window.__odoSet = odoSet;
  function runCounters() {
    $$('[data-count]').forEach(n => { const v = (n.dataset.prefix || '') + n.dataset.count + (n.dataset.suffix || ''); odoSet(n, v.replace(/\d/g, '0')); requestAnimationFrame(() => requestAnimationFrame(() => odoSet(n, v))); });
  }
  function _oldCounters() {
    $$('[data-count]').forEach(n => {
      const to = +n.dataset.count, pre = n.dataset.prefix || '', suf = n.dataset.suffix || '';
      if (reduce) { n.textContent = pre + to + suf; return; }
      const t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - k, 4); n.textContent = pre + Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }

  /* ============ interactive price card ============ */
  // Rates as given by the team for this demo; installments use the app engine's 5% (core.dart payFee).
  const PAY = [
    { k: 'card', n: 'Card', r: 4.6 }, { k: 'fawry', n: 'Fawry', r: 2 }, { k: 'instapay', n: 'InstaPay', r: 0 },
    { k: 'vodafone', n: 'Vodafone Cash', r: 1.5 }, { k: 'inst', n: 'Installments', r: 5 }];
  const LISTED = 325;
  let shownTotal = 340;
  $('#pms').innerHTML = '<span class="pm-ind" aria-hidden="true"></span>' + PAY.map((p, i) => `<button class="pm" data-k="${p.k}" aria-pressed="${i === 0}">${p.n}<em>${p.r ? '+' + p.r + '%' : '0%'}</em></button>`).join('');
  const price = p => {
    const fee = Math.round(LISTED * p.r / 100 * 2) / 2; // same 0.5-EGP rounding as payFee()
    const total = LISTED + fee;
    $$('.pm').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === p.k));
    $('#q-fee-l').textContent = p.r ? `${p.n} fee (+${p.r}%)` : `${p.n} fee`;
    $('#q-fee').textContent = '+' + fee.toFixed(2);
    $('#q-fee-row').classList.toggle('zero', fee === 0);
    $('#q-add').style.setProperty('--fee', (fee / total).toFixed(4));
    $('#q-note').textContent = fee ? `${p.n} adds EGP ${fee % 1 ? fee.toFixed(2) : fee} on top of the listed price.` : 'No fee: you pay exactly the listed price.';
    shownTotal = total;
    odoSet($('#q-total'), total.toFixed(2));
    // spring pill glides to the chosen method
    const b = $(`.pm[data-k="${p.k}"]`), pi = $('.pm-ind');
    if (b && pi) { pi.style.width = b.offsetWidth + 'px'; pi.style.height = b.offsetHeight + 'px';
      if (G && !reduce && pi.dataset.ready) G.to(pi, { x: b.offsetLeft, y: b.offsetTop, duration: .8, ease: 'elastic.out(1, 0.6)', overwrite: true });
      else { if (G) G.set(pi, { x: b.offsetLeft, y: b.offsetTop }); else pi.style.transform = `translate(${b.offsetLeft}px,${b.offsetTop}px)`; pi.dataset.ready = 1; } }
  };
  $('#pms').addEventListener('click', e => { const b = e.target.closest('.pm'); if (b) price(PAY.find(p => p.k === b.dataset.k)); });
  price(PAY[0]);
  addEventListener('resize', () => price(PAY.find(p => $(`.pm[data-k="${p.k}"]`).getAttribute('aria-pressed') === 'true')));
  document.fonts && document.fonts.ready.then(() => price(PAY.find(p => $(`.pm[data-k="${p.k}"]`).getAttribute('aria-pressed') === 'true')));
  // foreground fee card: 3D tilt physics follows the pointer
  const fc = $('#feecard');
  if (!reduce && FINE) {
    const zone = $('.hero-stage');
    zone.addEventListener('mousemove', e => { const r = fc.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      fc.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg'); fc.style.setProperty('--rx', (-y * 12).toFixed(2) + 'deg'); });
    zone.addEventListener('mouseleave', () => { fc.style.setProperty('--ry', '0deg'); fc.style.setProperty('--rx', '0deg'); });
  }
  // hero 3D phone: spins beside the fee card from first paint; only stops while you are on another view or the browser tab is hidden
  const SC = [['search', 'Store Price Scraper', 'live'], ['fees', 'Checkout Fee Calculator', 'live'], ['deal', 'Sa3ar AI Assistant', 'live'], ['scan', 'Camera Scan & GPS', 'live'], ['builder', 'PC Builder', 'live']];
  $('#sc-list').innerHTML = SC.map(([k, n, st, tag], i) => `<button class="sc-chip ${st}" role="tab" data-k="${k}" aria-selected="${i === 0}"><i></i>${n}${tag ? ` <em>${tag}</em>` : ''}</button>`).join('');
  const stageEl = $('.hero-stage'), space = $('.space');
  const phone = window.Sa3arPhone.mountShowcase($('#showphone'), SC.map(x => x[0]), {
    every: 3400,
    onChange: k => $$('.sc-chip').forEach(b => b.setAttribute('aria-selected', b.dataset.k === k))
  });
  $$('.sc-chip').forEach(b => b.addEventListener('click', () => phone.snap(b.dataset.k)));
  const sp = $('#showphone');
  sp.addEventListener('click', () => phone.snap()); sp.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); phone.snap(); } });
  let heroVisible = true;
  const syncMotion = () => {
    const run = current === 'overview' && !document.hidden && (heroVisible || !MOBILE());
    stageEl.classList.toggle('paused', !run);
    run ? phone.resume() : phone.pause();
    space.classList.toggle('paused', current !== 'overview' && MOBILE() || document.hidden);
  };
  phone.resume();                                                         // alive on load
  new IntersectionObserver(es => es.forEach(e => { heroVisible = e.isIntersecting; syncMotion(); }), { rootMargin: '120px 0px' }).observe(stageEl);
  document.addEventListener('visibilitychange', syncMotion);
  viewHooks.push(syncMotion);

  /* ============ activity drawer (shared by Gantt, PERT table, network) ============ */
  const SLIP_NOTE = {
    A: 'Idea scoring ran one day over.', B: 'Customer interviews depended on other people’s time; the brief was still presented on 11 Nov, as planned.', C: 'The MVP list was finalised together with the pitch deck.',
    D: 'Took 19 days against 7 at worst, because design kept going while the screens were built.', E: 'The biggest slip on the critical path. A third of the stores answered plain requests with bot checks, so we built retries, a hidden WebView and per-store caches.',
    F: 'Started 10 days early, alongside E instead of after it. That fast-tracking (decision D4) won back most of the time E lost. The rehearsal still moved, from 23 to 28 Dec.', G: 'Firebase came first, then Supabase replaced it for one free backend with row-level security (CR-1).',
    H: 'Final screens were split by owner on 2–3 Dec and reworked on 8 Dec.', I: 'Ran next to E and F during the whole-team integration week.', J: 'Finished 5 days early in the integration week of 2–8 Dec.',
    K: 'Gemini and Maps were done on 8 Dec. Google Sign-In waited for its OAuth client, published on 21 Dec.', L: 'Camera and GPS both landed on 8 Dec, 3 days early.', M: 'In-app alerts and the cloud watchlist are done. Push and WhatsApp alerts were deferred (CR-3).',
    N: 'Dark mode and Arabic were done on 8 Dec. Landscape got its own layout on 21 Dec, after tutor feedback.', O: 'Tests kept growing with the app, so this ran until the last build instead of five days.',
    P: 'A full audit on 20 Dec found more to fix. The list closed at 126 bugs, all fixed, 4 days after plan.', Q: 'Report, risk log and plan were updated all the way through, so this shows 39 days for 8 days of planned work.',
    S: 'The session was held on 20 Dec. The result was not written down, so we do not count it as a sign-off.', R: 'The Week 12 rehearsal was planned for 23 Dec and held on 28 Dec, 5 days late. Slip is counted from the end of the planned preparation, 22 Dec.' };
  const RANGE = [day('2026-10-26'), day('2026-12-30')];
  const pct = iso => ((day(iso) - RANGE[0]) / (RANGE[1] - RANGE[0]) * 100).toFixed(2);
  const rail = (s, f, style) => s && f ? `<i style="left:${pct(s)}%;width:${Math.max(1, pct(f) - pct(s) + 1.6)}%;${style}"></i>` : '';
  function openActivity(id) {
    const a = A[id];
    const fin = a.af || a.ff;
    const html = `
      <div style="display:flex;gap:6px;flex-wrap:wrap">${a.crit ? '<span class="pill crit">Critical path</span>' : `<span class="pill">Slack ${a.slack} d</span>`}
        <span class="pill ${a.state.startsWith('done') ? 'ok' : a.state.includes('not ') ? 'warn' : 'accent'}">${esc(a.state)}</span>
        ${a.slip == null ? '' : a.slip > 0 ? `<span class="pill crit">+${a.slip} d late</span>` : `<span class="pill ok">${a.slip === 0 ? 'on plan' : -a.slip + ' d early'}</span>`}</div>
      <div class="d-sec"><h4>Planned vs actual</h4><div class="compare">
        <div class="row"><span>Planned</span><span class="rail">${rail(a.ps, a.pf, 'background:var(--planned)')}</span></div>
        <div class="row"><span>Actual</span><span class="rail">${rail(a.as_, a.af || (a.as_ ? D.status : null), 'background:var(--accent)')}${!a.af && a.ff ? rail(a.as_ ? D.status : a.fs, a.ff, 'background:repeating-linear-gradient(45deg,var(--accent) 0 2px,transparent 2px 5px);box-shadow:inset 0 0 0 1px var(--accent)') : ''}</span></div>
        <div class="row"><span></span><span class="mono" style="display:flex;justify-content:space-between;font-size:11px"><span>26 Oct</span><span>27 Nov</span><span>30 Dec</span></span></div></div></div>
      <dl class="kv">
        <dt>Owner</dt><dd>${esc(a.owner.replace(/\b(MR|MH|OA|YN|AS)\b/g, k => M[k].name))}</dd>
        <dt>Planned</dt><dd>${fmt(a.ps)} → ${fmt(a.pf)} · ${a.E} d</dd>
        <dt>Actual</dt><dd>${a.as_ ? fmt(a.as_) + (a.est ? ' (est.)' : '') + ' → ' + (a.af ? fmt(a.af) + ' · ' + ((day(a.af) - day(a.as_)) / 864e5 + 1).toFixed(0) + ' d' : 'in progress') : a.state === 'forecast' ? 'planned for 23 Dec' : 'no result recorded'}</dd>
        ${a.ff ? `<dt>Forecast finish</dt><dd>${fmt(a.ff)}</dd>` : ''}
        <dt>Finish variance</dt><dd style="color:${a.slip > 0 ? 'var(--critical)' : 'var(--success)'}">${a.slip == null || a.state === 'forecast' ? 'not recorded' : (a.slip > 0 ? '+' : '') + a.slip + ' days'}</dd>
        <dt>Effort</dt><dd>${a.planH == null ? 'not logged per activity' : `${a.planH} h planned · ${a.actH} h logged to 13 Dec`}</dd>
        <dt>Depends on</dt><dd>${a.preds.length ? a.preds.map(p => `<a href="#" data-act="${p}" style="color:var(--accent-ink)">${p} · ${esc(A[p].name.split(' (')[0])}</a>`).join('<br>') : 'Project start'}</dd></dl>
      <div class="d-sec"><h4>PERT estimate</h4><div class="math">
        O = <b>${a.O}</b> · M = <b>${a.M}</b> · P = <b>${a.P}</b> days<br>
        E = (${a.O} + 4×${a.M} + ${a.P}) ÷ 6 = <b>${a.E} d</b><br>
        σ = (${a.P} − ${a.O}) ÷ 6 = <b>${a.sd}</b> · σ² = <b>${(a.sd * a.sd).toFixed(2)}</b><br>
        ES <b>${a.ES}</b> · EF <b>${a.EF}</b> · LS <b>${a.LS}</b> · LF <b>${a.LF}</b> · slack <b>${a.slack}</b></div></div>
      <div class="d-sec"><h4>What happened</h4><p style="margin:0;color:var(--ink-2)">${esc(SLIP_NOTE[id] || '')}</p></div>
      <div class="d-sec"><h4>Evidence</h4><p style="margin:0;color:var(--ink-2);font-size:13.5px;line-height:1.7">${linkHashes(a.ev)}</p></div>`;
    openDrawer({ kicker: `Activity ${id}${a.crit ? ' · critical path' : ''}`, title: a.name, html });
    $$('[data-act]', $('#d-body')).forEach(l => l.addEventListener('click', e => { e.preventDefault(); openActivity(l.dataset.act); }));
  }

  /* ============ OVERVIEW ============ */
  function renderOverview() {
    const k = [['55', '', '', 'commits on GitHub, 28 Oct → 23 Dec'], ['5', '', '', 'contributors, each owning a folder'], ['585', '', '', 'automated tests passing in app 1.2.4'],
      ['38', '', '', 'store sources incl. Amazon EG & Noon EG'], ['56', '', 'd', 'planned critical path, 28 Oct → 22 Dec'], ['126', '', '', 'bugs found and fixed, 7 → 22 Dec']];
    $('#kpis').innerHTML = k.map(([n, p, s, l], i) => `<div class="card kpi hover" style="--i:${i}"><b data-count="${n}" data-prefix="${p}" data-suffix="${s}">0</b><span>${l}</span></div>`).join('');
    const stack = [['Flutter · Dart', 1], ['Supabase Auth + Postgres', 1], ['Google Sign-In', 1, 'Google API'], ['Google Maps links', 1, 'Google API'], ['Sa3ar AI', 1, 'Gemini'], ['Camera scan', 1], ['GPS delivery region', 1], ['Fingerprint & Face ID', 1, 'new']];
    const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>';
    const nav = (v, t, big, s) => `<div class="card click nav-card c3" data-go="${v}" role="link" tabindex="0"><div><div class="label">${t}</div><div class="big">${big}</div><p style="margin-top:6px">${s}</p></div><div class="go"><span>Open view</span>${arrow}</div></div>`;
    $('#charter').innerHTML = `
      <div class="card c5" style="--i:0"><div class="label">Deliverable 1 · Project charter <span class="pill">baseline 12 Nov</span></div>
        <h3 style="font-size:22px;letter-spacing:-.025em;line-height:1.3;font-weight:500">A top-up listed at <span style="text-decoration:line-through;text-decoration-color:var(--critical);color:var(--ink-3)">EGP 325</span> costs EGP 340 once the card fee is added. Sa3ar shows that number before you pay.</h3>
        <p style="margin-top:14px">Sponsor: MS3106 &amp; Mobile Programming tutors, EUE · PM: Mohamed Rabiea · Budget: 450 hours and EGP 0 over 56 days.</p></div>
      <div class="card c7" style="--i:1"><div class="label">Objectives</div><ol class="ol">
        <li>Rank offers from at least 10 Egyptian stores by final price: <span class="mono" style="font-size:12.5px">base + payment fee + delivery − cashback</span>. In the 22 Dec sync, 34 of 38 answered.</li>
        <li>Meet every Mobile Programming rubric item: Supabase, Google APIs, AI, camera, GPS, dark mode.</li>
        <li>Present plan against actual in ten minutes at the Week 12 rehearsal (M6, planned 23 Dec, held 28 Dec).</li></ol></div>
      <div class="card c4" style="--i:2"><div class="label">Scope · in</div><p>Search across stores · final-price breakdown · payment choice · verified sellers · watchlist &amp; alerts · accounts · PC builder · AI assistant · camera scanner · GPS delivery · Arabic/English · light/dark</p>
        <div class="label" style="margin-top:16px">Scope · out</div><p>Buying inside the app · iOS release · server-side scraping · WhatsApp and push alerts (deferred, CR-3)</p></div>
      <div class="card c4" style="--i:3"><div class="label">Tech stack <span style="display:flex;gap:10px;font-size:11.5px"><span><i class="dot ok"></i> in app 1.2.4</span></span></div>
        <div class="chips">${stack.map(([n, live, t]) => `<span class="chip"><i class="dot ${live ? 'ok' : 'hollow'}"></i>${n}${t ? ` <em>${t}</em>` : ''}</span>`).join('')}</div></div>
      <div class="card c4" style="--i:4"><div class="label">Success criteria</div><ol class="ol" style="font-size:13.5px">
        <li>Final price matches the store checkout within the difference agreed with our customer.</li><li>Cached results in under 1 second on mobile data.</li>
        <li>At least 10 stores ranked by final price.</li><li>Our customer passes the acceptance test and signs it off.</li></ol></div>
      ${nav('schedule', 'Schedule & PERT', '+13 d', 'Biggest slip on the critical path: live store data.')}
      ${nav('critical', 'Critical path & architecture', '56 days', 'A → B → C → E → F → I → J → P → S → R')}
      ${nav('team', 'Team & Git', '55 commits', 'Five contributors, each owning a folder.')}
      ${nav('risks', 'Risks & SDLC', '17 risks', 'Eleven happened, three are still open.')}
      <div class="card c7"><div class="label">New since 8 Dec <span class="pill">app 1.1.0 → 1.2.4</span></div><table class="table rel">${D.news.releases.map(([v, d, t]) => `<tr><td class="m"><b>${v}</b><br><span style="color:var(--ink-3)">${d}</span></td><td>${t}</td></tr>`).join('')}</table></div>
      <div class="card c5"><div class="label">126 bugs, all fixed <span>by area</span></div><div class="prob bugs">${D.news.bugs.map(([n, c], i) => `<div><span>${n}</span><span class="bar-track"><i style="width:${c / 20 * 100}%;animation-delay:${i * .04}s"></i></span><span class="mono" style="text-align:right">${c}</span></div>`).join('')}</div>
        <p style="margin-top:14px;font-size:13px">Counted from 7 to 22 Dec. Most got a failing test before the fix.</p></div>`;
    $$('#charter .nav-card').forEach(c => c.addEventListener('keydown', e => { if (e.key === 'Enter') show(c.dataset.go); }));
    $$('#charter>*').forEach((c, i) => c.style.setProperty('--i', i));
  }

  /* ============ SCHEDULE ============ */
  function renderSchedule() {
    const svg = $('#gantt');
    const start = RANGE[0], end = RANGE[1];
    const days = (end - start) / 864e5 + 1;
    const LEFT = 14, PX = 13.2, TOP = 46, ROW = 32;
    const W = LEFT + days * PX + 104;
    const rows = [...D.acts.map(a => ({ a })), ...D.ms.map(m => ({ m }))];
    const H = TOP + rows.length * ROW + 24;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    const lab = $('#g-labels'); let lh = '<div class="head"></div>';
    const x = iso => LEFT + ((day(iso) - start) / 864e5) * PX;
    const defs = svgEl('defs', {}, svg);
    const pat = svgEl('pattern', { id: 'hatch', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    svgEl('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: 'var(--accent)', 'stroke-width': 2.4 }, pat);
    const sx = x(D.status) + PX / 2;
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      if (d.getDay() !== 1) continue;
      const gx = LEFT + ((d - start) / 864e5) * PX;
      svgEl('line', { x1: gx, y1: TOP - 10, x2: gx, y2: H - 16, stroke: 'var(--hairline)' }, svg);
      if (Math.abs(gx + 20 - sx) > 52) svgEl('text', { x: gx + 4, y: TOP - 16, class: 't3 mono', 'font-size': 10.5 }, svg).textContent = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
    }
    svgEl('rect', { x: sx - 30, y: 6, width: 60, height: 18, rx: 9, fill: 'var(--accent)' }, svg);
    svgEl('text', { x: sx, y: 19, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 600, fill: 'var(--on-accent)' }, svg).textContent = fmt(D.status);
    svgEl('line', { x1: sx, y1: 24, x2: sx, y2: H - 16, stroke: 'var(--accent)', 'stroke-dasharray': '3 3', 'stroke-opacity': .7 }, svg);
    const ypos = {};
    rows.forEach((r, k) => ypos[(r.a || r.c || r.m).id] = TOP + k * ROW);
    const deps = svgEl('g', { 'stroke-opacity': .5 }, svg);
    D.acts.forEach(a => a.preds.forEach(p => {
      const x1 = x(A[p].pf) + PX, y1 = ypos[p] + 9, x2 = x(a.ps), y2 = ypos[a.id] + 9;
      svgEl('path', { d: `M${x1},${y1}H${x1 + 5}V${y2}H${x2 - 1}`, fill: 'none', stroke: 'var(--ink-4)', 'data-a': a.id, 'data-p': p }, deps);
    }));
    const bar = (g, x1, x2, y, h, fill, extra = {}) => svgEl('rect', Object.assign({ x: x1, y, width: Math.max(x2 - x1, 4), height: h, rx: 3, fill, class: 'g-bar' }, extra), g);
    rows.forEach((r, k) => {
      const y = TOP + k * ROW;
      const g = svgEl('g', { class: 'g-row' }, svg);
      svgEl('rect', { class: 'hit', x: 0, y: y - 2, width: W, height: ROW, rx: 6 }, g);
      if (r.a) {
        const a = r.a; g.dataset.crit = a.crit; g.dataset.id = a.id; g.setAttribute('tabindex', 0); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `${a.id} ${a.name}, open details`);
        const nm = a.name.split(' (')[0];
        lh += `<div class="gl${a.crit ? ' crit' : ''}" data-act="${a.id}" data-crit="${a.crit}" title="${esc(a.name)}"><b>${esc(nm)}</b><span>${a.id} · ${esc(a.owner)}</span></div>`;
        bar(g, x(a.ps), x(a.pf) + PX, y + 2, 8, 'var(--planned)');
        if (a.as_) {
          bar(g, x(a.as_), x(a.af || D.status) + PX, y + 13, 10, 'var(--accent)', { style: 'animation-delay:.12s' });
          if (!a.af && a.ff) bar(g, x(D.status) + PX, x(a.ff) + PX, y + 13, 10, 'url(#hatch)', { stroke: 'var(--accent)', 'stroke-width': 1, class: 'g-bar g-fc', style: 'animation-delay:.25s' });
        } else if (a.fs) bar(g, x(a.fs), x(a.ff) + PX, y + 13, 10, 'url(#hatch)', { stroke: 'var(--accent)', 'stroke-width': 1, class: 'g-bar g-fc', style: 'animation-delay:.25s' });
        const endx = Math.max(x(a.pf) + PX, x(a.af || a.ff || a.pf) + PX);
        const fc = a.state === 'forecast', tx = !fc && endx > sx - 40 && endx < sx + 30 ? Math.max(sx, endx) + 6 : endx + 6;
        svgEl('text', { x: tx, y: y + 22, 'font-size': 10.5, 'font-weight': 600, class: 'mono', fill: a.slip == null || a.slip > 3 ? 'var(--critical)' : 'var(--ink-3)' }, g).textContent = a.slip == null ? 'no result' : fc ? 'forecast' : a.slip > 0 ? `+${a.slip}d` : `${a.slip}d`;
        const open = () => { $$('.g-row.sel', svg).forEach(n => n.classList.remove('sel')); g.classList.add('sel'); openActivity(a.id); };
        g.addEventListener('click', open); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
        bindTip(g, `<b>${a.id} · ${esc(nm)}</b><br>Planned ${fmt(a.ps)} → ${fmt(a.pf)} · ${a.slip == null ? 'no result recorded' : fc ? 'forecast' : (a.slip > 0 ? '+' : '') + a.slip + ' d'}<br><span style="color:var(--ink-3)">Click for PERT maths &amp; commits</span>`);
      } else {
        const m = r.m; g.dataset.crit = 'true';
        lh += `<div class="gl ms" data-crit="true"><b>${m.id} · ${esc(m.name)}</b><span>milestone</span></div>`;
        const dia = (cx, fill, stroke) => svgEl('path', { d: `M${cx},${y + 6} l7,7 l-7,7 l-7,-7z`, fill, stroke, 'stroke-width': 1.6 }, g);
        dia(x(m.plan) + PX / 2, 'var(--planned)', 'none');
        if (m.act) dia(x(m.act) + PX / 2, m.fc ? 'var(--surface-1)' : 'var(--accent)', 'var(--accent)');
        const sl = m.act ? Math.round((day(m.act) - day(m.plan)) / 864e5) : null;
        svgEl('text', { x: Math.max(x(m.plan), x(m.act || m.plan)) + PX + 10, y: y + 17, 'font-size': 10.5, class: 'mono', fill: sl == null || sl > 0 ? 'var(--critical)' : 'var(--ink-3)' }, g).textContent = sl == null ? 'no written sign-off' : sl > 0 ? `+${sl}d actual` : sl < 0 ? `${-sl}d early` : (m.fc ? 'forecast' : 'on plan');
        bindTip(g, `<b>${m.id} · ${esc(m.name)}</b><br>Planned ${fmt(m.plan)} · ${m.act ? (m.fc ? 'forecast ' : 'actual ') + fmt(m.act) : m.note}`);
      }
    });
    lab.innerHTML = lh;
    $$('.gl[data-act]', lab).forEach(l => l.addEventListener('click', () => openActivity(l.dataset.act)));
    const seg = (id, fn) => $$(`#${id} button`).forEach(b => b.addEventListener('click', () => { $$(`#${id} button`).forEach(q => q.setAttribute('aria-pressed', q === b)); fn(b.dataset.v); }));
    seg('g-filter', v => {
      $$('.g-row', svg).forEach(r => r.classList.toggle('dim', v === 'crit' && r.dataset.crit !== 'true'));
      $$('.gl', lab).forEach(r => r.classList.toggle('dim', v === 'crit' && r.dataset.crit !== 'true'));
      $$('path[data-a]', svg).forEach(p => { const a = A[p.dataset.a], q = A[p.dataset.p]; p.style.opacity = v === 'crit' && !(a.crit && q.crit && q.EF === a.ES) ? .06 : ''; });
    });
    seg('g-fc', v => $$('.g-fc', svg).forEach(r => r.style.opacity = v === 'off' ? 0 : 1));

    $('#pert').innerHTML = `<thead><tr><th>ID</th><th>Activity</th><th>O</th><th>M</th><th>P</th><th>E</th><th>σ</th><th>Slack</th><th>Slip</th></tr></thead><tbody>${
      D.acts.map(a => `<tr class="click" data-act="${a.id}" tabindex="0"><td class="m">${a.crit ? `<span style="color:var(--critical)">${a.id}</span>` : a.id}</td><td>${esc(a.name.split(' (')[0])}</td><td class="m">${a.O}</td><td class="m">${a.M}</td><td class="m">${a.P}</td><td class="m"><b>${a.E}</b></td><td class="m">${a.sd.toFixed(2)}</td><td class="m">${a.slack}</td><td class="m" style="color:${a.slip > 3 ? 'var(--critical)' : 'var(--ink-3)'}">${a.slip == null || a.state === 'forecast' ? '–' : (a.slip > 0 ? '+' : '') + a.slip}</td></tr>`).join('')}</tbody>`;
    $$('#pert tr.click').forEach(r => { r.addEventListener('click', () => openActivity(r.dataset.act)); r.addEventListener('keydown', e => { if (e.key === 'Enter') openActivity(r.dataset.act); }); });
    $('#cp-math').innerHTML = `${D.crit.join(' → ')}<br>${D.crit.map(i => A[i].E).join(' + ')} = <b>${D.finish} days</b><br>variance <b>${D.cpvar}</b> · σ <b>${D.cpsd}</b> days`;
    $('#prob').innerHTML = [['22 Dec', 50], ['24 Dec', 70], ['26 Dec', 85], ['28 Dec', 94]].map(([d, p], i) => `<div><span>${d}</span><span class="bar-track"><i style="width:${p}%;animation-delay:${i * .1}s"></i></span><span class="mono" style="text-align:right">${p}%</span></div>`).join('');
    $('#ms').innerHTML = D.ms.map(m => { const sl = m.act ? Math.round((day(m.act) - day(m.plan)) / 864e5) : null; return `<div><span class="id">${m.id}</span><span>${esc(m.name)}<br><span style="font-size:12px;color:var(--ink-3)">plan ${fmt(m.plan)} · ${m.act ? (m.fc ? 'forecast ' : 'actual ') + fmt(m.act) : m.note}</span></span><span class="pill ${sl == null ? 'warn' : sl > 0 ? 'crit' : m.fc ? '' : 'ok'}">${sl == null ? 'not signed' : sl > 0 ? '+' + sl + ' d' : sl < 0 ? -sl + ' d early' : m.fc ? 'forecast' : 'on plan'}</span></div>`; }).join('');
    $('#crs').innerHTML = D.crs.map(c => `<div><span class="id">${c.id}</span><span>${esc(c.name)}</span></div>`).join('');
  }

  /* ============ CRITICAL PATH + ARCHITECTURE ============ */
  function renderCritical() {
    // ---- AoN network
    const svg = $('#net');
    const level = { A: 1, B: 2, C: 3, D: 4, E: 4, G: 4, Q: 4, H: 5, F: 5, K: 5, N: 6, I: 6, M: 7, L: 7, J: 7, O: 7, P: 8, S: 9, R: 10 };
    const row = { A: 2, B: 2, C: 2, E: 2, F: 2, I: 2, J: 2, P: 2, S: 2, R: 2, D: 1, H: 1, N: 1, L: 1, M: 0, G: 3, K: 3, O: 3, Q: 4 };
    const NW = 112, NH = 90, CX = 134, CY = 108, X0 = 50, Y0 = 18;
    const pos = {}; for (const k in level) pos[k] = [X0 + (level[k] - 1) * CX, Y0 + row[k] * CY];
    pos._0 = [8, Y0 + 2 * CY + NH / 2 - 12]; pos._1 = [X0 + 9 * CX + NW + 18, Y0 + 2 * CY + NH / 2 - 12];
    const W = pos._1[0] + 46, H = Y0 + 4 * CY + NH + 22;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.minWidth = '1240px';
    const defs = svgEl('defs', {}, svg);
    [['an', 'var(--ink-4)'], ['ac', 'var(--critical)']].forEach(([id, c]) => { const m = svgEl('marker', { id, viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: 'auto' }, defs); svgEl('path', { d: 'M0,0L8,4L0,8z', fill: c }, m); });
    const out = id => id[0] === '_' ? [pos[id][0] + 24, pos[id][1] + 12] : [pos[id][0] + NW, pos[id][1] + NH / 2];
    const inn = id => id[0] === '_' ? [pos[id][0], pos[id][1] + 12] : [pos[id][0], pos[id][1] + NH / 2];
    const edges = [['_0', 'A'], ...D.acts.flatMap(a => a.preds.map(p => [p, a.id])), ['R', '_1']];
    const eg = svgEl('g', {}, svg);
    edges.forEach(([p, q]) => {
      const crit = (p === '_0' || A[p].crit) && (q === '_1' || A[q].crit) && (p === '_0' || q === '_1' || A[p].EF === A[q].ES);
      const [x1, y1] = out(p), [x2, y2] = inn(q), mx = (x1 + x2) / 2;
      svgEl('path', { d: `M${x1},${y1}C${mx},${y1} ${mx},${y2} ${x2 - 2},${y2}`, class: 'edge' + (crit ? ' crit' : ''), 'marker-end': `url(#${crit ? 'ac' : 'an'})`, 'data-p': p, 'data-q': q }, eg);
    });
    ['_0', '_1'].forEach(id => { const [x, y] = pos[id]; svgEl('circle', { cx: x + 12, cy: y + 12, r: 11, fill: 'var(--critical)' }, svg); svgEl('text', { x: x + 12, y: y + 42, 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 600 }, svg).textContent = id === '_0' ? 'Start' : 'End'; svgEl('text', { x: x + 12, y: y + 56, 'text-anchor': 'middle', 'font-size': 10.5, class: 't3 mono' }, svg).textContent = id === '_0' ? 'day 0' : 'day ' + D.finish; });
    const preds = id => { const s = new Set(); const go = i => (A[i] ? A[i].preds : []).forEach(p => { if (!s.has(p)) { s.add(p); go(p); } }); go(id); return s; };
    const succs = id => { const s = new Set(); const go = i => D.acts.filter(a => a.preds.includes(i)).forEach(a => { if (!s.has(a.id)) { s.add(a.id); go(a.id); } }); go(id); return s; };
    const trace = id => {
      const keep = id ? new Set([id, ...preds(id), ...succs(id), '_0', '_1']) : null;
      $$('.node', svg).forEach(n => n.classList.toggle('dim', !!keep && !keep.has(n.dataset.id)));
      $$('.edge', svg).forEach(e => e.classList.toggle('dim', !!keep && !(keep.has(e.dataset.p) && keep.has(e.dataset.q))));
    };
    D.acts.forEach(a => {
      const [x, y] = pos[a.id];
      const g = svgEl('g', { class: 'node' + (a.crit ? ' crit' : ''), 'data-id': a.id, tabindex: 0, role: 'button', 'aria-label': `${a.id} ${a.name}` }, svg);
      svgEl('rect', { class: 'box', x, y, width: NW, height: NH, rx: 10 }, g);
      const ln = yy => svgEl('line', { x1: x, y1: yy, x2: x + NW, y2: yy, stroke: a.crit ? 'var(--critical)' : 'var(--hairline-strong)', 'stroke-opacity': a.crit ? .4 : 1 }, g);
      ln(y + 23); ln(y + NH - 23);
      const t = (tx, ty, s, o = {}) => { svgEl('text', Object.assign({ x: tx, y: ty, 'text-anchor': 'middle', 'font-size': 11, class: 'mono t3' }, o), g).textContent = s; };
      t(x + 16, y + 16, a.ES); t(x + NW / 2, y + 16, a.E + ' d', { class: 'mono', 'font-weight': 700, 'font-size': 12 }); t(x + NW - 16, y + 16, a.EF);
      t(x + 16, y + NH - 8, a.LS); t(x + NW / 2, y + NH - 8, 'S ' + a.slack, { class: 'mono', 'font-weight': a.crit ? 700 : 400, fill: a.crit ? 'var(--critical)' : 'var(--ink-3)' }); t(x + NW - 16, y + NH - 8, a.LF);
      svgEl('text', { x: x + 9, y: y + 44, 'font-size': 14, 'font-weight': 700 }, g).textContent = a.id;
      const words = a.name.split(' (')[0].split(' '), lines = [''];
      words.forEach(w => { if ((lines.at(-1) + ' ' + w).trim().length > 13) lines.push(w); else lines[lines.length - 1] = (lines.at(-1) + ' ' + w).trim(); });
      lines.slice(0, 2).forEach((l, i) => { svgEl('text', { x: x + 24, y: y + 44 + i * 14, 'font-size': 12 }, g).textContent = l + (i === 1 && lines.length > 2 ? '…' : ''); });
      g.addEventListener('mouseenter', () => trace(a.id)); g.addEventListener('mouseleave', () => trace(null));
      g.addEventListener('focus', () => trace(a.id)); g.addEventListener('blur', () => trace(null));
      g.addEventListener('click', () => openActivity(a.id)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openActivity(a.id); } });
    });
    $('#cp-title').textContent = `critical path · ${D.crit.join(' → ')} = ${D.finish} days`;

    // ---- architecture (aggregated from real import lines in lib/)
    const arch = $('#arch');
    const tree = Object.fromEntries(D.tree.map(t => [t.key, t]));
    const L = [
      { id: 'main', x: 20, y: 172, t: 'main.dart', s: 'entry · Supabase init', key: 'main' },
      { id: 'screens', x: 214, y: 172, t: 'screens/', s: '12 screens', key: 'screens' },
      { id: 'widgets', x: 408, y: 172, t: 'widgets/', s: '22 widgets', key: 'widgets' },
      { id: 'core', x: 602, y: 172, t: 'core/', s: 'state · AI · cloud · lock', key: 'core' },
      { id: 'engine', x: 796, y: 82, t: 'engine/', s: 'fees · fetch · deal check', key: 'engine' },
      { id: 'data', x: 796, y: 268, t: 'data/', s: 'models · repository', key: 'data' },
      { id: 'stores', x: 992, y: 20, t: 'Store websites', s: 'http · html · WebView', ext: 1 },
      { id: 'prefs', x: 992, y: 124, t: 'Device cache', s: 'shared_preferences', ext: 1 },
      { id: 'fs', x: 992, y: 228, t: 'Supabase', s: 'tables · AI function', ext: 1 },
      { id: 'auth', x: 992, y: 332, t: 'Supabase Auth', s: 'Google Sign-In', ext: 1 }];
    const NWa = 166, NHa = 64;
    const byId = Object.fromEntries(L.map(n => [n.id, n]));
    const E = [['main', 'screens', 'welcome_screen'], ['main', 'widgets', 'app_scaffold'], ['main', 'core', 'app_state, theme'], ['main', 'engine', 'live (hidden WebView)'],
      ['screens', 'widgets', 'product_card, pill_chip …'], ['screens', 'core', 'app_state, strings, theme'], ['screens', 'engine', 'builder, core, insight'], ['screens', 'data', 'models'],
      ['widgets', 'screens', 'app_scaffold → 6 screens'], ['widgets', 'core', 'app_state, theme'], ['widgets', 'engine', 'builder, core, insight'], ['widgets', 'data', 'models'],
      ['core', 'engine', 'core, live, builder, insight'], ['core', 'data', 'models, sa3ar_repository'], ['core', 'auth', 'cloud: email + Google Sign-In'], ['data', 'core', 'cloud'], ['core', 'prefs', 'saved settings'], ['core', 'fs', 'ai, cloud'],
      ['engine', 'stores', 'live.dart'], ['engine', 'prefs', '72 h price cache'], ['data', 'fs', 'sa3ar_repository'], ['data', 'auth', 'current user']];
    const W2 = 1170, H2 = 420;
    arch.setAttribute('viewBox', `0 0 ${W2} ${H2}`); arch.style.minWidth = '1000px';
    const d2 = svgEl('defs', {}, arch);
    [['aa', 'var(--ink-4)'], ['ah', 'var(--accent)']].forEach(([id, c]) => { const m = svgEl('marker', { id, viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: 'auto' }, d2); svgEl('path', { d: 'M0,0L8,4L0,8z', fill: c }, m); });
    const eg2 = svgEl('g', {}, arch);
    E.forEach(([f, t, why]) => {
      const a = byId[f], b = byId[t];
      let d;
      if (b.x > a.x) {
        const x1 = a.x + NWa, y1 = a.y + NHa / 2, x2 = b.x, y2 = b.y + NHa / 2;
        const skip = Math.round((b.x - a.x) / 194) - 1;
        if (skip > 0 && Math.abs(y1 - y2) < 4) { const lift = 42 + skip * 26; d = `M${a.x + NWa / 2},${a.y} C${a.x + NWa / 2},${a.y - lift} ${b.x + NWa / 2},${b.y - lift} ${b.x + NWa / 2},${b.y - 2}`; }
        else { const mx = (x1 + x2) / 2; d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2 - 2},${y2}`; }
      } else { const x1 = a.x + NWa / 2, x2 = b.x + NWa / 2, y = a.y + NHa, y2 = b.y + NHa, low = Math.max(y, y2) + 70; d = `M${x1},${y} C${x1},${low} ${x2},${low} ${x2},${y2 + 2}`; }
      const p = svgEl('path', { d, class: 'edge', 'marker-end': 'url(#aa)', 'data-f': f, 'data-t': t }, eg2);
      p.dataset.why = why;
    });
    const hl = id => {
      $$('.edge', arch).forEach(e => { const on = id && (e.dataset.f === id || e.dataset.t === id); e.classList.toggle('hot', !!on); e.setAttribute('marker-end', on ? 'url(#ah)' : 'url(#aa)'); e.classList.toggle('dim', !!id && !on); });
      const keep = id ? new Set([id, ...E.filter(e => e[0] === id || e[1] === id).flat()]) : null;
      $$('.node', arch).forEach(n => n.classList.toggle('dim', !!keep && !keep.has(n.dataset.id)));
    };
    L.forEach(n => {
      const g = svgEl('g', { class: 'node', 'data-id': n.id, tabindex: 0, role: 'button', 'aria-label': n.t }, arch);
      svgEl('rect', { class: 'box', x: n.x, y: n.y, width: NWa, height: NHa, rx: 10, ...(n.ext ? { 'stroke-dasharray': '4 3' } : {}) }, g);
      svgEl('text', { x: n.x + 14, y: n.y + 26, 'font-size': 13.5, 'font-weight': 600, class: n.ext ? '' : 'mono' }, g).textContent = n.t;
      svgEl('text', { x: n.x + 14, y: n.y + 45, 'font-size': 11.5, class: 't3' }, g).textContent = n.s;
      if (!n.ext) {
        const t = tree[n.key], owners = [...new Set([t.owner, ...t.files.filter(f => f[2]).map(f => f[2])])];
        const bw = owners.length > 2 ? 22 : 28;
        owners.forEach((o, i) => { const bx = n.x + NWa - 6 - bw - i * (bw + (bw < 28 ? 3 : 6)); svgEl('rect', { x: bx, y: n.y + 10, width: bw, height: 17, rx: 4, fill: 'var(--accent-soft)' }, g); svgEl('text', { x: bx + bw / 2, y: n.y + 22, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 600, class: 'mono', fill: 'var(--accent-ink)' }, g).textContent = o; });
      }
      g.addEventListener('mouseenter', () => hl(n.id)); g.addEventListener('mouseleave', () => hl(null));
      g.addEventListener('focus', () => hl(n.id)); g.addEventListener('blur', () => hl(null));
      const open = () => {
        const outE = E.filter(e => e[0] === n.id), inE = E.filter(e => e[1] === n.id);
        let html = '';
        if (!n.ext) {
          const t = tree[n.key], total = t.files.reduce((s, f) => s + f[1], 0);
          html += `<dl class="kv"><dt>Folder</dt><dd class="mono">${t.dir}/</dd><dt>Owner</dt><dd>${M[t.owner].name} <span class="mono" style="color:var(--ink-3)">@${M[t.owner].handle}</span></dd><dt>Commit</dt><dd>${hashLink(t.hash)}</dd><dt>Size</dt><dd>${t.files.length} files · ${total.toLocaleString()} lines</dd></dl>
            <div class="d-sec"><h4>Files</h4><table class="table">${t.files.map(f => `<tr><td class="m">${f[0]}</td><td class="m" style="text-align:right">${f[1]}</td><td style="text-align:right">${f[2] ? `<span class="ini">${f[2]}</span> ${hashLink(f[3])}` : ''}</td></tr>`).join('')}</table></div>`;
        }
        html += `<div class="d-sec"><h4>Depends on</h4>${outE.length ? `<table class="table">${outE.map(e => `<tr><td>${byId[e[1]].t}</td><td class="m" style="color:var(--ink-3)">${esc(e[2])}</td></tr>`).join('')}</table>` : '<p class="note">Nothing — a leaf.</p>'}</div>
          <div class="d-sec"><h4>Used by</h4>${inE.length ? `<table class="table">${inE.map(e => `<tr><td>${byId[e[0]].t}</td><td class="m" style="color:var(--ink-3)">${esc(e[2])}</td></tr>`).join('')}</table>` : '<p class="note">Nothing imports it.</p>'}</div>`;
        if (n.id === 'widgets') html += '<p class="note">app_scaffold.dart lives in widgets/ but imports six screens, so widgets/ and screens/ depend on each other. Moving the scaffold into screens/ would remove that loop.</p>';
        openDrawer({ kicker: n.ext ? 'External service' : 'Layer · lib/', title: n.t, html });
      };
      g.addEventListener('click', open); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    $$('.edge', arch).forEach(e => bindTip(e, () => `<b>${byId[e.dataset.f].t} → ${byId[e.dataset.t].t}</b><br><span class="mono" style="font-size:11.5px">${esc(e.dataset.why)}</span>`));
  }

  /* ============ TEAM ============ */
  const COMMITS = [
    ['35d2572', 'MR', '9 Nov', 'Price engine, catalog and search', ['engine', 'main']], ['fcb518b', 'MR', '30 Nov', 'Engine rewrite + engine tests', ['engine']],
    ['a99538e', 'MR', '2 Dec', 'engine/, data/, main.dart', ['engine', 'data', 'main']], ['053aa81', 'MR', '2 Dec', 'Engine tests + fixtures', ['tests']],
    ['3782af1', 'MH', '2 Dec', 'core/: state, theme, strings', ['core']], ['76f5f8a', 'OA', '3 Dec', '5 screens', ['screens']],
    ['e18f40e', 'YN', '3 Dec', 'Welcome + Sources screens', ['screens']], ['4ef523c', 'YN', '3 Dec', 'App, builder, UI tests', ['tests']], ['6048c32', 'AS', '3 Dec', '8 widgets', ['widgets']],
    ['9379641', 'MR', '4 Dec', 'pubspec.yaml restored', ['main']], ['494d8a5', 'MR', '8 Dec', 'Engine rework, Supabase AI + tables', ['engine', 'data', 'main', 'supabase']],
    ['b023ea2', 'OA', '8 Dec', 'AI assistant + camera scanner screens', ['screens']], ['a4e412c', 'YN', '8 Dec', '101 tests in test/, theme + hero widgets', ['tests', 'core', 'widgets']],
    ['c3765ff', 'MR', '8 Dec', 'Old tests/ folder removed', ['tests']], ['c22514c', 'AS', '8 Dec', 'GPS locator, closest store, AI orb', ['widgets', 'core']],
    ['00be2b6', 'MH', '8 Dec', 'AI client + tools, Supabase cloud sync', ['core']],
    ['6ad9bbc', 'MR', '23 Dec', '1.2.4 engine, deal check, AI function', ['engine', 'data', 'main', 'supabase']],
    ['c35a740', 'MH', '23 Dec', '1.2.4 state, AI tools, fingerprint lock', ['core']],
    ['b2c93e6', 'OA', '23 Dec', '1.2.4 screens, compare, cart split', ['screens', 'widgets']]];
  const FOLDERS = ['main', 'core', 'data', 'engine', 'screens', 'widgets', 'tests', 'supabase'];
  function openMember(key) {
    const m = M[key];
    const mine = COMMITS.filter(c => c[1] === key);
    const folders = [...new Set(mine.flatMap(c => c[4]))];
    const html = `
      <div style="display:flex;gap:14px;align-items:center"><div class="avatar" style="width:48px;height:48px;border-radius:12px;display:grid;place-items:center;font:600 15px var(--mono);background:var(--accent-soft);color:var(--accent-ink)">${key}</div>
        <div><a class="mono" style="color:var(--accent-ink);text-decoration:none" href="https://github.com/${m.handle}" target="_blank" rel="noopener">@${m.handle}</a><div style="color:var(--ink-3);font-size:13.5px">${esc(m.role)}</div></div></div>
      <dl class="kv"><dt>Commits</dt><dd>${m.commits}</dd><dt>Lines added</dt><dd>${m.lines.toLocaleString()}</dd><dt>Folders</dt><dd class="mono">${folders.map(f => f === 'main' ? 'lib/main.dart' : f === 'tests' ? 'test/' : f === 'supabase' ? 'supabase/' : 'lib/' + f + '/').join(' · ')}</dd><dt>Owns next</dt><dd>${esc(m.next)}</dd></dl>
      <div class="d-sec"><h4>What they built</h4><p style="margin:0;color:var(--ink-2)">${esc(m.built)}</p></div>
      <div class="d-sec"><h4>Commits</h4><table class="table">${mine.map(c => `<tr><td>${hashLink(c[0])}</td><td class="m" style="color:var(--ink-3)">${c[2]}</td><td>${esc(c[3])}</td></tr>`).join('')}${key === 'MR' ? '<tr><td colspan="3" class="note">+ ${m.commits - mine.length} more: repo setup, uploads, clean-ups and the Phase 2 report (28 Oct – 13 Dec)</td></tr>' : ''}</table></div>`;
    openDrawer({ kicker: 'Contributor', title: m.name + (m.alias ? ` “${m.alias}”` : ''), html });
  }
  function renderTeam() {
    const svg = $('#graph');
    const W = 1170, H = Math.max(492, 36 + COMMITS.length * 46 + 12), colX = [20, 450, 880], nw = [230, 200, 270];
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.minWidth = '980px';
    const pos = {};
    D.members.forEach((m, i) => pos['m:' + m.key] = [colX[0], 40 + i * ((H - 96) / (D.members.length - 1)), 56]);
    FOLDERS.forEach((f, i) => pos['f:' + f] = [colX[1], 36 + i * ((H - 84) / (FOLDERS.length - 1)), 44]);
    COMMITS.forEach((c, i) => pos['c:' + c[0]] = [colX[2], 36 + i * 46, 38]);
    const links = [];
    COMMITS.forEach(c => c[4].forEach(f => { links.push(['m:' + c[1], 'f:' + f, c[1]]); links.push(['f:' + f, 'c:' + c[0], c[1]]); }));
    const uniq = [...new Map(links.map(l => [l.join('|'), l])).values()];
    const eg = svgEl('g', {}, svg);
    uniq.forEach(([a, b, who]) => {
      const [x1, y1, h1] = pos[a], [x2, y2, h2] = pos[b];
      const sx = x1 + nw[colX.indexOf(x1)], sy = y1 + h1 / 2, ex = x2, ey = y2 + h2 / 2, mx = (sx + ex) / 2;
      svgEl('path', { d: `M${sx},${sy} C${mx},${sy} ${mx},${ey} ${ex},${ey}`, class: 'edge', 'data-a': a, 'data-b': b, 'data-who': who }, eg);
    });
    const hl = id => {
      let who = null, set = null;
      if (id) {
        if (id.startsWith('m:')) who = id.slice(2);
        if (id.startsWith('c:')) who = COMMITS.find(c => 'c:' + c[0] === id)[1];
        set = new Set();
        if (who) { set.add('m:' + who); COMMITS.filter(c => c[1] === who && (!id.startsWith('c:') || 'c:' + c[0] === id)).forEach(c => { set.add('c:' + c[0]); c[4].forEach(f => set.add('f:' + f)); }); }
        else { set.add(id); COMMITS.filter(c => c[4].includes(id.slice(2))).forEach(c => { set.add('c:' + c[0]); set.add('m:' + c[1]); }); }
      }
      $$('.edge', svg).forEach(e => { const on = !!set && set.has(e.dataset.a) && set.has(e.dataset.b) && (!who || e.dataset.who === who); e.classList.toggle('hot', on); e.classList.toggle('dim', !!set && !on); });
      $$('.node', svg).forEach(n => n.classList.toggle('dim', !!set && !set.has(n.dataset.id)));
      $$('.member').forEach(n => n.classList.toggle('sel', !!who && n.dataset.key === who));
    };
    const node = (id, title, sub, chip, onClick) => {
      const [x, y, h] = pos[id], w = nw[colX.indexOf(x)];
      const g = svgEl('g', { class: 'node', 'data-id': id, tabindex: 0, role: 'button', 'aria-label': title }, svg);
      svgEl('rect', { class: 'box', x, y, width: w, height: h, rx: 10 }, g);
      if (chip) { svgEl('rect', { x: x + 10, y: y + h / 2 - 12, width: 34, height: 24, rx: 7, fill: 'var(--accent-soft)' }, g); svgEl('text', { x: x + 27, y: y + h / 2 + 4, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, class: 'mono', fill: 'var(--accent-ink)' }, g).textContent = chip; }
      const tx = x + (chip ? 54 : 14);
      svgEl('text', { x: tx, y: y + (sub ? h / 2 - 3 : h / 2 + 4), 'font-size': 13, 'font-weight': 600, class: id.startsWith('m:') ? '' : 'mono' }, g).textContent = title;
      if (sub) svgEl('text', { x: tx, y: y + h / 2 + 13, 'font-size': 11, class: 't3' + (id.startsWith('m:') ? ' mono' : '') }, g).textContent = sub;
      g.addEventListener('mouseenter', () => hl(id)); g.addEventListener('mouseleave', () => hl(null));
      g.addEventListener('focus', () => hl(id)); g.addEventListener('blur', () => hl(null));
      g.addEventListener('click', onClick); g.addEventListener('keydown', e => { if (e.key === 'Enter') onClick(); });
    };
    D.members.forEach(m => node('m:' + m.key, m.name + (m.alias ? ' · Jo' : ''), '@' + m.handle, m.key, () => openMember(m.key)));
    const T = Object.fromEntries(D.tree.map(t => [t.key, t]));
    FOLDERS.forEach(f => { const t = T[f]; node('f:' + f, f === 'main' ? 'lib/main.dart' : t.dir + '/', `${t.files.length} file${t.files.length > 1 ? 's' : ''} · ${t.files.reduce((s, x) => s + x[1], 0).toLocaleString()} lines`, null, () => show('critical')); });
    COMMITS.forEach(c => node('c:' + c[0], c[0], `${c[2]} · ${c[3]}`, null, () => window.open(commitUrl(c[0]), '_blank', 'noopener')));
    svgEl('text', { x: colX[0], y: 22, 'font-size': 11, class: 't3 mono' }, svg).textContent = 'PEOPLE';
    svgEl('text', { x: colX[1], y: 22, 'font-size': 11, class: 't3 mono' }, svg).textContent = 'FOLDERS';
    svgEl('text', { x: colX[2], y: 22, 'font-size': 11, class: 't3 mono' }, svg).textContent = 'COMMITS';

    $('#members').innerHTML = D.members.map((m, i) => `
      <div class="card click member" data-key="${m.key}" tabindex="0" role="button" style="--i:${i}">
        <div class="avatar">${m.key}</div><h3>${m.name}${m.alias ? ' <span style="color:var(--ink-3);font-weight:500">“Jo”</span>' : ''}</h3>
        <a class="handle" href="https://github.com/${m.handle}" target="_blank" rel="noopener" onclick="event.stopPropagation()">@${m.handle}</a>
        <div class="role">${m.role}</div>
        <div class="hashes" style="margin-top:10px">${m.hashes.map(h => `<a class="hash" href="${commitUrl(h)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${h}</a>`).join('')}</div>
        <div class="stats"><div><b>${m.commits}</b><span>commit${m.commits > 1 ? 's' : ''}</span></div><div style="text-align:right"><b>${m.lines.toLocaleString()}</b><span>lines added</span></div></div></div>`).join('');
    $$('.member').forEach(c => {
      c.addEventListener('click', () => openMember(c.dataset.key)); c.addEventListener('keydown', e => { if (e.key === 'Enter') openMember(c.dataset.key); });
      c.addEventListener('mouseenter', () => hl('m:' + c.dataset.key)); c.addEventListener('mouseleave', () => hl(null));
    });
    $('#tree').innerHTML = D.tree.map((d, i) => {
      const owners = [...new Set([d.owner, ...d.files.filter(f => f[2]).map(f => f[2])])];
      return `<div class="dir${i === 0 ? ' open' : ''}" role="button" tabindex="0" aria-expanded="${i === 0}"><span class="caret">›</span><b>${d.dir}/</b><span style="color:var(--ink-4)">${d.files.reduce((s, f) => s + f[1], 0).toLocaleString()}</span>
        <span class="r">${hashLink(d.hash)}${owners.map(o => `<span class="ini">${o}</span>`).join('')}</span></div>
        <div class="files"><div>${d.files.map(f => `<div class="file"><span>${f[0]}${f[2] ? ` <span class="ini">${f[2]}</span>` : ''}</span><span>${f[1]}</span></div>`).join('')}</div></div>`;
    }).join('');
    $$('#tree .dir').forEach(d => { const go = e => { if (e.target.closest('a')) return; const o = d.classList.toggle('open'); d.setAttribute('aria-expanded', o); }; d.addEventListener('click', go); d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(e); } }); });
    $('#git-kv').innerHTML = `<dt>Repository</dt><dd class="mono" style="font-size:12.5px">mohrabiea2252008-ctrl/Sa3ar</dd><dt>Commits</dt><dd>55 · 28 Oct → 23 Dec</dd><dt>Authors</dt><dd>5</dd><dt>Dart today</dt><dd>73 files · 26,120 lines</dd><dt>App version</dt><dd>1.2.4 (pubspec.yaml)</dd><dt>Tests on GitHub</dt><dd>101 cases in 14 files</dd><dt>Tests in app 1.2.4</dt><dd>585 pass, full set to be pushed</dd>`;
  }

  /* ============ RISKS & SDLC ============ */
  const ST = { open: ['Open', 'crit'], partly: ['Partly handled', 'warn'], closed: ['Closed', 'ok'], controlled: ['Controlled', 'ok'], watching: ['Watching', ''] };
  function openRisk(id) {
    const r = D.risks.find(x => x.id === id);
    openDrawer({ kicker: `Risk ${r.id} · reviewed 22 Dec`, title: r.title, html: `
      <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="resp ${r.resp}">${r.resp}</span><span class="pill"><i class="dot ${ST[r.status][1]}"></i>${ST[r.status][0]}</span><span class="pill">score ${r.score[3]} of 25</span><span class="pill ${r.happened === true ? 'crit' : ''}">${r.happened === true ? 'Happened' : r.happened === false ? 'Has not happened' : ''}</span></div>
      <div class="d-sec"><h4>Cause → event → effect</h4><dl class="kv"><dt>Cause</dt><dd>${esc(r.cause)}</dd><dt>Event</dt><dd>${esc(r.event)}</dd><dt>Effect</dt><dd>${esc(r.effect)}</dd></dl></div>
      <div class="d-sec"><h4>Response &amp; how it was handled</h4><p style="margin:0;color:var(--ink-2)">${esc(r.handled)}</p></div>
      <div class="d-sec"><h4>Score at each review</h4><table class="table"><tr>${['12 Nov', '26 Nov', '10 Dec', '22 Dec'].map(d => `<th>${d}</th>`).join('')}</tr><tr>${r.score.map(v => `<td class="m" style="color:${v >= 15 ? 'var(--critical)' : 'inherit'}">${v == null ? '–' : v}</td>`).join('')}</tr></table></div>
      <p class="note">Score is probability × impact, each 1 to 5. A dash means the risk had not been found yet. Owner: ${esc(M[r.owner].name)}. Full log: 06_Risk_List.pdf.</p>` });
  }
  function renderRisks() {
    $('#sprints').innerHTML = D.sprints.map((s, i) => `
      <div class="card sprint click${s.done ? '' : ' todo'}" data-s="${i}" role="button" tabindex="0" style="--i:${i}"><div class="top"><span class="mono" style="font-size:11.5px;color:var(--ink-3)">${s.d}</span>${s.done ? '<span class="pill ok">done</span>' : s.active ? '<span class="pill accent">in progress</span>' : '<span class="pill">planned</span>'}</div>
        <h3>${s.n}</h3><div class="stage">${esc(s.t)}</div><p>${s.g}</p><div class="hashes">${s.ev.map(hashLink).join('')}</div></div>`).join('');
    $$('.sprint').forEach(c => { c.addEventListener('click', e => { if (!e.target.closest('a')) openSprint(+c.dataset.s); }); c.addEventListener('keydown', e => { if (e.key === 'Enter') openSprint(+c.dataset.s); }); });
    $('#risks').innerHTML = D.risks.map(r => `
      <article class="card click risk" data-id="${r.id}" data-resp="${r.resp}" data-status="${r.status}" data-happened="${r.happened === true}" tabindex="0" role="button">
        <div class="head"><span class="rid">${r.id}</span><h3>${r.title}</h3><span class="resp ${r.resp}">${r.resp}</span></div>
        <div class="cee"><div><span>cause</span>${r.cause}</div><div><span>event</span>${r.event}</div><div><span>effect</span>${r.effect}</div></div>
        <div class="foot"><span style="display:inline-flex;gap:6px;align-items:center"><i class="dot ${ST[r.status][1]}"></i>${ST[r.status][0]}</span><span>score ${r.score[3]}</span><span>${r.happened === true ? 'happened' : 'has not happened'}</span></div></article>`).join('');
    $$('.risk').forEach(c => { c.addEventListener('click', () => openRisk(c.dataset.id)); c.addEventListener('keydown', e => { if (e.key === 'Enter') openRisk(c.dataset.id); }); });
    let resp = 'all', stat = 'all';
    const apply = () => {
      let n = 0;
      $$('.risk').forEach(r => {
        const s = r.dataset.status;
        const ok = (resp === 'all' || r.dataset.resp === resp) && (stat === 'all' || (stat === 'open' && (s === 'open' || s === 'partly')) || (stat === 'handled' && ['closed', 'controlled', 'watching'].includes(s)) || (stat === 'happened' && r.dataset.happened === 'true'));
        r.classList.toggle('gone', !ok); if (ok) { n++; if (!reduce) r.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.16,1,.3,1)' }); }
      });
      $('#rcount').textContent = `${n} of ${D.risks.length} risks`;
    };
    $$('#f-resp button').forEach(b => b.addEventListener('click', () => { $$('#f-resp button').forEach(q => q.setAttribute('aria-pressed', q === b)); resp = b.dataset.v; apply(); }));
    $$('#f-stat button').forEach(b => b.addEventListener('click', () => { $$('#f-stat button').forEach(q => q.setAttribute('aria-pressed', q === b)); stat = b.dataset.v; apply(); }));
    $('#rcount').textContent = `${D.risks.length} of ${D.risks.length} risks`;
    const quad = { '3-1': 'keep satisfied', '3-3': 'manage closely', '2-3': 'keep informed', '2-1': 'monitor', '1-2': 'keep informed' };
    let h = '';
    for (const inf of [3, 2, 1]) {
      h += `<div class="ax y">${['', 'low', 'medium', 'high'][inf]} influence</div>`;
      for (const int of [1, 2, 3]) h += `<div class="cell${inf === 3 && int === 3 ? ' hot' : ''}">${D.stake.filter(s => s.inf === inf && s.int === int).map(s => `<button class="sh" data-id="${s.id}">${s.name}</button>`).join('')}${quad[inf + '-' + int] ? `<span class="q">${quad[inf + '-' + int]}</span>` : ''}</div>`;
    }
    h += '<div></div><div class="ax">low interest</div><div class="ax">medium</div><div class="ax">high interest</div>';
    $('#matrix').innerHTML = h;
    $$('.sh').forEach(b => { const s = D.stake.find(x => x.id === b.dataset.id); bindTip(b, `<b>${esc(s.name)}</b><br>${s.strat}`); b.addEventListener('click', () => openDrawer({ kicker: `Stakeholder ${s.id}`, title: s.name, html: `<dl class="kv"><dt>Influence</dt><dd>${['', 'Low', 'Medium', 'High'][s.inf]}</dd><dt>Interest</dt><dd>${['', 'Low', 'Medium', 'High'][s.int]}</dd><dt>Strategy</dt><dd>${s.strat}</dd><dt>How we engage</dt><dd>${esc(s.how)}</dd></dl><p class="note">Full register: 04_Stakeholders.pdf.</p>` })); });
  }

  /* ============ VAULT ============ */
  function renderVault() {
    $('#vault').innerHTML = D.pdfs.map((p, i) => `
      <div class="card doc hover" style="--i:${i}">
        <div class="thumb"><span class="n">${p.n}</span><img src="assets/thumbs/${p.file.replace('.pdf', '.webp')}" alt="First page of ${p.title}" loading="lazy" width="260" height="184"></div>
        <div class="body"><h3>${p.title}</h3><p>${p.blurb}</p><span class="meta">${p.pages} page${p.pages > 1 ? 's' : ''} · ${p.kb} KB · PDF</span>
          <div class="acts"><button class="btn sm" data-pdf="${i}">Preview</button><a class="btn sm primary" href="pdfs/${p.file}" download>Download</a></div></div></div>`).join('');
    $$('[data-pdf]').forEach(b => b.addEventListener('click', () => {
      const p = D.pdfs[+b.dataset.pdf];
      openDrawer({ kicker: `Deliverable ${p.n} · ${p.pages} page${p.pages > 1 ? 's' : ''}`, title: p.title, wide: true, flush: true,
        html: `<div style="display:flex;gap:8px;padding:12px 16px;border-bottom:1px solid var(--hairline)"><a class="btn sm" href="pdfs/${p.file}" target="_blank" rel="noopener">Open in new tab</a><a class="btn sm primary" href="pdfs/${p.file}" download>Download</a></div><iframe src="pdfs/${p.file}#view=FitH" title="${p.title} PDF"></iframe>` });
    }));
  }

  /* ============ APP GUIDANCE ============ */
  const STEPS = [
    { k: 'search', t: 'Search every store at once', st: ['live', 'Live in app'], sum: 'Type a product and Sa3ar asks Egyptian stores in parallel, then ranks them by the price you would really pay.',
      how: ['Type in Search, e.g. “RTX 4060”. Saved prices show instantly; the list re-ranks as each store answers.', 'Sort by best match, cheapest, most popular or biggest discount, and set a price cap.', 'Hold any product to compare two side by side, or copy its name, price or link.', 'Out-of-stock listings are hidden automatically, so the top result is one you can buy. Announced items say “Coming soon” and never show a price.'] },
    { k: 'fees', t: 'See the real checkout price', st: ['live', 'Live in app'], sum: 'Pick how you will pay and every price becomes base + payment fee + delivery − promo.',
      how: ['Choose Card, Fawry, InstaPay, Vodafone Cash or Installments / ValU in the payment pills.', 'Open a product for its Price breakdown. Change the delivery region and it reprices.', 'Fees and delivery are estimates; edit them in the Sources tab. VAT 14% is already in store prices.'] },
    { k: 'deal', t: 'Know if it is a real deal', st: ['live', 'Live in app'], sum: 'Sa3ar checks the price against its own 30-day record and says what it finds.',
      how: ['Open a product for its 30-day price line and a badge: “Lowest in 30 days”, “Normal price” or “Marked up before sale”.', 'The badge only uses prices the app read itself, so a new item has none until there is about a week of prices.', 'Tap “Tell me when” for an alert: 10% cheaper, back in stock, or when it arrives. You can also ask Sa3ar AI.'] },
    { k: 'scan', t: 'Scan a box, find your nearest deal', st: ['live', 'Live in app'], sum: 'Photograph a product and Sa3ar finds it in the stores; GPS prices delivery for where you are.',
      how: ['Open Scan and take a photo of the product. Sa3ar AI names it, finds the closest match and shows its cheapest delivered price.', 'Tap Delivery to you to locate with GPS. Sa3ar finds your governorate and reprices every delivery fee.', 'Location off? Pick your area by hand. Closest store shows the nearest tech area and opens each chain’s branches in Maps.'] },
    { k: 'builder', t: 'Build a PC, in light or dark', st: ['live', 'Live in app'], sum: 'Fill eight slots for your budget, then split the cart across stores if that saves money.',
      how: ['Open Build, pick Gaming, Work or Cybersecurity, set a budget and tap Generate build.', 'Every part is checked: CPU socket, DDR generation, laptop RAM, PSU wattage, GPU length vs case. A meter shows if CPU and GPU are balanced.', 'Best cart split compares one store with two or three and shows the EGP saved, delivery included. Save several builds and share one on WhatsApp.', 'Switch light / dark / system in the theme menu and English / العربية with the language toggle. Signed in, your watchlist and price history sync through Supabase.'] },
    { k: 'unlock', t: 'Open it with your fingerprint', st: ['live', 'Live in app'], sum: 'Sign in once, then unlock with your fingerprint or face. Turn the phone sideways and every screen has its own layout.',
      how: ['After you sign in, Sa3ar offers fingerprint or Face ID unlock. Your phone keeps the fingerprint; Sa3ar never sees it.', 'It locks again after 2 minutes away.', 'Creating an account? The password box shows what is still missing and can suggest a strong one.'] }];
  const FAQ = [
    ['Do I need an account?', 'No. Tap <b>Browse as guest</b> and everything works. Sign in with Google to sync your watchlist; anything you saved as a guest is uploaded when you sign in.'],
    ['A store says “Could not reach this store”. What now?', 'Some stores block automated requests or time out. Sa3ar retries with back-off, falls back to a hidden browser, and keeps showing that store’s last prices for up to 72 hours. Open the <b>Sources</b> tab to see which stores are working. You only see <code>Offline - showing saved prices</code> when every store fails.'],
    ['Why did a product disappear from the list?', 'It went out of stock. Sa3ar reads stock flags from the store page and hides those listings, so they never appear as the best price. The Sources tab counts them under <code>Out of stock hidden</code>.'],
    ['How accurate are the fees and delivery?', 'They are estimates per payment method and region, not quotes. Store prices already include VAT 14%. You can edit a store’s delivery fee and free-delivery threshold in Sources. Two checkout comparisons are part of the customer acceptance session; it was held on 20 Dec, but the result was not written down.'],
    ['How do price alerts work?', 'Open a product and choose <b>Tell me when</b>: 10% cheaper, back in stock or when it arrives. Alerts show inside the app when prices refresh. Push notifications were deferred, so check the <b>Alerts</b> tab.'],
    ['Can I add a store that is missing?', 'Yes. In Sources, add the store’s website (e.g. <code>shop.example.com</code>). Shopify and WooCommerce stores are read through their fast JSON endpoints; other sites are parsed from the page.'],
    ['Is it on iPhone?', 'Not as a release. Sa3ar is built and tested as an Android app; an iOS release is outside the project scope.'],
    ['Does it work in Arabic?', 'Yes. Use the language toggle to switch between English and العربية; the whole layout flips right-to-left.']];
  function renderGuidance() {
    const scr = window.Sa3arPhone.mountGuide($('#gphone'), STEPS.map(s => s.k));
    $('#steps').innerHTML = STEPS.map((s, i) => `
      <div class="card step" data-i="${i}" role="button" tabindex="0" aria-pressed="${i === 0}">
        <span class="num">${i + 1}</span>
        <div><h3>${s.t} <span class="pill status-${s.st[0]}">${s.st[1]}</span></h3><p class="sum">${s.sum}</p>
          <div class="more"><div><ul>${s.how.map(h => `<li>${h}</li>`).join('')}</ul></div></div></div>
        <div class="progress"><i></i></div></div>`).join('');
    $('#gdots').innerHTML = STEPS.map((s, i) => `<button aria-label="Step ${i + 1}" aria-current="${i === 0}"></button>`).join('');
    let cur = 0, themeTimer = null, auto = null;
    const gp = $('#gphone .tilt');
    const set = (i, user) => {
      cur = (i + STEPS.length) % STEPS.length;
      $$('.step').forEach((el, j) => { el.classList.toggle('on', j === cur); el.setAttribute('aria-pressed', j === cur); });
      $$('#gdots button').forEach((d, j) => d.setAttribute('aria-current', j === cur));
      if (G && !reduce) G.fromTo(gp, { rotateY: -24, rotateX: 8, scale: .965 }, { rotateY: -10, rotateX: 4, scale: 1, duration: 1.1, ease: 'elastic.out(1, 0.7)' });
      window.Sa3arPhone.go(scr, STEPS[cur].k);
      clearInterval(themeTimer); scr.classList.toggle('dark', document.documentElement.dataset.theme === 'dark');
      if (STEPS[cur].k === 'builder' && !reduce) themeTimer = setInterval(() => scr.classList.toggle('dark'), 2400);
      const bar = $('.step.on .progress i');
      if (bar && G && !reduce && !user) G.fromTo(bar, { width: '0%' }, { width: '100%', duration: 6.5, ease: 'none' });
      if (user) { clearInterval(auto); auto = null; $$('.progress i').forEach(b => { if (G) G.killTweensOf(b); b.style.width = '0'; }); }
    };
    $$('.step').forEach(el => { el.addEventListener('click', () => set(+el.dataset.i, true)); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(+el.dataset.i, true); } }); });
    $$('#gdots button').forEach((d, i) => d.addEventListener('click', () => set(i, true)));
    $('#g-prev').addEventListener('click', () => set(cur - 1, true)); $('#g-next').addEventListener('click', () => set(cur + 1, true));
    if (!reduce) auto = setInterval(() => { if (current === 'guidance' && !document.hidden) set(cur + 1); }, 6500);
    viewHooks.push(v => { if (v !== 'guidance') { clearInterval(themeTimer); themeTimer = null; } else if (STEPS[cur].k === 'builder' && !reduce && !themeTimer) themeTimer = setInterval(() => scr.classList.toggle('dark'), 2400); });
    set(0);
    const tiltZone = $('.gphone-col');
    if (!reduce && FINE) {
      tiltZone.addEventListener('mousemove', e => { const r = gp.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        if (G) G.to(gp, { rotateY: -10 + x * 22, rotateX: 4 - y * 14, duration: .8, ease: 'power3.out', overwrite: 'auto' }); });
      tiltZone.addEventListener('mouseleave', () => G && G.to(gp, { rotateY: -10, rotateX: 4, duration: 1.2, ease: 'elastic.out(1,0.5)' }));
    }
    // FAQ: spring accordion
    $('#faq').innerHTML = FAQ.map(([q, a], i) => `<div class="card q"><button aria-expanded="false" aria-controls="fa${i}" id="fq${i}">${q}<span class="pm-ico"></span></button><div class="a" id="fa${i}" role="region" aria-labelledby="fq${i}"><div>${a}</div></div></div>`).join('');
    $$('#faq .q').forEach(q => {
      const b = $('button', q), a = $('.a', q);
      b.addEventListener('click', () => {
        const open = !q.classList.contains('open');
        q.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
        if (G && !reduce) G.to(a, { height: open ? 'auto' : 0, duration: open ? .9 : .45, ease: open ? 'elastic.out(1, 0.78)' : 'power3.inOut' });
        else a.style.height = open ? 'auto' : '0';
      });
    });
  }

  /* ============ sprint drawers ============ */
  const COMMIT_MSG = Object.fromEntries(COMMITS.map(c => [c[0], c]));
  function openSprint(i) {
    const s = D.sprints[i];
    const OTHER = { '583dde6': ['28 Oct', 'Initial commit'], 'b123d55': ['9 Nov', 'Core, live and main updated'], '6b2af39': ['12 Nov', 'Phase 1 pitch deck uploaded'], '6746c01': ['30 Nov', 'Rebuilt engine files uploaded'], '80471b9': ['30 Nov', 'live.dart rebuilt'], '6dbd8c9': ['13 Dec', 'Phase 2 report uploaded'] };
    const rows = s.ev.map(h => { const c = COMMIT_MSG[h], o = OTHER[h] || ['', '']; return `<tr><td>${hashLink(h)}</td><td class="m" style="color:var(--ink-3)">${c ? c[2] : o[0]}</td><td>${c ? esc(c[3]) + ' <span class="ini">' + c[1] + '</span>' : o[1] + ' <span class="ini">MR</span>'}</td></tr>`; }).join('');
    openDrawer({ kicker: `${s.n} · ${s.d}`, title: s.g, html: `
      <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill ${s.done ? 'ok' : s.active ? 'accent' : ''}">${s.done ? 'done' : s.active ? 'in progress' : 'planned'}</span><span class="pill">${s.stage}</span></div>
      <dl class="kv"><dt>Dates</dt><dd>${s.d}</dd><dt>SDLC stages</dt><dd>${s.stage}</dd><dt>Goal</dt><dd>${esc(s.g)}</dd><dt>Status</dt><dd>${!s.done ? 'Planned' : s.ev.length ? 'Delivered' : 'Both held. The customer’s result was not written down, and the rehearsal ran 5 days after its planned date'}</dd></dl>
      <div class="d-sec"><h4>Evidence in Git</h4>${rows ? `<table class="table">${rows}</table>` : '<p class="note">No commits: this increment is the customer session and the rehearsal.</p>'}</div>
      <p class="note">Stage-by-stage evidence is in 07_SDLC.pdf in the PDF vault.</p>` });
  }

  /* ============ cursor spotlight on glass surfaces ============ */
  let spotRaf = 0, lastLit = [];
  if (FINE) document.addEventListener('pointermove', e => {
    if (spotRaf) return;
    spotRaf = requestAnimationFrame(() => {
      spotRaf = 0;
      lastLit.forEach(c => c.classList.remove('lit')); lastLit = [];
      const v = $('.view.on'); if (!v) return;
      $$('.card, .panel', v).forEach(c => {
        const r = c.getBoundingClientRect();
        if (e.clientX > r.left - 80 && e.clientX < r.right + 80 && e.clientY > r.top - 80 && e.clientY < r.bottom + 80) {
          c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
          c.classList.add('lit'); lastLit.push(c);
        }
      });
    });
  }, { passive: true });

  $$('.pan').forEach(p => p.insertAdjacentHTML('afterend', '<div class="pan-hint"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 12h8M5 9l-3 3 3 3M19 9l3 3-3 3"/></svg>Drag to pan · pinch to zoom</div>'));

  const RENDER = { overview: renderOverview, guidance: renderGuidance, schedule: renderSchedule, critical: renderCritical, team: renderTeam, risks: renderRisks, vault: renderVault };
  show(location.hash.slice(1) || 'overview', false);
  requestAnimationFrame(placeInd);
  document.fonts && document.fonts.ready.then(placeInd);
})();
