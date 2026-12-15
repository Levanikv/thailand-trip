{
const T = window.TRIP;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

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
  up:'<path d="m18 15-6-6-6 6"/>',
  check:'<path d="M5 12l5 5 9-10"/>',
  ext:'<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  nav:'<path d="M3 11 22 2l-9 19-2-8-8-2z"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  locate:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  route:'<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  city:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4"/>',
  mountain:'<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
  palm:'<path d="M13 8c0-2.8-2.5-5-5.5-5S2 5.2 2 8h2l1-1 1 1h4"/><path d="M13 7.1A5.8 5.8 0 0 1 16.5 6c3 0 5.5 2.2 5.5 5h-3l-1-1-1 1h-3"/><path d="M5.9 9.7c-2.2 2.2-2.3 5.5-.4 7.4l4.3-4.2.7-.7.7-.7 2.1-2.1c-1.9-2-5.2-1.8-7.4.3"/><path d="M11 15.5c.5 2.5-.2 4.5-1 6.5h4c2-5.5-.5-12-1-14"/>',
  waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const STOP_ICON = { bangkok:'city', chiangmai:'mountain', phuket:'sun', phiphi:'palm', railay:'waves', 'bangkok-retour':'city', 'paris-aller':'plane', 'paris-retour':'plane' };
const CODES = { t1:['CDG','BKK'], t2:['BKK','CNX'], t3:['CNX','HKT'], t4:['Rassada','Tonsai'], t5:['Tonsai','Railay'], t6:['KBV','BKK'], t7:['BKK','CDG'] };
const CATS = [
  { k:'legs', l:'Trajets', i:'route' },
  { k:'hotels', l:'Hôtels', i:'bed' },
  { k:'todo', l:'À faire', i:'star' },
];
const legIcon = m => /ferry|bateau/i.test(m) ? 'boat' : 'plane';

/* ── Dates & distances ── */
const D = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fd = (s, o = { day:'numeric', month:'short' }) => D(s).toLocaleDateString('fr-FR', o).replace(/\./g, '');
const nights = s => Math.round((D(s.to) - D(s.from)) / 864e5);
const span = s => s.from === s.to ? fd(s.from) : `${fd(s.from)} → ${fd(s.to)}`;
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
const fkm = n => `≈ ${String(n > 1000 ? Math.round(n / 50) * 50 : Math.round(n / 5) * 5).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} km`;

/* ── Index ── */
const stops = T.stops;
const SID = Object.fromEntries(stops.map(s => [s.id, s]));
let n = 0; stops.forEach(s => s.num = s.offmap ? 0 : ++n);
const thai = stops.filter(s => !s.offmap);
const items = {};
stops.forEach(s => {
  s.hotels.forEach(h => items[h.id] = { ...h, cat:'hotels', stop:s.id });
  s.todo.forEach(t => items[t.id] = { ...t, cat:'todo', stop:s.id });
});
T.legs.forEach(l => items[l.id] = { ...l, cat:'legs', stop:l.from });
T.infos.forEach(f => items[f.id] = { ...f, cat:'infos' });
const ofCat = k => Object.values(items).filter(i => i.cat === k);
const status = s => { const t = today(); return t < D(s.from) ? ['À venir', ''] : t > D(s.to) ? ['Passé', ''] : ['En cours', 'now']; };

/* Saved on this device only */
const KEY = 'th27-done';
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) {}
// confirmed bookings from the data file count as booked
Object.values(items).forEach(i => { if (i.status === 'booked') done.add(i.id); });
const kvList = it => it.kv ? `<div class="kv">${it.kv.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>` : '';
const hm = t => t ? t.replace(':', ' h ').replace(/^0/, '') : '';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch (e) {} };
const lbl = it => it.cat === 'todo' ? ['Marquer comme fait', 'Fait', 'À faire'] : ['Marquer comme réservé', 'Réservé', 'À réserver'];

/* ── Map ── */
const curve = (a, b, bend) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], c = [mx - dy * bend, my + dx * bend], out = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); }
  return out;
};
const legFeatures = () => T.legs.map((l, i) => {
  const a = SID[l.from], b = SID[l.to], far = a.offmap || b.offmap;
  const coords = far ? curve([a.lon, a.lat], [b.lon, b.lat], a.offmap ? .12 : -.12) : curve([a.lon, a.lat], [b.lon, b.lat], i % 2 ? .18 : -.18);
  items[l.id].mid = coords[20];
  return { type:'Feature', properties:{ id:l.id, far, past:D(l.date) < today() }, geometry:{ type:'LineString', coordinates:coords } };
});

