{
const M = window.MAP, T = window.TRIP;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R = Math.PI / 180;
const P = (lat, lon) => [M.s * lon * R + M.tx, -M.s * Math.log(Math.tan(Math.PI / 4 + lat * R / 2)) + M.ty];

/* ── Icons ── */
const I = {
  plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  boat:'<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.4 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.9 5.3 2.8 7.8"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6M12 10v4M12 2v3"/>',
  bed:'<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
  star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  back:'<path d="m15 18-6-6 6-6"/>',
  next:'<path d="m9 18 6-6-6-6"/>',
  check:'<path d="M5 12l5 5 9-10"/>',
  ext:'<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  frame:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/>',
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

const CATS = [
  { k:'legs',   l:'Trajets', c:'var(--acc)', i:'plane' },
  { k:'hotels', l:'Hôtels',  c:'var(--hot)', i:'bed' },
  { k:'todo',   l:'À faire', c:'var(--do)',  i:'star' },
  { k:'infos',  l:'Infos',   c:'var(--inf)', i:'info', cls:'inf' },
];
const CAT = Object.fromEntries(CATS.map(c => [c.k, c]));
const legIcon = m => /ferry|bateau/i.test(m) ? 'boat' : 'plane';

/* ── Dates ── */
const D = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fd = (s, o = { day:'numeric', month:'short' }) => D(s).toLocaleDateString('fr-FR', o).replace('.', '');
const nights = s => Math.round((D(s.to) - D(s.from)) / 864e5);
const span = s => s.from === s.to ? fd(s.from) : `${fd(s.from)} → ${fd(s.to)}`;
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };

/* ── Index ── */
const stops = T.stops;
const SID = Object.fromEntries(stops.map((s, i) => [s.id, s]));
let num = 0;
stops.forEach(s => { s.num = s.offmap ? 0 : ++num; s.p = P(s.lat, s.lon); });
const items = {};
stops.forEach(s => {
  s.hotels.forEach(h => items[h.id] = { ...h, cat:'hotels', stop:s.id, p:P(h.lat, h.lon) });
  s.todo.forEach(t => items[t.id] = { ...t, cat:'todo', stop:s.id, p:P(t.lat, t.lon) });
});
T.legs.forEach(l => items[l.id] = { ...l, cat:'legs', stop:l.from });
T.infos.forEach(f => items[f.id] = { ...f, cat:'infos' });
const ofCat = k => Object.values(items).filter(i => i.cat === k);

/* ── Saved state (this device only) ── */
const KEY = 'th27-done';
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch (e) {} };
const doneLabel = it => it.cat === 'todo' ? ['Marquer comme fait', 'Fait'] : ['Marquer comme réservé', 'Réservé'];

/* ── Map: SVG ── */
const svg = $('#map'), stage = $('#stage'), pins = $('#pins');
const thai = stops.filter(s => !s.offmap);
const paris = P(49.0097, 2.5479);
const curve = (a, b, bend = .14) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
  const c = [mx - dy * bend, my + dx * bend];
  return { d:`M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`,
           mid:[.25 * a[0] + .5 * c[0] + .25 * b[0], .25 * a[1] + .5 * c[1] + .25 * b[1]] };
};
T.legs.forEach((l, i) => {
  const a = SID[l.from], b = SID[l.to], it = items[l.id];
  if (a.offmap || b.offmap) {
    const bk = (a.offmap ? b : a).p, dx = paris[0] - bk[0], dy = paris[1] - bk[1], L = Math.hypot(dx, dy);
    it.far = true;
    it.d = `M${bk[0].toFixed(1)} ${bk[1].toFixed(1)}L${paris[0].toFixed(1)} ${paris[1].toFixed(1)}`;
    const t = a.offmap ? 150 : 260;
    it.mid = [bk[0] + dx / L * t, bk[1] + dy / L * t];
  } else {
    const c = curve(a.p, b.p, i % 2 ? .16 : -.16);
    it.d = c.d; it.mid = c.mid;
  }
});
const dirP = (() => { const b = SID.bangkok.p, dx = paris[0] - b[0], dy = paris[1] - b[1], L = Math.hypot(dx, dy); return [b[0] + dx / L * 300, b[1] + dy / L * 300]; })();
svg.innerHTML =
  `<path class="o" d="${M.other}"/><path class="t" d="${M.th}"/>` +
  T.legs.map(l => `<path class="rt ${items[l.id].far ? 'far' : ''}" data-r="${l.id}" d="${items[l.id].d}"/>`).join('') +
  T.legs.map(l => `<path class="rt hit" data-leg="${l.id}" d="${items[l.id].d}"><title>${esc(l.title)}</title></path>`).join('');

