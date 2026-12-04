(() => {
  const D = window.SA3AR;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const commit = h => `${D.repo}/commit/${D.hashes[h] || h}`;
  const day = iso => new Date(iso + 'T00:00:00');
  const fmt = iso => iso ? day(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '—';
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  /* ---------------- theme ---------------- */
  $('#theme').addEventListener('click', () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    $('meta[name="theme-color"]').content = t === 'dark' ? '#0c110e' : '#f6f7f5';
    try { localStorage.setItem('sa3ar-theme', t); } catch (e) {}
  });

  /* ---------------- tooltip ---------------- */
  const tip = $('#tip');
  const showTip = (e, html) => {
    tip.innerHTML = html; tip.classList.add('on');
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let x = e.clientX + 16, y = e.clientY + 16;
    if (x + w > innerWidth - 12) x = e.clientX - w - 16;
    if (y + h > innerHeight - 12) y = e.clientY - h - 16;
    tip.style.left = Math.max(8, x) + 'px'; tip.style.top = Math.max(8, y) + 'px';
  };
  const hideTip = () => tip.classList.remove('on');
  const bindTip = (node, html) => {
    node.addEventListener('mousemove', e => showTip(e, typeof html === 'function' ? html() : html));
    node.addEventListener('mouseleave', hideTip);
  };

  /* ---------------- tech stack ---------------- */
  const stack = [
    ['Flutter · Dart', 1, ''], ['Firebase Auth + Firestore', 1, ''], ['Google Sign-In', 1, 'Google API'], ['Google Fonts', 1, 'Google API'],
    ['Supabase', 0, 'CR2'], ['AI deal assistant', 0, 'K'], ['Camera search', 0, 'L'], ['GPS delivery region', 0, 'L']];
  $('#stack').innerHTML = stack.map(([n, live, tag]) =>
    `<span class="chip ${live ? '' : 'plan'}"><i></i>${n}${tag ? ` <em>${tag}</em>` : ''}</span>`).join('');

  /* ---------------- GANTT ---------------- */
  function gantt() {
    const svg = $('#gantt');
    const start = day('2026-10-26'), end = day('2026-12-27');
    const days = (end - start) / 864e5 + 1;
    const LEFT = 270, PX = 12.4, TOP = 48, ROW = 34, RIGHT = 56;
    const W = LEFT + days * PX + RIGHT;
    const rows = [...D.acts.map(a => ({ t: 'a', a })), ...D.crs.map(c => ({ t: 'c', c })), ...D.ms.map(m => ({ t: 'm', m }))];
    const H = TOP + rows.length * ROW + 30;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const x = iso => LEFT + ((day(iso) - start) / 864e5) * PX;
    const defs = el('defs', {}, svg);
    const pat = el('pattern', { id: 'hatch', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    el('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: 'var(--green)', 'stroke-width': 2.4 }, pat);
    const mk = el('marker', { id: 'ga', viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 5, markerHeight: 5, orient: 'auto' }, defs);
    el('path', { d: 'M0,0L8,4L0,8z', fill: 'var(--ink-3)' }, mk);
    // grid
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      if (d.getDay() !== 1) continue;
      const iso = d.toISOString().slice(0, 10), gx = LEFT + ((d - start) / 864e5) * PX;
      el('line', { x1: gx, y1: TOP - 12, x2: gx, y2: H - 22, stroke: 'var(--line-2)' }, svg);
      el('text', { x: gx + 4, y: TOP - 18, class: 't3 mono', 'font-size': 11 }, svg).textContent = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
    }
    const sx = x(D.status) + PX / 2;
    el('line', { x1: sx, y1: TOP - 30, x2: sx, y2: H - 22, stroke: 'var(--ink)', 'stroke-dasharray': '3 3' }, svg);
    el('text', { x: sx + 5, y: TOP - 34, 'font-size': 11, 'font-weight': 600 }, svg).textContent = 'Today · 4 Dec';
    const ypos = {};
    rows.forEach((r, k) => { const id = r.a ? r.a.id : r.c ? r.c.id : r.m.id; ypos[id] = TOP + k * ROW; });
    // dependency arrows
    const deps = el('g', { class: 'g-deps' }, svg);
    D.acts.forEach(a => a.preds.forEach(p => {
      const pa = D.acts.find(q => q.id === p);
      const x1 = x(pa.pf) + PX, y1 = ypos[p] + 9, x2 = x(a.ps), y2 = ypos[a.id] + 9;
      el('path', { d: `M${x1},${y1}H${x1 + 5}V${y2}H${x2 - 1}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-opacity': .35, 'marker-end': 'url(#ga)', 'data-a': a.id, 'data-p': p }, deps);
    }));
    const bar = (g, x1, x2, y, h, fill, extra = {}) => el('rect', Object.assign({ x: x1, y, width: Math.max(x2 - x1, 4), height: h, rx: 3, fill, class: 'g-bar' }, extra), g);
    rows.forEach((r, k) => {
      const y = TOP + k * ROW;
      const g = el('g', { class: 'g-row' }, svg);
      if (r.a) {
        const a = r.a; g.dataset.crit = a.crit; g.dataset.id = a.id;
        if (a.crit) el('rect', { x: LEFT - 8, y: y + 3, width: 2.5, height: 22, rx: 1, fill: 'var(--crit)' }, g);
        const name = a.name.split(' (')[0];
        el('text', { x: LEFT - 16, y: y + 14, 'text-anchor': 'end', 'font-size': 12.5, 'font-weight': a.crit ? 650 : 500 }, g).textContent = (name.length > 34 ? name.slice(0, 33) + '…' : name);
        el('text', { x: LEFT - 16, y: y + 27, 'text-anchor': 'end', 'font-size': 10.5, class: 't3 mono' }, g).textContent = `${a.id} · ${a.owner}`;
        bar(g, x(a.ps), x(a.pf) + PX, y + 3, 8, 'var(--planned)');
        if (a.as_) {
          const fin = a.af || D.status;
          bar(g, x(a.as_), x(fin) + PX, y + 14, 10, 'var(--green)', { style: 'transition-delay:.15s' });
          if (!a.af && a.ff) bar(g, x(D.status) + PX, x(a.ff) + PX, y + 14, 10, 'url(#hatch)', { stroke: 'var(--green)', 'stroke-width': 1, class: 'g-bar g-fc', style: 'transition-delay:.3s' });
        } else if (a.fs) {
          bar(g, x(a.fs), x(a.ff) + PX, y + 14, 10, 'url(#hatch)', { stroke: 'var(--green)', 'stroke-width': 1, class: 'g-bar g-fc', style: 'transition-delay:.3s' });
        }
        if (a.slip !== null) {
          const endx = Math.max(x(a.pf) + PX, x(a.af || a.ff || a.pf) + PX);
          const tx = (endx > sx - 40 && endx < sx + 34) ? sx + 6 : endx + 6;
          el('text', { x: tx, y: y + 23, 'font-size': 11, 'font-weight': 600, class: 'mono', fill: a.slip > 3 ? 'var(--crit)' : 'var(--ink-3)' }, g).textContent = a.slip > 0 ? `+${a.slip}d` : a.slip === 0 ? '0d' : `${a.slip}d`;
        }
        const hit = el('rect', { x: 0, y, width: W, height: ROW, fill: 'transparent' }, g);
        bindTip(hit, `<b>${a.id} · ${esc(a.name)}</b><div class="k">
          <span>Planned</span><span>${fmt(a.ps)} → ${fmt(a.pf)} · ${a.E} d</span>
          <span>Actual</span><span>${a.as_ ? fmt(a.as_) + (a.est ? ' (est.)' : '') + ' → ' + (a.af ? fmt(a.af) : 'in progress') : 'not started'}</span>
          ${a.ff ? `<span>Forecast</span><span>finish ${fmt(a.ff)}</span>` : ''}
          <span>Variance</span><span>${a.slip > 0 ? '+' : ''}${a.slip} d</span>
          <span>Status</span><span>${a.state}</span></div><div class="ev">${esc(a.ev)}</div>`);
      } else if (r.c) {
        const c = r.c; g.dataset.crit = 'false';
        el('text', { x: LEFT - 16, y: y + 14, 'text-anchor': 'end', 'font-size': 12.5 }, g).textContent = c.id === 'CR1' ? 'PC Builder (unplanned)' : 'Supabase migration';
        el('text', { x: LEFT - 16, y: y + 27, 'text-anchor': 'end', 'font-size': 10.5, class: 't3 mono' }, g).textContent = `${c.id} · change request`;
        if (c.state === 'done') bar(g, x(c.s), x(c.f) + PX, y + 14, 10, 'var(--ink-2)');
        else bar(g, x(c.s), x(c.f) + PX, y + 14, 10, 'none', { stroke: 'var(--ink-2)', 'stroke-dasharray': '4 2' });
        const hit = el('rect', { x: 0, y, width: W, height: ROW, fill: 'transparent' }, g);
        bindTip(hit, `<b>${c.id} · ${esc(c.name)}</b><div class="k"><span>Dates</span><span>${fmt(c.s)} → ${fmt(c.f)}</span><span>Owner</span><span>${c.owner}</span><span>Status</span><span>${c.state}</span></div><div class="ev">${esc(c.ev)}</div>`);
      } else {
        const m = r.m; g.dataset.crit = 'true';
        el('text', { x: LEFT - 16, y: y + 19, 'text-anchor': 'end', 'font-size': 12.5, 'font-weight': 650 }, g).textContent = `${m.id} · ${m.name}`;
        const dia = (cx, fill, stroke) => el('path', { d: `M${cx},${y + 9} l7,7 l-7,7 l-7,-7z`, fill, stroke, 'stroke-width': 1.6 }, g);
        dia(x(m.plan) + PX / 2, 'var(--planned)', 'none');
        dia(x(m.act) + PX / 2, m.fc ? 'var(--surface)' : 'var(--green)', 'var(--green)');
        const sl = (day(m.act) - day(m.plan)) / 864e5;
        el('text', { x: Math.max(x(m.plan), x(m.act)) + PX + 10, y: y + 20, 'font-size': 11, class: 'mono', fill: sl > 0 ? 'var(--crit)' : 'var(--ink-3)' }, g).textContent = sl > 0 ? `+${sl}d forecast` : (m.fc ? 'on time · forecast' : 'on time');
        const hit = el('rect', { x: 0, y, width: W, height: ROW, fill: 'transparent' }, g);
        bindTip(hit, `<b>${m.id} · ${esc(m.name)}</b><div class="k"><span>Planned</span><span>${fmt(m.plan)}</span><span>${m.fc ? 'Forecast' : 'Actual'}</span><span>${fmt(m.act)}</span></div>`);
      }
    });
    // controls
    $$('[data-g]').forEach(b => b.addEventListener('click', () => {
      $$('[data-g]').forEach(q => q.setAttribute('aria-pressed', q === b));
      const only = b.dataset.g === 'crit';
      $$('.g-row', svg).forEach(r => r.classList.toggle('dim', only && r.dataset.crit !== 'true'));
      $$('.g-deps path', svg).forEach(p => {
        const a = D.acts.find(q => q.id === p.dataset.a), pp = D.acts.find(q => q.id === p.dataset.p);
        p.style.opacity = only && !(a.crit && pp.crit && pp.EF === a.ES) ? .08 : '';
      });
    }));
    $$('[data-f]').forEach(b => b.addEventListener('click', () => {
      $$('[data-f]').forEach(q => q.setAttribute('aria-pressed', q === b));
      $$('.g-fc', svg).forEach(r => r.style.opacity = b.dataset.f === 'off' ? 0 : 1);
    }));
  }

  /* ---------------- NETWORK ---------------- */
  function network() {
    const svg = $('#net');
    const level = { A: 1, B: 2, C: 3, D: 3, E: 4, F: 4, G: 4, H: 5, K: 5, J: 6, L: 6, M: 7, N: 8, O: 9 };
    const row = { A: 1, B: 1, C: 1, D: 2, E: 1, F: 2, G: 0, H: 1, K: 2, J: 1, L: 0, M: 1, N: 1, O: 1 };
    const NW = 112, NH = 92, CX = 126, CY = 122, X0 = 6, Y0 = 18;
    const pos = {};
    for (const k in level) pos[k] = [X0 + 44 + (level[k] - 1) * CX, Y0 + row[k] * CY];
    pos.S = [X0 + 2, Y0 + CY + 32]; pos.Z = [X0 + 44 + 8 * CX + NW + 18, Y0 + CY + 32];
    const W = pos.Z[0] + 44, H = Y0 + 2 * CY + NH + 30;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const defs = el('defs', {}, svg);
    for (const [id, c] of [['na', 'var(--ink-3)'], ['nc', 'var(--crit)']]) {
      const m = el('marker', { id, viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: 'auto' }, defs);
      el('path', { d: 'M0,0L8,4L0,8z', fill: c }, m);
    }
    const A = Object.fromEntries(D.acts.map(a => [a.id, a]));
    const out = id => id === 'S' || id === 'Z' ? [pos[id][0] + 14, pos[id][1] + 14] : [pos[id][0] + NW, pos[id][1] + NH / 2];
    const inn = id => id === 'S' || id === 'Z' ? [pos[id][0] + 2, pos[id][1] + 14] : [pos[id][0], pos[id][1] + NH / 2];
    const edges = [['S', 'A'], ...D.acts.flatMap(a => a.preds.map(p => [p, a.id])), ['O', 'Z']];
    const eg = el('g', {}, svg);
    edges.forEach(([p, q]) => {
      const crit = (p === 'S' || A[p].crit) && (q === 'Z' || A[q].crit) && (p === 'S' || q === 'Z' || A[p].EF === A[q].ES);
      const [x1, y1] = out(p), [x2, y2] = inn(q), mx = (x1 + x2) / 2;
      el('path', { d: `M${x1},${y1}C${mx},${y1} ${mx},${y2} ${x2 - 2},${y2}`, class: 'net-edge' + (crit ? ' crit' : ''), 'marker-end': `url(#${crit ? 'nc' : 'na'})`, 'data-p': p, 'data-q': q }, eg);
    });
    const ng = el('g', {}, svg);
    for (const id of ['S', 'Z']) {
      const [x, y] = pos[id], g = el('g', { class: 'net-node crit', 'data-id': id }, ng);
      el('circle', { cx: x + 14, cy: y + 14, r: 12, fill: 'var(--crit)' }, g);
      el('text', { x: x + 14, y: y + 46, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 650 }, g).textContent = id === 'S' ? 'Start' : 'End';
      el('text', { x: x + 14, y: y + 61, 'text-anchor': 'middle', 'font-size': 11, class: 't3 mono' }, g).textContent = id === 'S' ? 'day 0' : 'day 54';
    }
    D.acts.forEach(a => {
      const [x, y] = pos[a.id], g = el('g', { class: 'net-node' + (a.crit ? ' crit' : ''), 'data-id': a.id, tabindex: 0 }, ng);
      el('rect', { class: 'box', x, y, width: NW, height: NH, rx: 10 }, g);
      const ln = (x1, y1, x2, y2) => el('line', { x1, y1, x2, y2, stroke: a.crit ? 'var(--crit)' : 'var(--line)', 'stroke-opacity': a.crit ? .45 : 1 }, g);
      ln(x, y + 23, x + NW, y + 23); ln(x, y + NH - 23, x + NW, y + NH - 23);
      const t = (tx, ty, s, o = {}) => { el('text', Object.assign({ x: tx, y: ty, 'text-anchor': 'middle', 'font-size': 11, class: 'mono' }, o), g).textContent = s; };
      t(x + 16, y + 16, a.ES, { class: 'mono t3' }); t(x + NW / 2, y + 16, a.E + ' d', { 'font-weight': 700, 'font-size': 12 }); t(x + NW - 16, y + 16, a.EF, { class: 'mono t3' });
      t(x + 16, y + NH - 8, a.LS, { class: 'mono t3' }); t(x + NW / 2, y + NH - 8, 'S ' + a.slack, { 'font-weight': a.crit ? 700 : 400, fill: a.crit ? 'var(--crit)' : 'var(--ink-3)' }); t(x + NW - 16, y + NH - 8, a.LF, { class: 'mono t3' });
      el('text', { x: x + 9, y: y + 44, 'font-size': 14, 'font-weight': 750 }, g).textContent = a.id;
      const words = a.name.split(' (')[0].split(' '); const lines = ['']; words.forEach(w => { if ((lines.at(-1) + ' ' + w).trim().length > 13) lines.push(w); else lines[lines.length - 1] = (lines.at(-1) + ' ' + w).trim(); });
      lines.slice(0, 2).forEach((l, i) => { el('text', { x: x + 24, y: y + 44 + i * 14, 'font-size': 12 }, g).textContent = l + (i === 1 && lines.length > 2 ? '…' : ''); });
      bindTip(g, `<b>${a.id} · ${esc(a.name)}</b><div class="k">
        <span>O · M · P</span><span>${a.O} · ${a.M} · ${a.P} days</span>
        <span>E</span><span>(${a.O} + 4×${a.M} + ${a.P}) ÷ 6 = ${a.E} d</span>
        <span>σ</span><span>(${a.P} − ${a.O}) ÷ 6 = ${a.sd}</span>
        <span>ES · EF</span><span>${a.ES} · ${a.EF}</span><span>LS · LF</span><span>${a.LS} · ${a.LF}</span>
        <span>Slack</span><span>${a.slack} d${a.crit ? ' · critical' : ''}</span><span>Owner</span><span>${esc(a.owner)}</span></div>`);
    });
    // trace on click
    const preds = id => { const s = new Set(); const go = i => (A[i] ? A[i].preds : []).forEach(p => { if (!s.has(p)) { s.add(p); go(p); } }); go(id); return s; };
    const succs = id => { const s = new Set(); const go = i => D.acts.filter(a => a.preds.includes(i)).forEach(a => { if (!s.has(a.id)) { s.add(a.id); go(a.id); } }); go(id); return s; };
    let sel = null;
    const apply = () => {
      const keep = sel ? new Set([sel, ...preds(sel), ...succs(sel)]) : null;
      $$('.net-node', svg).forEach(n => n.classList.toggle('dim', !!keep && !keep.has(n.dataset.id) && !['S', 'Z'].includes(n.dataset.id)));
      $$('.net-edge', svg).forEach(e => e.classList.toggle('dim', !!keep && !(keep.has(e.dataset.p) || e.dataset.p === 'S') || (!!keep && !(keep.has(e.dataset.q) || e.dataset.q === 'Z'))));
    };
    $$('.net-node', svg).forEach(n => {
      const toggle = () => { const id = n.dataset.id; if (id === 'S' || id === 'Z') return; sel = sel === id ? null : id; apply(); };
      n.addEventListener('click', toggle);
      n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
    $('#cp').textContent = D.crit.join(' → ') + ` = ${D.finish} days`;
    $('#cpvar').textContent = D.cpvar; $('#cpsd').textContent = D.cpsd;
  }

  /* ---------------- TEAM ---------------- */
  function team() {
    const M = Object.fromEntries(D.members.map(m => [m.key, m]));
    const tree = $('#tree');
    tree.innerHTML = D.tree.map((d, i) => {
      const owners = [...new Set([d.owner, ...d.files.filter(f => f[2]).map(f => f[2])])];
      const total = d.files.reduce((s, f) => s + f[1], 0);
      return `<div class="dir ${i < 1 ? 'open' : ''}" data-key="${d.key}" data-owners="${owners.join(' ')}" role="button" tabindex="0" aria-expanded="${i < 1}">
        <span class="caret">›</span><span class="name">${d.dir}/</span><span style="color:var(--ink-3)">${total.toLocaleString()}</span>
        <span class="own"><a class="hash" href="${commit(d.hash)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${d.hash}</a>${owners.map(o => `<span class="ini" data-o="${o}">${o}</span>`).join('')}</span></div>
        <div class="files"><div>${d.files.map(f => {
          const o = f[2] || d.owner, h = f[3] || d.hash;
          const other = f[2] ? ` <a class="hash" href="${commit(h)}" target="_blank" rel="noopener" title="${M[o].name}">${o} · ${h}</a>` : '';
          return `<div class="file" data-o="${o}"><span>${f[0]}${other}</span><span class="loc">${f[1]}</span></div>`;
        }).join('')}</div></div>`;
    }).join('');
    const max = Math.max(...D.members.map(m => m.lines));
    $('#members').innerHTML = D.members.map(m => `
      <div class="member" data-key="${m.key}" tabindex="0" role="button" aria-pressed="false">
        <div><h3>${m.name}${m.alias ? ` <small>“${m.alias}”</small>` : ''}</h3>
          <a class="handle" href="https://github.com/${m.handle}" target="_blank" rel="noopener">@${m.handle}</a>
          <div class="role">${m.role}</div>
          <p>${m.built}</p>
          <div class="hashes">${m.hashes.map(h => `<a class="hash" href="${commit(h)}" target="_blank" rel="noopener">${h}</a>`).join('')}</div></div>
        <div class="mstat"><b>${m.commits}</b><span>${m.commits === 1 ? 'commit' : 'commits'}</span>
          <div style="margin-top:12px"><b style="font-size:17px">${m.lines.toLocaleString()}</b><span>lines added</span></div>
          <div class="mbar"><i style="--v:${(m.lines / max).toFixed(3)}"></i></div>
          <div style="margin-top:10px;font-size:12px;color:var(--ink-3);font-family:var(--sans)">Next: ${m.next}</div></div>
      </div>`).join('');
    let sel = null;
    const apply = () => {
      $$('.member').forEach(m => { m.classList.toggle('hl', m.dataset.key === sel); m.classList.toggle('dim', !!sel && m.dataset.key !== sel); m.setAttribute('aria-pressed', m.dataset.key === sel); });
      $$('.dir').forEach(d => {
        const mine = sel && d.dataset.owners.split(' ').includes(sel);
        d.classList.toggle('hl', !!mine); d.classList.toggle('dim', !!sel && !mine);
        if (mine) { d.classList.add('open'); d.setAttribute('aria-expanded', true); }
      });
      $$('.ini').forEach(i => i.classList.toggle('hl', i.dataset.o === sel));
      $$('.file').forEach(f => f.classList.toggle('dim', !!sel && f.dataset.o !== sel));
    };
    $$('.member').forEach(m => {
      const go = e => { if (e.target.closest('a')) return; sel = sel === m.dataset.key ? null : m.dataset.key; apply(); };
      m.addEventListener('click', go); m.addEventListener('keydown', e => { if (e.key === 'Enter') go(e); });
    });
    $$('.dir').forEach(d => {
      const go = () => { const o = d.classList.toggle('open'); d.setAttribute('aria-expanded', o); };
      d.addEventListener('click', go); d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      bindTip(d, () => { const k = D.tree.find(t => t.key === d.dataset.key); return `<b>${k.dir}/</b><div class="k"><span>Owner</span><span>${M[k.owner].name}</span><span>Commit</span><span>${k.hash}</span><span>Files</span><span>${k.files.length}</span></div>`; });
    });
  }

  /* ---------------- SPRINTS + RISKS + MATRIX ---------------- */
  function risksEtc() {
    $('#sprints').insertAdjacentHTML('beforeend', D.sprints.map(s => `
      <div class="sprint ${s.done ? 'done' : ''}"><span class="meta">${s.d}</span><h3>${s.n}</h3><div class="stage">${s.stage}</div><p>${s.g}</p>
      <div class="hashes">${s.ev.map(h => `<a class="hash" href="${commit(h)}" target="_blank" rel="noopener">${h}</a>`).join('') || '<span class="meta">planned</span>'}</div></div>`).join(''));
    $('#sprints .prog').style.setProperty('--w', '52%');
    const label = { open: 'Open', closed: 'Closed', controlled: 'Controlled', partly: 'Partly handled', watching: 'Watching' };
    $('#risklist').innerHTML = D.risks.map(r => `
      <article class="risk" data-resp="${r.resp}" data-status="${r.status}" data-happened="${r.happened === true}">
        <header><span class="id">${r.id}</span><h3>${r.title}</h3><span class="resp ${r.resp}">${r.resp}</span></header>
        <div class="cee"><div><span class="lab">Cause</span>${r.cause}</div><span class="arr">→</span><div><span class="lab">Event</span>${r.event}</div><span class="arr">→</span><div><span class="lab">Effect</span>${r.effect}</div></div>
        <p class="handled">${r.handled}</p>
        <footer><span class="st ${r.status}"><i></i>${label[r.status]}</span><span>P ${r.p} · I ${r.i}</span><span>${r.happened === true ? 'Happened' : r.happened === false ? 'Not yet' : 'Partly'}</span><span>reviewed 4 Dec</span></footer>
      </article>`).join('');
    let resp = 'all', stat = 'all';
    const apply = () => {
      let n = 0;
      $$('.risk').forEach(r => {
        const okR = resp === 'all' || r.dataset.resp === resp;
        const s = r.dataset.status;
        const okS = stat === 'all' || (stat === 'open' && (s === 'open' || s === 'partly')) || (stat === 'handled' && ['closed', 'controlled', 'watching'].includes(s)) || (stat === 'happened' && r.dataset.happened === 'true');
        r.classList.toggle('gone', !(okR && okS)); if (okR && okS) n++;
      });
      $('#rcount').textContent = `${n} of ${D.risks.length} risks`;
    };
    $$('#f-resp button').forEach(b => b.addEventListener('click', () => { $$('#f-resp button').forEach(q => q.setAttribute('aria-pressed', q === b)); resp = b.dataset.v; apply(); }));
    $$('#f-stat button').forEach(b => b.addEventListener('click', () => { $$('#f-stat button').forEach(q => q.setAttribute('aria-pressed', q === b)); stat = b.dataset.v; apply(); }));
    apply();
    // matrix: rows = influence high→low, cols = interest low→high
    const mx = $('#matrix');
    const quad = { '3-1': 'keep satisfied', '3-3': 'manage closely', '2-3': 'keep informed', '2-1': 'monitor', '1-2': 'keep informed' };
    let html = '';
    for (const inf of [3, 2, 1]) {
      html += `<div class="ax y">${['', 'Low', 'Medium', 'High'][inf]}</div>`;
      for (const int of [1, 2, 3]) {
        const who = D.stake.filter(s => s.inf === inf && s.int === int);
        html += `<div class="cell ${inf === 3 && int === 3 ? 'hot' : ''}" style="${int === 3 ? 'border-right:1px solid var(--line)' : ''}${inf === 1 ? ';border-bottom:1px solid var(--line)' : ''}">${who.map(s => `<span class="sh" data-id="${s.id}">${s.name}</span>`).join('')}${quad[inf + '-' + int] ? `<span class="q">${quad[inf + '-' + int]}</span>` : ''}</div>`;
      }
    }
    html += `<div></div><div class="ax">Low interest</div><div class="ax">Medium</div><div class="ax">High interest</div>`;
    mx.innerHTML = html;
    $$('.sh', mx).forEach(n => { const s = D.stake.find(q => q.id === n.dataset.id); bindTip(n, `<b>${s.id} · ${esc(s.name)}</b><div class="k"><span>Strategy</span><span>${s.strat}</span></div><div class="ev">${esc(s.how)}</div>`); });
  }

  /* ---------------- DOWNLOADS ---------------- */
  function docs() {
    $('#docs').innerHTML = D.pdfs.map((p, i) => `
      <div class="doc" data-reveal style="--d:${i % 4}">
        <span class="n">${p.n}</span>
        <div><h3>${p.title}</h3><p>${p.blurb}</p></div>
        <span class="sz">${p.pages} ${p.pages === 1 ? 'page' : 'pages'} · ${p.kb} KB</span>
        <div class="btns"><a class="btn sm magnetic" href="pdfs/${p.file}" target="_blank" rel="noopener">Open</a>
          <a class="btn sm primary magnetic" href="pdfs/${p.file}" download>Download</a></div>
      </div>`).join('');
  }

  /* ---------------- motion ---------------- */
  function motion() {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-count]', e.target).forEach(count);
      if (e.target.querySelector('#gantt')) e.target.querySelector('#gantt').classList.add('drawn');
      io.unobserve(e.target);
    }), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
    $$('[data-reveal]').forEach(n => io.observe(n));
    // counters
    function count(n) {
      if (n.dataset.done) return; n.dataset.done = 1;
      const to = +n.dataset.count, pre = n.dataset.prefix || '', suf = n.dataset.suffix || '';
      if (reduce) { n.textContent = pre + to + suf; return; }
      const t0 = performance.now(), dur = 1400;
      const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4); n.textContent = pre + Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }
    // magnetic buttons
    if (!reduce && matchMedia('(pointer:fine)').matches) {
      document.addEventListener('mousemove', e => {
        const b = e.target.closest && e.target.closest('.magnetic');
        $$('.magnetic').forEach(m => { if (m !== b) { m.style.setProperty('--mx', '0px'); m.style.setProperty('--my', '0px'); } });
        if (!b) return;
        const r = b.getBoundingClientRect();
        b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px');
        b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * .28).toFixed(1) + 'px');
      });
      // phone parallax
      const ph = $('#phone');
      addEventListener('scroll', () => { const y = Math.min(scrollY, 700); ph.style.transform = `translateY(${y * -.06}px) rotate(${y * .004}deg)`; }, { passive: true });
    }
    // active nav
    const links = $$('.nav ul a');
    const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section').forEach(s => so.observe(s));
    // phone demo: the card fee lands on the cheaper-looking listing (Phase 1 example)
    const fee = $('#fee1').parentElement, tot = $('#tot1');
    const tween = (n, from, to) => { const t0 = performance.now(); const s = t => { const k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3); n.textContent = Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(s); }; requestAnimationFrame(s); };
    if (!reduce) {
      fee.style.cssText = 'opacity:0;transform:translateY(-4px);transition:opacity .6s var(--ease),transform .8s var(--ease)';
      tot.textContent = '325';
      setTimeout(() => { fee.style.opacity = 1; fee.style.transform = 'none'; tween(tot, 325, 340); }, 1600);
    }
  }

  gantt(); network(); team(); risksEtc(); docs(); motion();
})();