// Real vector map (OpenFreeMap / OpenStreetMap): streets, place names, buildings.
// If it can't be reached (no network, or a sandboxed preview), a whole-world offline map takes over:
// Natural Earth land, borders, main roads and city names, with detailed coasts around the trip.
const offlineStyle = B => ({ version:8, sources:{
    world:{ type:'geojson', data:B.world }, region:{ type:'geojson', data:B.region },
    borders:{ type:'geojson', data:B.borders }, roads:{ type:'geojson', data:B.roads } },
  layers:[
    { id:'bg', type:'background', paint:{ 'background-color':'#0e1518' } },
    { id:'world', type:'fill', source:'world', paint:{ 'fill-color':['case', ['==', ['get', 'th'], 1], '#39433f', '#2a3133'] } },
    { id:'region', type:'fill', source:'region', paint:{ 'fill-color':['case', ['==', ['get', 'th'], 1], '#39433f', '#2a3133'] } },
    { id:'coast', type:'line', source:'region', minzoom:6, paint:{ 'line-color':'#4a5558', 'line-width':.9 } },
    { id:'borders', type:'line', source:'borders', paint:{ 'line-color':'#5b6466', 'line-width':['interpolate', ['linear'], ['zoom'], 2, .5, 8, 1.4], 'line-dasharray':[3, 2] } },
    { id:'roads-minor', type:'line', source:'roads', minzoom:6, filter:['==', ['get', 'm'], 0], layout:{ 'line-cap':'round', 'line-join':'round' }, paint:{ 'line-color':'#566064', 'line-width':['interpolate', ['linear'], ['zoom'], 6, .7, 12, 2.5] } },
    { id:'roads-major', type:'line', source:'roads', minzoom:4, filter:['==', ['get', 'm'], 1], layout:{ 'line-cap':'round', 'line-join':'round' }, paint:{ 'line-color':'#7a8489', 'line-width':['interpolate', ['linear'], ['zoom'], 4, .7, 8, 1.8, 12, 4] } },
  ] });
let offline = false, cityMk = [];
const goOffline = () => {
  if (offline) return; offline = true;
  const sc = document.createElement('script'); sc.src = 'js/base.js';
  sc.onload = () => {
    map.setStyle(offlineStyle(window.BASE));
    const mine = new Set(stops.map(s => s.name.replace('Koh ', '').toLowerCase()));
    cityMk = window.BASE.cities.filter(c => !mine.has(c[0].toLowerCase())).map(([name, lon, lat, rank, cap]) => {
      const e = document.createElement('div'); e.className = 'city' + (cap ? ' cap' : ''); e.textContent = name; e.dataset.r = rank;
      return new maplibregl.Marker({ element:e }).setLngLat([lon, lat]).addTo(map);
    });
    const cities = () => { const z = map.getZoom(); cityMk.forEach(m => { const r = +m.getElement().dataset.r; m.getElement().style.display = r <= z * 1.25 - 3.2 ? '' : 'none'; }); };
    map.on('zoom', cities); cities();
  };
  document.head.appendChild(sc);
};
let mode = 'plan'; try { mode = localStorage.getItem('th27-mode') || 'plan'; } catch (e) {}
const map = new maplibregl.Map({
  container:'map', attributionControl:false, maxPitch:70, dragRotate:true,
  style:'https://tiles.openfreemap.org/styles/dark',
  bounds:[[97.5, 7.4], [101.2, 19.2]],
  fitBoundsOptions:{ padding:{ top:200, bottom:330, left:40, right:40 } },
});
map.on('error', () => { if (!map.isStyleLoaded()) goOffline(); });
setTimeout(() => { if (!map.isStyleLoaded()) goOffline(); }, 8000);
const setVis = (id, on) => map.getLayer(id) && map.setLayoutProperty(id, 'visibility', on ? 'visible' : 'none');
const applyMode = () => { setVis('sat', mode === 'sat'); setVis('b3d', mode !== 'sat'); };
map.on('style.load', () => {
  const layers = map.getStyle().layers, firstSymbol = layers.find(l => l.type === 'symbol')?.id;
  const firstRoad = layers.find(l => /^(highway|road|railway)/.test(l.id))?.id || firstSymbol;
  map.addSource('sat', { type:'raster', tileSize:256, maxzoom:18, tiles:['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'], attribution:'Imagerie © Esri, Maxar, Earthstar Geographics' });
  map.addLayer({ id:'sat', type:'raster', source:'sat', paint:{ 'raster-saturation':-.2, 'raster-brightness-max':.82, 'raster-contrast':.06, 'raster-fade-duration':250 } }, firstRoad);
  if (map.getSource('openmaptiles')) {
    setVis('building', false);
    map.addLayer({ id:'b3d', type:'fill-extrusion', source:'openmaptiles', 'source-layer':'building', minzoom:13,
      paint:{ 'fill-extrusion-color':['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 6], 0, '#2a2f33', 60, '#3a4146'],
        'fill-extrusion-height':['interpolate', ['linear'], ['zoom'], 13, 0, 14.5, ['coalesce', ['get', 'render_height'], 6]],
        'fill-extrusion-base':['coalesce', ['get', 'render_min_height'], 0], 'fill-extrusion-opacity':.9 } }, firstSymbol);
  }
  map.addSource('route', { type:'geojson', data:{ type:'FeatureCollection', features:legFeatures() } });
  map.addLayer({ id:'route-case', type:'line', source:'route', layout:{ 'line-cap':'round', 'line-join':'round' }, paint:{ 'line-color':'#000', 'line-opacity':.4, 'line-width':7, 'line-blur':3 } });
  map.addLayer({ id:'route', type:'line', source:'route', layout:{ 'line-cap':'round', 'line-join':'round' }, paint:{ 'line-color':'#fff', 'line-width':2.8, 'line-dasharray':[1.6, 1.8], 'line-opacity':['case', ['get', 'far'], .6, .95] } });
  map.addLayer({ id:'route-past', type:'line', source:'route', filter:['==', ['get', 'past'], true], layout:{ 'line-cap':'round' }, paint:{ 'line-color':'#ffb51f', 'line-width':3.4 } });
  map.addLayer({ id:'route-sel', type:'line', source:'route', filter:['==', ['get', 'id'], ''], layout:{ 'line-cap':'round' }, paint:{ 'line-color':'#ffb51f', 'line-width':4.5 } });
  // lift the dark base a little so streets and names read on a phone
  for (const l of layers) {
    const id = l.id;
    if (l.type === 'background') map.setPaintProperty(id, 'background-color', '#202427');
    else if (id === 'water') map.setPaintProperty(id, 'fill-color', '#121b21');
    else if (l.type === 'line' && /^highway_(minor|path)/.test(id)) map.setPaintProperty(id, 'line-color', '#353b40');
    else if (l.type === 'line' && /^highway_major/.test(id)) map.setPaintProperty(id, 'line-color', '#474e54');
    else if (l.type === 'line' && /^highway_motorway/.test(id)) map.setPaintProperty(id, 'line-color', '#5a6168');
    else if (l.type === 'symbol' && l.paint && 'text-color' in l.paint) { map.setPaintProperty(id, 'text-color', /place_(city|town|country|state)/.test(id) ? '#d9dcde' : '#9ea4a8'); map.setPaintProperty(id, 'text-halo-color', 'rgba(16,18,20,.9)'); }
  }
  applyMode();
  boot();
  const at = document.querySelector('.maplibregl-ctrl-attrib');
  if (at && !at.dataset.w) { at.dataset.w = 1; at.querySelector('.maplibregl-ctrl-attrib-button')?.addEventListener('click', () => at.classList.toggle('open')); }
});
map.addControl(new maplibregl.AttributionControl({ compact:true }), 'bottom-right');
map.on('click', 'route', e => openItem(e.features[0].properties.id, true));
map.on('mouseenter', 'route', () => map.getCanvas().style.cursor = 'pointer');
map.on('mouseleave', 'route', () => map.getCanvas().style.cursor = '');

const pad = () => {
  const open = !$('#sheet').hidden, wide = innerWidth >= 760;
  const top = $('#top').offsetHeight + 30;
  if (open && !wide) return { top, bottom:$('#sheet').offsetHeight + 30, left:40, right:40 };
  if (wide) return { top:top + 10, bottom:60, left:open ? 520 : 500, right:open ? 500 : 80 };
  return { top, bottom:$('#dock').classList.contains('min') ? 110 : $('#dock').offsetHeight + 40, left:44, right:44 };
};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fit = (pts, o = {}) => {
  // Web-Mercator maths done by hand: cameraForBounds adds the map's stored padding and gives up
  const wx = lon => (lon + 180) / 360, wy = lat => (1 - Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) / Math.PI) / 2;
  const xs = pts.map(p => wx(p[0])), ys = pts.map(p => wy(p[1]));
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const q = pad(), c = map.getContainer(), aw = Math.max(c.clientWidth - q.left - q.right, 60), ah = Math.max(c.clientHeight - q.top - q.bottom, 60);
  const z = Math.log2(Math.min(aw / Math.max(x1 - x0, 1e-9) / 512, ah / Math.max(y1 - y0, 1e-9) / 512));
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const center = [cx * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * cy))) * 180 / Math.PI];
  map.flyTo({ center, zoom:Math.min(z - (o.pitch ? .35 : 0), o.max ?? 13.5), padding:q, pitch:o.pitch ?? 0, bearing:o.bearing ?? 0, duration:reduce || o.jump ? 0 : o.dur ?? 1800, essential:true, curve:1.5 });
};
const overview = jump => fit(thai.map(s => [s.lon, s.lat]), { max:7, pitch:0, jump });