/* ── Map: view ── */
let cw = 1, ch = 1, view = { x:0, y:0, w:M.W, h:M.H };
const MINW = 5, MAXW = 2400;
const measure = () => { cw = stage.clientWidth || 1; ch = stage.clientHeight || 1; };
const apply = () => {
  view.h = view.w * ch / cw;
  svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
  place();
};
const scr = p => [(p[0] - view.x) / view.w * cw, (p[1] - view.y) / view.h * ch];
const mobile = () => innerWidth < 900;
const pad = () => {
  const top = $('#top').offsetHeight + 20;
  const open = !$('#sheet').hidden && $('#sheet').classList.contains('in');
  const dock = $('#dock').offsetHeight + 16;
  if (open && mobile()) return { t:top, r:40, b:$('#sheet').offsetHeight + 24, l:40 };
  if (open) return { t:top, r:470, b:dock, l:60 };
  return { t:top, r:mobile() ? 50 : 80, b:dock, l:mobile() ? 40 : 80 };
};
const target = (pts, minW = 40) => {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const q = pad(), aw = Math.max(cw - q.l - q.r, 80), ah = Math.max(ch - q.t - q.b, 80);
  let k = Math.max((x1 - x0) / aw, (y1 - y0) / ah, minW / cw);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return { x:cx - (q.l + aw / 2) * k, y:cy - (q.t + ah / 2) * k, w:cw * k };
};
let anim = 0;
const fly = (pts, minW) => {
  const to = target(pts, minW), from = { ...view }, t0 = performance.now();
  const dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700;
  cancelAnimationFrame(anim);
  const step = now => {
    const t = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - (1 - t) ** 3;
    view.w = Math.exp(Math.log(from.w) + (Math.log(to.w) - Math.log(from.w)) * e);
    view.x = from.x + (to.x - from.x) * e; view.y = from.y + (to.y - from.y) * e;
    apply(); if (t < 1) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
};
const overview = () => fly(thai.map(s => s.p));
const zoomAt = (px, py, f) => {
  const w = Math.min(MAXW, Math.max(MINW, view.w * f)), mx = view.x + px / cw * view.w, my = view.y + py / ch * view.h, k = w / cw;
  view.x = mx - px * k; view.y = my - py * k; view.w = w; apply();
};

/* Pan / pinch / wheel */
const pts = new Map(); let dragged = false, last = null;
stage.addEventListener('pointerdown', e => {
  cancelAnimationFrame(anim);
  pts.set(e.pointerId, [e.clientX, e.clientY]); dragged = false; last = null;
});
addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return;
  const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
  const k = view.w / cw;
  if (pts.size === 1) {
    const dx = e.clientX - prev[0], dy = e.clientY - prev[1];
    if (Math.abs(dx) + Math.abs(dy) > 0) { if (!dragged && Math.hypot(dx, dy) < 3) return; dragged = true; stage.classList.add('drag'); }
    view.x -= dx * k; view.y -= dy * k; apply();
  } else if (pts.size === 2) {
    const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (last) { view.x -= (m[0] - last.m[0]) * k; view.y -= (m[1] - last.m[1]) * k; zoomAt(m[0], m[1], last.d / d); }
    last = { d, m }; dragged = true;
  }
});
const up = e => { pts.delete(e.pointerId); last = null; if (!pts.size) stage.classList.remove('drag'); };
addEventListener('pointerup', up); addEventListener('pointercancel', up);
stage.addEventListener('wheel', e => { e.preventDefault(); const r = stage.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(e.deltaY * (e.ctrlKey ? .01 : .0015))); }, { passive:false });
stage.addEventListener('dblclick', e => { const r = stage.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, .5); });

