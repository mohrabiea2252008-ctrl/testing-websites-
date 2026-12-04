/* Sa3ar phone: app screens drawn from the real app's palette and UI strings (lib/core/strings.dart).
   Prices on these screens are sample values; features not built yet carry a "Planned" tag. */
(() => {
  'use strict';
  const PLANNED = t => `<span class="planned">● ${t}</span>`;
  const SCREENS = {
    search: () => `
      <div class="a-sub" style="margin-bottom:2px">Hello, Shopper</div>
      <div class="a-title">Compare every store</div>
      <div class="a-search">⌕ <span class="typed" data-type="RTX 4060"></span><span class="caret"></span></div>
      <div class="a-live"><i></i>Live prices - updated just now</div>
      <div class="a-pills"><span class="a-pill on">Graphics cards</span><span class="a-pill">Card</span><span class="a-pill">Verified</span></div>
      <div>
        <div class="a-row best"><span class="a-rank">1</span><span class="nm"><b>Sigma Computer</b><span>Verified · 1–3 days</span></span><span class="pr">16,450<small>EGP</small></span></div>
        <div class="a-row"><span class="a-rank">2</span><span class="nm"><b>El Badr Group</b><span>Verified · 2–4 days</span></span><span class="pr">16,600<small>EGP</small></span></div>
        <div class="a-row"><span class="a-rank">3</span><span class="nm"><b>Amazon EG</b><span>Marketplace · −3%</span></span><span class="pr">16,890<s>17,400</s></span></div>
        <div class="a-row"><span class="a-rank">4</span><span class="nm"><b>Noon EG</b><span>Marketplace</span></span><span class="pr">17,050<small>EGP</small></span></div>
      </div>
      <div class="a-tag">Sample prices · ranked by final price</div>`,
    fees: () => `
      <div class="a-title">Price breakdown</div>
      <div class="a-sub">PUBG Mobile · 660 UC</div>
      <div class="a-pills"><span class="a-pill on">Card</span><span class="a-pill">Fawry</span><span class="a-pill">InstaPay</span><span class="a-pill">Vodafone Cash</span><span class="a-pill">Installments / ValU</span></div>
      <div class="a-card">
        <div class="a-ln"><span>Listed</span><span>325.00</span></div>
        <div class="a-ln fee"><span>Card fee (+4.6%)</span><span>+15.00</span></div>
        <div class="a-ln"><span>Delivery (est.)</span><span>0.00</span></div>
        <div class="a-ln"><span>Promo / cashback</span><span>−0.00</span></div>
        <div class="a-ln tot"><span>You pay</span><span>EGP 340.00</span></div>
      </div>
      <div class="a-card" style="font-size:10.5px;color:var(--a-mut)">Lowest sticker price: <b style="color:var(--a-ink)">EGP 325</b>. Real best price after fees: <b style="color:var(--a-ink)">EGP 340</b>.</div>
      <div class="a-tag">VAT 14% is already included in store prices.</div>`,
    deal: () => `
      <div class="a-title">Price history</div>
      <div class="a-sub">Deal Score from recorded prices</div>
      <div class="a-verdict"><b>Great deal</b><span>−12%</span></div>
      <div class="a-card"><div class="a-chart"><svg viewBox="0 0 200 74" preserveAspectRatio="none">
        <path class="fill" d="M0,22 L30,26 L60,18 L90,30 L120,28 L150,44 L175,56 L200,60 L200,74 L0,74Z"/>
        <path class="l" d="M0,22 L30,26 L60,18 L90,30 L120,28 L150,44 L175,56 L200,60"/></svg></div>
        <div class="a-ln"><span>Current best price</span><span>EGP 14,480</span></div>
        <div class="a-ln"><span>Since last reading</span><span style="color:var(--a-green)">−12%</span></div></div>
      <div class="a-card" style="display:flex;justify-content:space-between;align-items:center;gap:6px"><span style="font-size:10.5px">AI Deal Advisor</span>${PLANNED('Planned · Sprint 4')}</div>
      <div class="a-tag">Sample history · a point is saved every time the best price changes.</div>`,
    scan: () => `
      <div style="display:flex;justify-content:space-between;align-items:center"><div class="a-title">Scan to search</div></div>
      <div style="margin:2px 0 8px">${PLANNED('Planned · Sprint 4 (L)')}</div>
      <div class="a-view"><span class="bars"></span><span class="corner c1"></span><span class="corner c2"></span><span class="corner c3"></span><span class="corner c4"></span><span class="beam"></span></div>
      <div class="a-card" style="padding:8px"><div class="a-map"><span class="pin"></span></div>
        <div class="a-ln" style="margin-top:6px"><span>GPS delivery region</span><span>Cairo / Giza</span></div></div>
      <div class="a-tag">Today: pick the delivery region by hand</div>`,
    builder: () => `
      <div class="a-title">Best build for my budget</div>
      <div class="a-sub">Compatible parts from Egyptian stores, checked live.</div>
      <div class="a-seg"><span class="on">Gaming</span><span>Work</span><span>Cybersecurity</span></div>
      <div class="a-card">
        <div class="a-check"><i></i>CPU and motherboard both use AM5</div>
        <div class="a-check"><i></i>RAM is DDR5 and matches the board</div>
        <div class="a-check"><i></i>Recommended PSU: 650 W</div>
        <div class="a-check"><i></i>GPU (~240 mm) fits this case (up to ~330 mm)</div></div>
      <div class="a-card" style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:10.5px">Split across 3 stores</span><b style="font:700 11px var(--mono);color:var(--a-green)">saves 1,250</b></div>
      <div class="a-card" style="display:flex;justify-content:space-between;align-items:center;gap:6px"><span style="font-size:10px">Camera / GPS local deals</span>${PLANNED('Planned')}</div>
      <div class="a-tag">Sample build · cloud sync on Firebase (Supabase planned, CR2)</div>`
  };

  function screenEl(order, { dark = false } = {}) {
    const s = document.createElement('div');
    s.className = 'ph-screen' + (dark ? ' dark' : '');
    s.innerHTML = `<div class="ph-island"></div><div class="ph-sb"><span>9:41</span><span>●●● ▮</span></div>` +
      order.map((k, i) => `<div class="scr${i === 0 ? ' on' : ''}" data-k="${k}">${SCREENS[k]()}</div>`).join('');
    return s;
  }
  function typeIn(scr) {
    const t = scr.querySelector('[data-type]'); if (!t) return;
    const word = t.dataset.type; let i = 0; t.textContent = '';
    clearInterval(t._iv); t._iv = setInterval(() => { t.textContent = word.slice(0, ++i); if (i >= word.length) clearInterval(t._iv); }, 90);
  }
  function go(screen, k) {
    screen.querySelectorAll('.scr').forEach(s => {
      const on = s.dataset.k === k;
      if (on && !s.classList.contains('on')) { s.classList.remove('on'); void s.offsetWidth; }
      s.classList.toggle('on', on);
      if (on) typeIn(s);
    });
  }

  /* showcase 3D phone: true box model; spins, floats, cycles screens; can pause and turn to face the viewer */
  function mountShowcase(host, order, { every = 3600, onChange } = {}) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    host.innerHTML = `<div class="p3d-persp"><div class="p3d-float"><div class="p3d${reduce ? ' static' : ''}">
        <div class="f front"><div class="glare-dyn"></div></div>
        <div class="f back"><div class="lens-block"><span class="lens l1"></span><span class="lens l2"></span><span class="lens l3"></span><span class="flash"></span></div><span class="mark"></span></div>
        <div class="f rail r-right"></div><div class="f rail r-left"></div><div class="f rail r-top"></div><div class="f rail r-bot"></div><span class="btn-side"></span>
      </div></div></div><div class="p3d-shadow"></div>`;
    const scr = screenEl(order, { dark: document.documentElement.dataset.theme === 'dark' });
    const body = host.querySelector('.p3d');
    host.querySelector('.front').appendChild(scr);
    typeIn(scr.querySelector('.scr.on'));
    let i = 0, timer = null, running = false, snapTimer = null;
    const set = k => { i = order.indexOf(k); go(scr, k); onChange && onChange(k, i); };
    const tick = () => { if (!document.hidden) set(order[(i + 1) % order.length]); };
    const resume = () => { if (running || reduce) return; running = true; clearInterval(timer); timer = setInterval(tick, every); };
    const pause = () => { running = false; clearInterval(timer); };
    const snap = k => {
      if (k) set(k);
      if (!body.classList.contains('snap')) {
        const m = getComputedStyle(body).transform;          // freeze the spin where it is
        body.style.transform = m === 'none' ? '' : m;
        body.classList.add('snap'); void body.offsetWidth;
        body.style.transform = 'rotateY(-6deg)';               // then turn to face the viewer
      }
      pause(); clearTimeout(snapTimer);
      snapTimer = setTimeout(() => {                           // after a while, ease back into the orbit
        body.style.transform = 'rotateY(-30deg)';
        setTimeout(() => { body.classList.remove('snap'); body.style.transform = ''; resume(); }, 1000);
      }, 7000);
    };
    new MutationObserver(() => scr.classList.toggle('dark', document.documentElement.dataset.theme === 'dark'))
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    onChange && onChange(order[0], 0);
    return { pause, resume, snap, set, get running() { return running; } };
  }

  /* foreground guidance phone */
  function mountGuide(host, order) {
    host.innerHTML = `<div class="tilt"><span class="edge-l"></span><div class="body"></div><span class="glare"></span></div>`;
    const scr = screenEl(order, { dark: document.documentElement.dataset.theme === 'dark' });
    host.querySelector('.body').appendChild(scr);
    typeIn(scr.querySelector('.scr.on'));
    return scr;
  }

  window.Sa3arPhone = { mountShowcase, mountGuide, go };
})();