/* ── Markers ── */
const el = (html, cls) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
/* ── Photos ── */
const PH = window.PHOTOS || { credits:{}, alias:{} };
const photoOf = id => {
  if (PH.credits[id]) return id;
  if (PH.alias[id]) return PH.alias[id];
  const it = items[id];
  if (it?.cat === 'hotels') return photoOf(it.stop);
  if (it?.cat === 'legs') return photoOf(it.to);
  return null;
};
const bg = (k, small) => k ? ` style="background-image:url(img/${k}${small ? '-s' : ''}.jpg)"` : '';
const credit = k => { const c = PH.credits[k]; return c ? `<a class="cr" href="${esc(c.src)}" target="_blank" rel="noopener">Photo ${esc(c.by)} · ${esc(c.lic)}</a>` : ''; };
const stopMk = [], clusterIds = ['phuket', 'phiphi', 'railay'];
const groups = [];
thai.forEach(s => { const g = groups.find(g => g.name === s.name); g ? g.stops.push(s) : groups.push({ name:s.name, stops:[s] }); });
groups.forEach(g => {
  const s = g.stops[0];
  const e = el(`<div class="g glass ph"${bg(photoOf(s.id), 1)}><b class="badge">${g.stops.map(x => x.num).join('·')}</b></div><span>${esc(g.name)}</span>`, 'mk');
  e.setAttribute('role', 'button'); e.setAttribute('aria-label', g.name); e.tabIndex = 0;
  e.onclick = ev => { ev.stopPropagation(); const i = g.stops.findIndex(x => x.id === state.stop); goStop(g.stops[(i + 1) % g.stops.length].id); };
  stopMk.push({ g, e, m:new maplibregl.Marker({ element:e }).setLngLat([s.lon, s.lat]).addTo(map) });
});
const cl = SID.phiphi, clE = el(`<div class="g glass ph"${bg('phiphi', 1)}><b class="badge">3·4·5</b></div><span>Phuket · Phi Phi · Railay</span>`, 'mk');
clE.onclick = ev => { ev.stopPropagation(); fit(clusterIds.map(id => [SID[id].lon, SID[id].lat]), { max:10, pitch:30 }); };
new maplibregl.Marker({ element:clE }).setLngLat([98.62, 7.9]).addTo(map);
const declutter = () => {
  const z = map.getZoom(), far = z < 8.2;
  clE.classList.toggle('hide', !far);
  stopMk.forEach(({ g, e }) => {
    e.classList.toggle('hide', far && clusterIds.includes(g.stops[0].id));
    e.classList.toggle('on', g.stops.some(s => s.id === state.stop));
    e.classList.toggle('dim', !!state.stop && !g.stops.some(s => s.id === state.stop) && z > 9);
  });
};
map.on('zoom', declutter);
// hide labels (then markers) that collide on screen, so dense areas stay readable
let deFrame = 0;
const dePois = () => { cancelAnimationFrame(deFrame); deFrame = requestAnimationFrame(() => {
  const placed = stopMk.filter(x => !x.e.classList.contains('hide')).map(x => map.project(x.m.getLngLat()));
  const order = [...poiMk].sort((a, b) => (b._el.classList.contains('on') - a._el.classList.contains('on')));
  order.forEach(m => {
    const p = map.project(m.getLngLat()), e = m._el, on = e.classList.contains('on');
    const near = placed.reduce((d, q) => Math.min(d, Math.hypot(q.x - p.x, q.y - p.y)), 1e9);
    e.classList.toggle('hide', !on && near < 34);
    e.classList.toggle('nolab', !on && near < 120);
    if (on || near >= 34) placed.push(p);
  });
}); };
map.on('move', dePois);