/* ── Map: pins ── */
const state = { sel:null, cat:null, focus:null };
const LABELS = [
  ['Mer d’Andaman', 9.3, 96.6, 'sea'], ['Golfe de Thaïlande', 10.4, 101.4, 'sea'],
  ['Myanmar', 17.2, 96.3, 'sea c'], ['Laos', 19.6, 102.6, 'sea c'], ['Cambodge', 12.9, 104.9, 'sea c'],
  ['Vietnam', 14.4, 108.3, 'sea c'], ['Malaisie', 4.4, 101.6, 'sea c'],
].map(([t, la, lo, c]) => ({ t, p:P(la, lo), c }));
const SIDE = { phuket:'l' };
const groups = []; // stops sharing a place (Bangkok aller / retour)
thai.forEach(s => { const g = groups.find(g => g.name === s.name); g ? g.stops.push(s) : groups.push({ name:s.name, p:s.p, stops:[s], side:SIDE[s.id] || 'r' }); });
let sig = '', poiEls = [];

const visibleItems = () => {
  if (state.cat && state.cat !== 'infos') return ofCat(state.cat);
  if (state.sel) { const s = SID[state.sel]; return [...s.hotels, ...s.todo].map(x => items[x.id]); }
  return [];
};
const renderPins = () => {
  const list = visibleItems();
  pins.innerHTML =
    LABELS.map(l => `<span class="${l.c}" data-x="${l.p[0]}" data-y="${l.p[1]}">${esc(l.t)}</span>`).join('') +
    `<span class="sea" data-x="${dirP[0]}" data-y="${dirP[1]}">Paris · ≈ 9 500 km</span>` +
    `<div id="stops"></div>` +
    list.map(it => it.cat === 'legs'
      ? `<button class="legpin" data-open="${it.id}" data-x="${it.mid[0]}" data-y="${it.mid[1]}">${ic(legIcon(it.mode))}${esc(fd(it.date))}</button>`
      : `<button class="poi ${done.has(it.id) ? 'done' : ''}" style="background:${CAT[it.cat].c}" data-open="${it.id}" data-x="${it.p[0]}" data-y="${it.p[1]}" aria-label="${esc(it.title)}">${ic(CAT[it.cat].i)}</button>`).join('');
  poiEls = [...pins.querySelectorAll('[data-x]')];
  sig = ''; place();
  svg.querySelectorAll('[data-r]').forEach(p => p.classList.toggle('on', state.focus === p.dataset.r || state.cat === 'legs'));
};
const place = () => {
  // cluster stop markers that overlap on screen
  const cl = [];
  groups.forEach(g => {
    const s = scr(g.p), c = cl.find(c => Math.hypot(c.s[0] - s[0], c.s[1] - s[1]) < 34);
    c ? c.g.push(g) : cl.push({ s, g:[g] });
  });
  const key = cl.map(c => c.g.map(g => g.name).join('+')).join('|') + state.sel;
  const host = $('#stops');
  if (host && key !== sig) {
    sig = key;
    host.innerHTML = cl.map((c, i) => {
      const ss = c.g.flatMap(g => g.stops), on = ss.some(s => s.id === state.sel);
      const name = c.g.length > 1 ? c.g.map(g => g.name.replace('Koh ', '')).join(' · ') : c.g[0].name;
      const dim = state.sel && !on ? ' dim' : '';
      return `<button class="stop ${c.g.length > 1 ? 'r' : c.g[0].side}${on ? ' on' : ''}${dim}" data-cl="${i}" aria-label="${esc(name)}"><span class="dot">${ss.map(s => s.num).join('·')}</span><span class="nm">${esc(name)}</span></button>`;
    }).join('');
    host._cl = cl;
  }
  if (host && host._cl) host.querySelectorAll('.stop').forEach((el, i) => {
    const c = cl[i] || host._cl[i]; if (!c) return;
    const p = c.g.length > 1 ? scr([c.g.reduce((a, g) => a + g.p[0], 0) / c.g.length, c.g.reduce((a, g) => a + g.p[1], 0) / c.g.length]) : scr(c.g[0].p);
    el.style.left = p[0] + 'px'; el.style.top = p[1] + 'px';
    el.classList.toggle('gone', c.g.length === 1 && c.g[0].stops.some(s => s.id === state.sel) && view.w < 80);
  });
  if (host) host._cl = cl;
  // other pins, hiding overlapping ones
  const shown = [];
  poiEls.forEach(el => {
    const p = scr([+el.dataset.x, +el.dataset.y]);
    el.style.left = p[0] + 'px'; el.style.top = p[1] + 'px';
    if (el.classList.contains('poi') || el.classList.contains('legpin')) {
      const hit = shown.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < (el.classList.contains('legpin') ? 40 : 26));
      const f = el.dataset.open === state.focus;
      el.style.visibility = hit && !f ? 'hidden' : '';
      if (!hit || f) shown.push(p);
      el.style.zIndex = f ? 3 : '';
    }
  });
};
pins.addEventListener('click', e => {
  if (dragged) return;
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.open) return openItem(b.dataset.open, true);
  if (b.dataset.cl) {
    const c = $('#stops')._cl[+b.dataset.cl], ss = c.g.flatMap(g => g.stops);
    if (ss.length > 1 && c.g.length > 1) return fly(ss.map(s => s.p), 60);
    const i = ss.findIndex(s => s.id === state.sel);
    openStop(ss[(i + 1) % ss.length].id, true);
  }
});
svg.addEventListener('click', e => { if (dragged) return; const p = e.target.closest('[data-leg]'); if (p) openItem(p.dataset.leg, true); });