let poiMk = [];
const visible = () => {
  if (state.cat) return ofCat(state.cat);
  if (state.stop && !SID[state.stop].offmap) { const s = SID[state.stop]; return [...s.hotels, ...s.todo].map(x => items[x.id]); }
  return [];
};
const drawPois = () => {
  poiMk.forEach(m => m.remove()); poiMk = [];
  visible().forEach(it => {
    const leg = it.cat === 'legs';
    const e = el(leg ? `<div class="g glass">${ic(legIcon(it.mode))}${esc(fd(it.date))}</div>`
      : it.cat === 'todo' && photoOf(it.id) ? `<div class="g glass ph"${bg(photoOf(it.id), 1)}>${done.has(it.id) ? `<b class="badge">${ic('check')}</b>` : ''}</div>${state.cat ? '' : `<span>${esc(it.title.split(/ [—&] /)[0])}</span>`}`
      : `<div class="g glass">${ic(done.has(it.id) ? 'check' : it.cat === 'hotels' ? 'bed' : 'star')}</div>${state.cat ? '' : `<span>${esc(it.title.split(/ [—&] /)[0])}</span>`}`,
      `mk sm${leg ? ' leg' : ''}${done.has(it.id) ? ' done' : ''}${state.focus === it.id ? ' on' : ''}`);
    e.setAttribute('role', 'button'); e.setAttribute('aria-label', it.title);
    e.onclick = ev => { ev.stopPropagation(); openItem(it.id, true); };
    const ll = leg ? it.mid : [it.lon, it.lat];
    const mm = new maplibregl.Marker({ element:e }).setLngLat(ll).addTo(map); mm._el = e; poiMk.push(mm);
  });
  dePois();
  if (!map.getLayer('route-sel')) return declutter();
  map.setFilter('route-sel', ['==', ['get', 'id'], state.focus && items[state.focus]?.cat === 'legs' ? state.focus : (state.cat === 'legs' ? '__all' : '')]);
  if (state.cat === 'legs') map.setFilter('route-sel', ['!=', ['get', 'far'], true]);
  declutter();
};

/* ── Header ── */
const state = { stop:null, cat:null, focus:null };
$('#home').innerHTML = ic('route');
$('#infos').innerHTML = ic('info') + `<b class="badge">${T.infos.length}</b>`;
$('#recenter').innerHTML = ic('locate');
$('#knob').innerHTML = ic('up');
const tn = thai.reduce((a, s) => a + nights(s), 0);
$('#sub').textContent = `${thai.length} étapes · ${tn} nuits · ${fd(T.start)} → ${fd(T.end)}`;
const left = () => {
  const t = today(), a = D(T.start), b = D(T.end), d = Math.round((a - t) / 864e5);
  if (d > 0) return `${ic('plane')}<b>J-${d}</b><em>avant le départ</em>`;
  if (t <= b) { const s = thai.find(s => t >= D(s.from) && t < D(s.to)) || thai[thai.length - 1]; return `${ic('nav')}<b>Jour ${Math.round((t - a) / 864e5) + 1}</b><em>${esc(s.name)}</em>`; }
  return `${ic('check')}<b>Voyage terminé</b>`;
};
$('#left').innerHTML = left();
$('#cats').innerHTML = CATS.map(c => `<button class="cat glass" data-cat="${c.k}" aria-pressed="false">${ic(c.i)}${c.l}</button>`).join('');
$('#cats').onclick = e => { const b = e.target.closest('[data-cat]'); if (!b) return; state.cat === b.dataset.cat ? (closeSheet(), setCat(null), drawPois(), overview()) : openCat(b.dataset.cat); };
const setCat = k => { state.cat = k; document.querySelectorAll('.cat').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cat === k))); };
$('#home').onclick = $('#recenter').onclick = () => { closeSheet(); setCat(null); state.stop = null; state.focus = null; drawPois(); overview(); };
$('#infos').onclick = () => openCat('infos');