/* ── Top + dock ── */
const tick = () => {
  const t = today(), a = D(T.start), b = D(T.end), n = Math.round((a - t) / 864e5);
  let txt;
  if (n > 0) txt = `J-${n}`;
  else if (t <= b) { const s = stops.find(s => t >= D(s.from) && t <= D(s.to) && !s.offmap) || stops[0]; txt = `Jour ${Math.round((t - a) / 864e5) + 1} · ${s.name}`; }
  else txt = 'Bon retour';
  $('#count').innerHTML = `${ic('frame')}${esc(txt)}`;
};
$('#count').onclick = () => { closeSheet(); setCat(null); state.sel = null; renderPins(); railOn(); overview(); };
$('#dates').textContent = `${fd(T.start, { day:'numeric', month:'long' })} → ${fd(T.end, { day:'numeric', month:'long', year:'numeric' })}`;

$('#cats').innerHTML = CATS.map(c => `<button class="chip ${c.cls || ''}" style="--c:${c.c}" data-cat="${c.k}" aria-pressed="false"><i></i>${c.l}</button>`).join('');
$('#cats').onclick = e => { const b = e.target.closest('[data-cat]'); if (!b) return; state.cat === b.dataset.cat ? (closeSheet(), setCat(null)) : openCat(b.dataset.cat); };
const setCat = k => { state.cat = k; document.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cat === k))); };

$('#rail').innerHTML = stops.map((s, i) => {
  const leg = T.legs.find(l => l.from === s.id);
  const nn = nights(s);
  const card = `<button class="stop-card" data-stop="${s.id}">
    <span class="n">${s.offmap ? `<b>${ic('plane').replace('<svg', '<svg style="width:12px;height:12px;margin-top:5px"')}</b>` : `<b>${s.num}</b>`}${esc(span(s))}</span>
    <h3>${esc(s.name)}</h3>
    <span class="meta">${s.offmap ? `<span class="tag">${esc(s.th)}</span>` : `<span class="tag">${nn} nuit${nn > 1 ? 's' : ''}</span>${s.todo.length ? `<span class="tag" style="--c:var(--do)"><i></i>${s.todo.length} à faire</span>` : ''}`}</span>
  </button>`;
  return card + (leg ? `<button class="leg-card" data-open="${leg.id}" aria-label="${esc(leg.title)}">${ic(legIcon(leg.mode))}${esc(fd(leg.date))}</button>` : '');
}).join('');
$('#rail').onclick = e => { const b = e.target.closest('button'); if (!b) return; b.dataset.stop ? openStop(b.dataset.stop, true) : openItem(b.dataset.open, true); };
const railOn = () => document.querySelectorAll('.stop-card').forEach(c => {
  const on = c.dataset.stop === state.sel; c.classList.toggle('on', on);
  if (on) c.scrollIntoView({ behavior:'smooth', inline:'center', block:'nearest' });
});