/* ── Stop cards ── */
const spark = (cur) => {
  const xs = thai.map(s => s.lon), ys = thai.map(s => s.lat), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  // laid out along time (x) with latitude as height: reads as a little route trace
  const P = thai.map((s, i) => [6 + i / (thai.length - 1) * 98, 6 + (1 - (s.lat - y0) / (y1 - y0)) * 32]);
  let d = `M${P[0][0]} ${P[0][1]}`;
  for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], mx = (a[0] + b[0]) / 2; d += `C${mx} ${a[1]} ${mx} ${b[1]} ${b[0]} ${b[1]}`; }
  const c = P[thai.indexOf(cur)];
  return `<svg viewBox="0 0 110 44" aria-hidden="true"><path d="${d}" fill="none" stroke="#ffb51f" stroke-width="2" stroke-linecap="round" opacity=".9"/>${c ? `<circle cx="${c[0]}" cy="${c[1]}" r="7" fill="#ffb51f" opacity=".3"/><circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#ffb51f" stroke="#fff" stroke-width="2"/>` : ''}</svg>`;
};
$('#rail').innerHTML = stops.map(s => {
  const [st, cls] = status(s);
  if (s.offmap) {
    const l = T.legs.find(l => l.from === s.id || l.to === s.id);
    return `<article class="card" data-stop="${s.id}" tabindex="0">
      <div class="pic"${bg(photoOf(s.id))}><span class="st ${cls}"><i></i>${st}</span></div>
      <div class="hd"><div><p class="k">${s.id === 'paris-aller' ? 'Vol aller' : 'Vol retour'} · ${esc(fd(l.date, { weekday:'short', day:'numeric', month:'short' }))}${l.dep ? ` · ${esc(hm(l.dep))}` : ''}${l.flight ? ` · ${esc(l.flight)}` : ''}</p><h2>${esc(l.title.replace(/ (BKK|CDG)/g, ''))}</h2></div></div>
      <div class="ft"><div class="stats"><div class="stat">Durée<span class="chip y">${ic('plane')}${esc(l.dur.replace(' direct', ''))}</span></div><div class="stat">Billet<span class="chip">${done.has(l.id) ? 'Réservé' : 'À réserver'}</span></div></div>
      <div class="spark"><span>≈ 9 450 km</span>${spark(null)}</div></div></article>`;
  }
  const nn = nights(s), h = s.hotels[0];
  return `<article class="card" data-stop="${s.id}" tabindex="0">
    <div class="pic"${bg(photoOf(s.id))}><span class="st ${cls}"><i></i>${st}</span></div>
    <div class="hd"><div><p class="k">Étape ${s.num} · ${esc(s.th)}</p><h2>${esc(s.name)}</h2></div></div>
    <div class="ft"><div class="stats">
      <div class="stat">À faire<span class="chip y">${ic('star')}${s.todo.length}</span></div>
      <div class="stat">Hôtel<span class="chip" data-h="${h?.id}">${ic('bed')}${h && done.has(h.id) ? 'OK' : '—'}</span></div></div>
    <div class="spark"><span>${esc(span(s))} · ${nn} nuit${nn > 1 ? 's' : ''}</span>${spark(s)}</div></div></article>`;
}).join('');
const rail = $('#rail'), cards = [...rail.children];
let quiet = false, railT = 0;
const centered = () => { const r = rail.getBoundingClientRect(), mid = innerWidth >= 760 ? r.left + 28 + 210 : r.left + r.width / 2; let best = 0, bd = 1e9; cards.forEach((c, i) => { const b = c.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid); if (d < bd) { bd = d; best = i; } }); return cards[best]; };
rail.addEventListener('scroll', () => { clearTimeout(railT); railT = setTimeout(() => { if (quiet) { quiet = false; return; } const c = centered(); if (c && c.dataset.stop !== state.stop) activate(c.dataset.stop, true); }, 140); }, { passive:true });
rail.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c) return; c.dataset.stop === state.stop ? details() : goStop(c.dataset.stop); });
rail.addEventListener('keydown', e => { if (e.key === 'Enter') { const c = e.target.closest('.card'); if (c) { activate(c.dataset.stop, true); details(); } } });
const refreshCards = () => cards.forEach(c => { const s = SID[c.dataset.stop], h = s.hotels[0], x = c.querySelector('[data-h]'); if (x && h) x.innerHTML = ic('bed') + (done.has(h.id) ? 'OK' : '—'); });