/* ── Sheet ── */
const sheet = $('#sheet'), body = $('#sheet-body'), scrim = $('#scrim');
let stack = [];
const show = (html, fresh) => {
  body.innerHTML = html; body.scrollTop = 0;
  if (sheet.hidden) {
    sheet.hidden = false; scrim.hidden = false; document.body.classList.add('panel');
    requestAnimationFrame(() => { sheet.classList.add('in'); scrim.classList.add('in'); });
  }
  const f = body.querySelector('h2'); if (f) f.id = 'sh-title';
};
const closeSheet = () => {
  if (sheet.hidden) return;
  stack = []; sheet.classList.remove('in'); scrim.classList.remove('in'); document.body.classList.remove('panel');
  state.focus = null;
  setTimeout(() => { if (!sheet.classList.contains('in')) { sheet.hidden = true; scrim.hidden = true; } }, 380);
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  renderPins();
};
const push = (fn, reset) => { reset ? stack = [fn] : stack.push(fn); fn(); };
const back = () => { stack.pop(); stack.length ? stack[stack.length - 1]() : closeSheet(); };
const head = (k, title, sub, c) => `<div class="sh-head" style="--c:${c || 'var(--acc)'}">
  ${stack.length > 1 ? `<button class="ib" data-back aria-label="Retour">${ic('back')}</button>` : ''}
  <div><div class="k"><i></i>${k}</div><h2>${esc(title)}</h2>${sub ? `<div class="th">${esc(sub)}</div>` : ''}</div>
  <button class="ib" data-close aria-label="Fermer">${ic('x')}</button></div>`;
const row = it => {
  const c = CAT[it.cat], d = done.has(it.id), canCheck = it.cat !== 'infos';
  return `<div class="item ${c.cls || ''}${d ? ' done' : ''}" style="--c:${c.c}">
    <button class="main" data-open="${it.id}"><span class="ic">${ic(it.cat === 'legs' ? legIcon(it.mode) : c.i)}</span>
    <span class="tx"><b>${esc(it.title)}</b><span>${esc(it.cat === 'legs' ? `${fd(it.date, { weekday:'short', day:'numeric', month:'short' })} · ${it.mode} · ${it.dur}` : it.sub)}</span></span></button>
    ${canCheck ? `<button class="ck" data-tog="${it.id}" aria-pressed="${d}" aria-label="${doneLabel(it)[0]}"><span>${ic('check')}</span></button>` : `<span class="ck nav">${ic('next')}</span>`}
  </div>`;
};
const prog = list => { const n = list.filter(i => done.has(i.id)).length; return { n, of:list.length, pct:list.length ? n / list.length * 100 : 0 }; };

function openStop(id, nav, tab) {
  const s = SID[id]; if (!s) return;
  state.sel = id; state.focus = null; setCat(null);
  if (nav) stack = [];
  const legsHere = T.legs.filter(l => l.from === id || l.to === id).map(l => items[l.id]);
  const tabs = [
    { k:'todo', l:'À faire', n:s.todo.length, c:'var(--do)' },
    { k:'hotels', l:'Hôtel', n:s.hotels.length, c:'var(--hot)' },
    { k:'legs', l:'Trajets', n:legsHere.length, c:'var(--acc)' },
    { k:'infos', l:'Infos', n:s.infos.length, c:'var(--inf)' },
  ].filter(t => t.n);
  let cur = tab || tabs[0]?.k;
  const i = stops.indexOf(s), prev = stops[i - 1], next = stops[i + 1];
  const draw = () => {
    const list = cur === 'todo' ? s.todo.map(x => items[x.id]) : cur === 'hotels' ? s.hotels.map(x => items[x.id]) : cur === 'legs' ? legsHere : null;
    const p = cur === 'todo' ? prog(list) : null;
    show(head(`${s.offmap ? 'Vol' : 'Étape ' + s.num} · ${span(s)}${s.offmap ? '' : ` · ${nights(s)} nuit${nights(s) > 1 ? 's' : ''}`}`, s.name, s.th) +
      `<p class="lead">${esc(s.blurb)}</p>` +
      (tabs.length ? `<div class="tabs" role="tablist">${tabs.map(t => `<button class="tab" role="tab" style="--c:${t.c}" data-tab="${t.k}" aria-selected="${t.k === cur}"><i></i>${t.l} <small>${t.n}</small></button>`).join('')}</div>` : '') +
      (p ? `<div class="grp"><span>${p.n} / ${p.of} faits</span></div><div class="prog"><i style="width:${p.pct}%"></i></div>` : '') +
      (list ? `<div class="list" style="margin-top:10px">${list.map(row).join('')}</div>`
            : s.infos.map(n => `<div class="note"><b>${esc(n.t)}</b><p>${esc(n.b)}</p></div>`).join('')) +
      `<div class="acts" style="grid-template-columns:1fr 1fr;margin-top:22px">
        ${prev ? `<button class="btn" data-stop="${prev.id}">${ic('back')}${esc(prev.name)}</button>` : '<span></span>'}
        ${next ? `<button class="btn" data-stop="${next.id}">${esc(next.name)}${ic('next')}</button>` : '<span></span>'}
      </div>`);
    body.querySelector('.tabs')?.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { cur = b.dataset.tab; stack[stack.length - 1] = () => openStop(id, false, cur); draw(); } });
  };
  if (nav) stack = [() => openStop(id, false, cur)];
  draw();
  history.replaceState(null, '', '#' + id);
  renderPins(); railOn();
  requestAnimationFrame(() => {
    if (s.offmap) return fly([SID.bangkok.p, dirP]);
    const ps = [s.p, ...s.hotels.map(h => items[h.id].p), ...s.todo.map(t => items[t.id].p)];
    // keep far day trips from zooming the map out too much
    const near = ps.filter(p => Math.hypot(p[0] - s.p[0], p[1] - s.p[1]) < 14);
    fly(near.length > 1 ? near : [s.p], 14);
  });
}

function openCat(k, keep) {
  setCat(k); state.sel = null; state.focus = null;
  const c = CAT[k];
  const draw = () => {
    if (k === 'infos') {
      show(head('Avant & pendant le voyage', 'Infos pratiques', '', c.c) + `<div class="list">${T.infos.map(f => row(items[f.id])).join('')}</div>`);
      return;
    }
    const all = ofCat(k), p = prog(all);
    const by = stops.map(s => ({ s, l:all.filter(i => i.stop === s.id) })).filter(g => g.l.length);
    show(head(`${p.n} / ${p.of} ${k === 'todo' ? 'faits' : 'réservés'}`, c.l, '', c.c) +
      `<div class="prog" style="margin:-4px 0 10px"><i style="width:${p.pct}%;background:${c.c}"></i></div>` +
      (k === 'legs' ? `<div class="list">${all.map(row).join('')}</div>`
        : by.map(g => `<div class="grp"><span>${esc(g.s.name)}</span><span>${esc(span(g.s))}</span></div><div class="list">${g.l.map(row).join('')}</div>`).join('')));
  };
  if (!keep) stack = [];
  stack.push(() => openCat(k, true)); if (keep) stack.pop();
  draw(); renderPins(); railOn();
  requestAnimationFrame(() => {
    if (k === 'infos') return;
    if (k === 'legs') return fly([...thai.map(s => s.p), SID.bangkok.p]);
    fly(ofCat(k).map(i => i.p));
  });
}