function activate(id, fly) {
  state.stop = id; state.focus = null; setCat(null);
  const s = SID[id];
  drawPois();
  if (!fly) return;
  if (s.offmap) return fit([[SID.bangkok.lon, SID.bangkok.lat], [s.lon, s.lat]], { max:4, pitch:0, dur:2200 });
  const pts = [[s.lon, s.lat], ...[...s.hotels, ...s.todo].map(x => [x.lon, x.lat])].filter(p => km({ lat:p[1], lon:p[0] }, s) < 14);
  fit(pts.length > 1 ? pts : [[s.lon, s.lat]], { max:14, pitch:52, bearing:-14 });
}
function goStop(id) {
  setMin(false);
  const c = cards.find(c => c.dataset.stop === id);
  quiet = true; c.scrollIntoView({ behavior:reduce ? 'auto' : 'smooth', inline:'center', block:'nearest' });
  closeSheet(); activate(id, true);
}
const details = () => { const s = SID[state.stop]; if (!s) return; if (s.offmap) openItem(T.legs.find(l => l.from === s.id || l.to === s.id).id, true); else openStop(s.id, true); };
const dock = $('#dock');
const setMin = on => { dock.style.setProperty('--rail', ($('#rail').offsetHeight + 4) + 'px'); dock.classList.toggle('min', on); $('#knob').innerHTML = ic('up'); $('#knob').setAttribute('aria-label', on ? 'Afficher les étapes' : 'Voir le détail'); };
map.on('dragstart', () => { if (sheet.hidden) setMin(true); });
map.on('click', e => { if (!sheet.hidden || map.queryRenderedFeatures(e.point, { layers:['route'] }).length) return; setMin(!dock.classList.contains('min')); });
$('#knob').onclick = () => { if (dock.classList.contains('min')) return setMin(false); if (!state.stop) activate(cards[0].dataset.stop, true); details(); };
$('#layer').innerHTML = ic('layers');
$('#layer').onclick = () => { mode = mode === 'sat' ? 'plan' : 'sat'; try { localStorage.setItem('th27-mode', mode); } catch (e) {} applyMode(); toast(mode === 'sat' ? 'Satellite' : 'Plan'); };

/* ── Sheet ── */
const sheet = $('#sheet'), body = $('#sheet-body'), scrim = $('#scrim');
let stack = [];
const show = html => {
  body.innerHTML = html; body.scrollTop = 0;
  if (sheet.hidden) { sheet.hidden = false; scrim.hidden = false; requestAnimationFrame(() => { sheet.classList.add('in'); scrim.classList.add('in'); }); }
  const h = body.querySelector('h2'); if (h) h.id = 'sh-title';
};
const closeSheet = () => {
  if (sheet.hidden) return;
  stack = []; state.focus = null; sheet.classList.remove('in'); scrim.classList.remove('in');
  setTimeout(() => { if (!sheet.classList.contains('in')) { sheet.hidden = true; scrim.hidden = true; } }, 400);
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  drawPois();
};
const back = () => { stack.pop(); stack.length ? stack[stack.length - 1]() : closeSheet(); };
const head = (k, title, sub, extra = '', ph = null) => {
  const sh = `<div class="sh">${stack.length > 1 ? `<button class="rb" data-back aria-label="Retour">${ic('back')}</button>` : ''}
  <div><p class="k">${k}</p>${title ? `<h2>${esc(title)}</h2>` : ''}${sub ? `<p class="th">${esc(sub)}</p>` : ''}${extra}</div>
  <button class="rb" data-close aria-label="Fermer">${ic('x')}</button></div>`;
  return ph ? `<div class="hero"><img src="img/${ph}.jpg" alt="" decoding="async">${sh}${credit(ph)}</div>` : sh;
};
const row = it => {
  const d = done.has(it.id), check = it.cat !== 'infos', [, ok, todo] = check ? lbl(it) : [];
  const icon = it.cat === 'legs' ? legIcon(it.mode) : it.cat === 'hotels' ? 'bed' : it.cat === 'todo' ? 'star' : 'info';
  const sub = it.cat === 'legs' ? `${fd(it.date, { weekday:'short', day:'numeric', month:'short' })} · ${it.mode} · ${it.dur}` : it.sub;
  const ph = it.cat === 'hotels' ? null : photoOf(it.id);
  return `<div class="row${d ? ' done' : ''}"><button class="main" data-open="${it.id}"><span class="ic${ph ? ' ph' : ''}"${bg(ph, 1)}>${ic(d ? 'check' : icon)}</span><span class="tx"><b>${esc(it.title)}</b><span>${esc(sub)}</span></span></button>
    ${check ? `<button class="ck" data-tog="${it.id}" aria-pressed="${d}"><span>${d ? ic('check') + ok : todo}</span></button>` : `<span class="ck" style="color:var(--mute)">${ic('next')}</span>`}</div>`;
};
const bar = list => { const k = list.filter(i => done.has(i.id)).length; return `<div class="grp"><span>${k} / ${list.length}</span></div><div class="bar"><i style="width:${list.length ? k / list.length * 100 : 0}%"></i></div>`; };