function openItem(id, nav) {
  const it = items[id]; if (!it) return;
  const c = CAT[it.cat], s = SID[it.stop];
  if (nav) { stack = []; if (it.cat !== 'legs' && it.cat !== 'infos') state.sel = it.stop; }
  const draw = () => {
    const d = done.has(id), [lab, ok] = doneLabel(it);
    let html;
    if (it.cat === 'infos') {
      html = head('Infos pratiques', it.title, it.sub, c.c) + `<ul class="bul" style="--c:var(--acc)">${it.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` +
        (it.link ? `<div class="acts" style="margin-top:18px"><a class="btn pri" href="${esc(it.link)}" target="_blank" rel="noopener">${ic('ext')}Site officiel</a></div>` : '');
    } else if (it.cat === 'legs') {
      const a = SID[it.from], b = SID[it.to];
      const q = /avion/i.test(it.mode) && !/bateau/i.test(it.mode)
        ? `https://www.google.com/travel/flights?q=${encodeURIComponent(`Flights from ${a.name} to ${b.name} on ${it.date}`)}`
        : `https://www.google.com/search?q=${encodeURIComponent(`${it.mode} ${a.name} ${b.name} horaires`)}`;
      html = head(`Trajet · ${fd(it.date, { weekday:'long', day:'numeric', month:'long' })}`, it.title, '', c.c) +
        `<div class="route"><span>${esc(a.name)}</span>${ic(legIcon(it.mode))}<span>${esc(b.name)}</span></div>` +
        `<div class="facts"><div class="fact"><span>Mode</span><b>${esc(it.mode)}</b></div><div class="fact"><span>Durée</span><b>${esc(it.dur)}</b></div></div>` +
        `<p class="body">${esc(it.b)}</p>` +
        `<div class="acts"><button class="btn ${d ? 'on' : 'pri'}" style="--c:${c.c}" data-tog="${id}">${ic('check')}${d ? ok : lab}</button>
          <a class="btn" href="${q}" target="_blank" rel="noopener">${ic('ext')}Chercher des billets</a>
          <button class="btn" data-stop="${b.id}">${ic('arrow')}Voir ${esc(b.name)}</button></div>`;
    } else {
      const maps = it.link && /google\.com\/maps/.test(it.link) ? it.link : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${it.title.split('—')[0]} ${s.name} Thailand`)}`;
      html = head(`${c.l} · ${s.name}`, it.title, it.sub, c.c) +
        (it.cat === 'hotels' ? `<div class="facts"><div class="fact"><span>Arrivée</span><b>${esc(fd(s.from, { weekday:'short', day:'numeric', month:'short' }))}</b></div><div class="fact"><span>Départ</span><b>${esc(fd(s.to, { weekday:'short', day:'numeric', month:'short' }))}</b></div></div>` : '') +
        `<p class="body">${esc(it.b)}</p>` +
        `<div class="acts"><button class="btn ${d ? 'on' : 'pri'}" style="--c:${c.c}" data-tog="${id}">${ic('check')}${d ? ok : lab}</button>
          <a class="btn" href="${esc(maps)}" target="_blank" rel="noopener">${ic('pin')}${it.cat === 'hotels' ? 'Chercher sur Google Maps' : 'Ouvrir dans Google Maps'}</a>
          ${it.link && it.link !== maps ? `<a class="btn" href="${esc(it.link)}" target="_blank" rel="noopener">${ic('ext')}Site</a>` : ''}
          <button class="btn" data-mapview>${ic('frame')}Voir sur la carte</button>
          ${stack.length < 2 ? `<button class="btn" data-stop="${s.id}">${ic('arrow')}Tout ${esc(s.name)}</button>` : ''}</div>`;
    }
    show(html);
  };
  stack.push(draw); draw();
  state.focus = id; renderPins(); railOn();
  requestAnimationFrame(() => {
    if (it.cat === 'legs') { const a = SID[it.from], b = SID[it.to]; return fly(a.offmap || b.offmap ? [SID.bangkok.p, dirP] : [a.p, b.p], 20); }
    if (it.p) fly([it.p], 10);
  });
}

body.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.hasAttribute('data-close')) return closeSheet();
  if (b.hasAttribute('data-back')) return back();
  if (b.dataset.tog) {
    const id = b.dataset.tog; done.has(id) ? done.delete(id) : done.add(id); save();
    toast(done.has(id) ? `${doneLabel(items[id])[1]} ✓` : 'Retiré');
    stack[stack.length - 1](); renderPins(); return;
  }
  if (b.dataset.open) { const it = items[b.dataset.open]; if (it.cat !== 'infos' && it.stop) state.sel = it.cat === 'legs' ? state.sel : it.stop; return openItem(b.dataset.open); }
  if (b.dataset.stop) return openStop(b.dataset.stop, true);
  if (b.hasAttribute('data-mapview')) { const f = state.focus; closeSheet(); state.focus = f; renderPins(); const it = items[f]; if (it?.p) setTimeout(() => fly([it.p], 8), 50); }
});
scrim.onclick = closeSheet;
addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) back(); });

/* Drag the sheet down to close (mobile) */
{
  let y0 = null, dy = 0;
  const g = sheet.querySelector('.grab');
  g.addEventListener('pointerdown', e => { y0 = e.clientY; dy = 0; sheet.classList.add('drag'); g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); sheet.style.transform = `translateY(${dy}px)`; });
  const end = () => { if (y0 == null) return; y0 = null; sheet.classList.remove('drag'); sheet.style.transform = ''; if (dy > 90) closeSheet(); };
  g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
  g.addEventListener('click', () => { if (dy < 4) closeSheet(); });
}

let tt = 0;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('in'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('in'), 1600); };

/* ── Boot ── */
const ro = new ResizeObserver(() => { const k = view.w / cw; measure(); view.w = k * cw; apply(); });
ro.observe(stage);
measure(); tick(); renderPins();
view = { ...view, ...target(thai.map(s => s.p)) }; apply();
const fromHash = () => { const h = location.hash.slice(1); if (SID[h]) openStop(h, true); };
addEventListener('hashchange', fromHash);
fromHash();
}