function openStop(id, nav, tab) {
  const s = SID[id]; if (!s) return;
  if (state.stop !== id) activate(id, false);
  const legs = T.legs.filter(l => l.from === id || l.to === id).map(l => items[l.id]);
  const tabs = [['todo', 'À faire', s.todo.length], ['hotels', 'Hôtel', s.hotels.length], ['legs', 'Trajets', legs.length], ['infos', 'Infos', s.infos.length]].filter(t => t[2]);
  let cur = tab || tabs[0][0];
  const draw = () => {
    const list = cur === 'todo' ? s.todo.map(x => items[x.id]) : cur === 'hotels' ? s.hotels.map(x => items[x.id]) : cur === 'legs' ? legs : null;
    const [st, cls] = status(s);
    show(head(`Étape ${s.num} · ${esc(span(s))} · ${nights(s)} nuit${nights(s) > 1 ? 's' : ''}`, s.name, s.th, '', photoOf(s.id)) +
      `<p class="lead">${esc(s.blurb)}</p>` +
      `<div class="tabs" role="tablist">${tabs.map(t => `<button class="tab" role="tab" data-tab="${t[0]}" aria-selected="${t[0] === cur}">${t[1]} <small>${t[2]}</small></button>`).join('')}</div>` +
      (cur === 'todo' ? bar(list) : '') +
      (list ? list.map(row).join('') : s.infos.map(x => `<div class="note"><b>${esc(x.t)}</b><p>${esc(x.b)}</p></div>`).join('')) +
      `<div class="acts two" style="margin-top:22px">${(() => { const i = stops.indexOf(s), p = stops[i - 1], q = stops[i + 1];
        return `${p ? `<button class="btn" data-stop="${p.id}">${ic('back')}${esc(p.name)}</button>` : '<span></span>'}${q ? `<button class="btn" data-stop="${q.id}">${esc(q.name)}${ic('next')}</button>` : '<span></span>'}`; })()}</div>`);
    body.querySelector('.tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { cur = b.dataset.tab; stack[stack.length - 1] = () => openStop(id, false, cur); draw(); } };
  };
  if (nav) stack = [];
  stack.push(() => openStop(id, false, cur)); if (!nav) stack.pop();
  if (!stack.length) stack.push(() => openStop(id, false, cur));
  draw();
  history.replaceState(null, '', '#' + id);
}

function openCat(k) {
  stack = []; state.focus = null;
  if (k !== 'infos') { setCat(k); state.stop = null; }
  const draw = () => {
    if (k === 'infos') return show(head('Avant & pendant le voyage', 'Infos pratiques', '', '', photoOf('cat-infos')) + T.infos.map(f => row(items[f.id])).join(''));
    const all = ofCat(k), c = CATS.find(c => c.k === k);
    show(head(k === 'todo' ? 'Toutes les étapes' : 'Tout le voyage', c.l, '', '', photoOf('cat-' + k)) + bar(all) +
      (k === 'legs' ? all.map(row).join('')
        : stops.map(s => ({ s, l:all.filter(i => i.stop === s.id) })).filter(g => g.l.length).map(g => `<div class="grp"><span>${esc(g.s.name)}</span><span>${esc(span(g.s))}</span></div>${g.l.map(row).join('')}`).join('')));
  };
  stack.push(draw); draw(); drawPois();
  if (k === 'legs') fit(thai.map(s => [s.lon, s.lat]), { max:7 });
  else if (k !== 'infos') fit(ofCat(k).map(i => [i.lon, i.lat]), { max:7 });
}

function openItem(id, nav) {
  const it = items[id]; if (!it) return;
  if (nav) stack = [];
  if (it.cat === 'todo' || it.cat === 'hotels') { if (!state.cat && state.stop !== it.stop) activate(it.stop, false); }
  const draw = () => {
    const d = done.has(id);
    if (it.cat === 'infos') return show(head('Infos pratiques', it.title, it.sub, '', photoOf(id)) + `<ul class="bul">${it.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` +
      (it.link ? `<div class="acts" style="margin-top:20px"><a class="btn k" href="${esc(it.link)}" target="_blank" rel="noopener">${ic('ext')}Site officiel</a></div>` : ''));
    const [lab, ok, todo] = lbl(it);
    if (it.cat === 'legs') {
      const a = SID[it.from], b = SID[it.to], [ca, cb] = CODES[id] || ['', ''];
      const q = /^avion$/i.test(it.mode) ? `https://www.google.com/travel/flights?q=${encodeURIComponent(`Flights from ${a.name} to ${b.name} on ${it.date}`)}` : `https://www.google.com/search?q=${encodeURIComponent(`${it.mode} ${a.name} ${b.name}`)}`;
      return show(head(`Trajet ${T.legs.indexOf(T.legs.find(l => l.id === id)) + 1} / ${T.legs.length} · ${esc(fd(it.date, { weekday:'short', day:'numeric', month:'short' }))}`, `${a.name} → ${b.name}`, '', d ? `<span class="st now" style="margin-top:10px"><i></i>${ok}</span>` : '', photoOf(id)) + `
        <div class="ride"><svg class="streets" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-10 30 L120 60 L260 20 L420 70 M40 -10 L70 160 M180 -10 C170 40 210 80 190 160 M300 -10 L330 60 L310 160 M-10 110 L150 90 L420 130 M120 60 C140 90 100 120 130 160 M260 20 C280 60 250 100 300 120"/></svg>
          
          <div class="tl"><div class="r1"><span>${esc(ca)}${it.dep ? `<i>${esc(hm(it.dep))}</i>` : ''}</span><b>${esc(it.dur.replace(/ direct| porte à porte/, ''))}</b><span>${esc(cb)}${it.arr ? `<i>${esc(hm(it.arr))}${it.arrNote ? `<sup>${esc(it.arrNote)}</sup>` : ''}</i>` : ''}</span></div>
            <div class="ln"><span class="d a"></span><span class="m">${ic(legIcon(it.mode))}</span><span class="d b"></span></div>
            <div class="r3"><span>${esc(a.name)}</span><em>${fkm(km(a, b))}</em><span>${esc(b.name)}</span></div></div></div>
        ${kvList(it)}<p class="body">${esc(it.b)}</p>
        <div class="acts two"><button class="btn ${d ? 'k' : 'y'}" data-tog="${id}">${ic('check')}${d ? ok : lab.replace('comme ', '')}</button>
        <a class="btn" href="${q}" target="_blank" rel="noopener">${ic('ext')}Billets</a></div>`);
    }
    const s = SID[it.stop];
    const maps = it.link && /google\.com\/maps/.test(it.link) ? it.link : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${it.title.split(' — ')[0]} ${s.name} Thailand`)}`;
    const [when, len] = (it.sub || '').split(' · ');
    show(head(`${it.cat === 'hotels' ? 'Hôtel' : 'À faire'} · ${esc(s.name)}`, it.title, '', `<span class="st${d ? ' now' : ''}" style="margin-top:12px"><i></i>${d ? ok : todo}</span>`, photoOf(id)) +
      (it.cat === 'hotels'
        ? `<div class="kv"><div><span>Arrivée</span><b>${esc(fd(it.from || s.from, { weekday:'short', day:'numeric', month:'short' }))}</b></div><div><span>Départ</span><b>${esc(fd(it.to || s.to, { weekday:'short', day:'numeric', month:'short' }))}</b></div></div>${kvList(it)}`
        : `<div class="kv"><div><span>En bref</span><b>${esc(when)}</b></div>${len ? `<div><span>Prévoir</span><b>${esc(len)}</b></div>` : ''}</div>`) +
      `<p class="body">${esc(it.b)}</p>
      <div class="acts"><button class="btn ${d ? 'k' : 'y'}" data-tog="${id}">${ic('check')}${d ? ok : lab}</button>
      <a class="btn" href="${esc(maps)}" target="_blank" rel="noopener">${ic('pin')}${it.cat === 'hotels' ? 'Chercher sur Google Maps' : 'Ouvrir dans Google Maps'}</a>
      ${it.link && it.link !== maps ? `<a class="btn" href="${esc(it.link)}" target="_blank" rel="noopener">${ic('ext')}Site</a>` : ''}</div>`);
  };
  stack.push(draw); draw();
  state.focus = id; drawPois();
  if (it.cat === 'legs') { const a = SID[it.from], b = SID[it.to]; return fit(a.offmap || b.offmap ? [[SID.bangkok.lon, SID.bangkok.lat], [2.5, 49]] : [[a.lon, a.lat], [b.lon, b.lat]], { max:a.offmap || b.offmap ? 4 : 10, pitch:a.offmap || b.offmap ? 0 : 30 }); }
  if (it.lat) map.flyTo({ center:[it.lon, it.lat], zoom:Math.max(map.getZoom(), 14.5), pitch:58, bearing:-18, padding:pad(), duration:reduce ? 0 : 1500, essential:true });
}

body.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.hasAttribute('data-close')) return closeSheet();
  if (b.hasAttribute('data-back')) return back();
  if (b.dataset.tog) { const id = b.dataset.tog; done.has(id) ? done.delete(id) : done.add(id); save(); toast(done.has(id) ? `${lbl(items[id])[1]} ✓` : 'Retiré'); stack[stack.length - 1](); drawPois(); refreshCards(); return; }
  if (b.dataset.open) return openItem(b.dataset.open);
  if (b.dataset.stop) { const id = b.dataset.stop; goStop(id); return SID[id].offmap ? null : setTimeout(() => openStop(id, true), 50); }
});
scrim.onclick = closeSheet;
addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) back(); });
{
  let y0 = null, dy = 0; const g = sheet.querySelector('.grab');
  g.addEventListener('pointerdown', e => { y0 = e.clientY; dy = 0; sheet.classList.add('drag'); g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); sheet.style.transform = `translateY(${dy}px)`; });
  const end = () => { if (y0 == null) return; y0 = null; sheet.classList.remove('drag'); sheet.style.transform = ''; if (dy > 90 || dy < 4) closeSheet(); };
  g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
}
let tt = 0;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('in'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('in'), 1600); };

/* ── Boot ── */
let booted = false;
function boot() {
  if (map.getLayer('route-sel')) drawPois();
  if (booted) return; booted = true;
  overview(true); declutter();
  document.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show');
  const h = location.hash.slice(1);
  if (SID[h]) { goStop(h); setTimeout(() => SID[h].offmap || openStop(h, true), 400); }
}
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (SID[h] && h !== state.stop) goStop(h); });
}
