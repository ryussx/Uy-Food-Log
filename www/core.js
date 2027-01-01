/* Pure logic: no DOM, no storage. Tested by test/core.test.js. */
(function (root) {
const C = {};
const pad = n => String(n).padStart(2, '0');
C.key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
C.toDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
C.addDays = (k, n) => { const d = C.toDate(k); d.setDate(d.getDate() + n); return C.key(d); };
C.isKey = k => typeof k === 'string' && /^\d{4}-\d\d-\d\d$/.test(k) && C.key(C.toDate(k)) === k;
C.r1 = n => Math.round((n + Number.EPSILON) * 10) / 10;

/* ---------- days ---------- */
// A reset before noon keeps late-night food on the day before.
// A reset from noon on closes the day early.
C.autoDay = (now, reset) => {
  const [h, m] = (reset || '00:00').split(':').map(Number);
  const at = h * 60 + m, mins = now.getHours() * 60 + now.getMinutes(), k = C.key(now);
  if (at < 720) return mins < at ? C.addDays(k, -1) : k;
  return mins >= at ? C.addDays(k, 1) : k;
};
// A manual start is only ever ahead of the clock until the reset catches up, so no day is skipped.
C.currentDay = (s, now) => {
  const a = C.autoDay(now, s.settings.reset);
  return s.manualDay && s.manualDay > a ? s.manualDay : a;
};

/* ---------- amounts ---------- */
// "120-18.9", "98+88.1", "3*20"
C.calc = str => {
  const t = String(str).replace(/[−–]/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '').replace(/\s/g, '').replace(/[-+*/.]+$/, '');
  if (!t) return 0;
  if (!/^(\d+\.?\d*|\.\d+)([-+*/](\d+\.?\d*|\.\d+))*$/.test(t)) return NaN;
  const tok = t.match(/\d+\.?\d*|\.\d+|[-+*/]/g);
  let sum = 0, sign = 1, cur = +tok[0];
  for (let i = 1; i < tok.length; i += 2) {
    const op = tok[i], v = +tok[i + 1];
    if (op === '*') cur *= v; else if (op === '/') cur /= v;
    else { sum += sign * cur; sign = op === '+' ? 1 : -1; cur = v; }
  }
  return Math.round((sum + sign * cur) * 1000) / 1000;
};
// ts is when an item was typed in; at is the time eaten, when the user has set one.
C.at = e => e.at || e.ts || 0;
// Meals by the time they started, items inside a meal by time.
C.order = list => {
  const start = {};
  for (const e of list) start[e.meal] = Math.min(start[e.meal] ?? Infinity, C.at(e));
  const first = {}; list.forEach((e, i) => { if (!(e.meal in first)) first[e.meal] = i; });
  return list.map((e, i) => [e, i]).sort(([a, i], [b, j]) => a.meal === b.meal ? C.at(a) - C.at(b) || i - j : start[a.meal] - start[b.meal] || first[a.meal] - first[b.meal]).map(x => x[0]);
};
// The moment a clock time falls on, for a food day that may start at another hour.
C.timeOn = (day, hhmm, reset) => {
  const [h, m] = hhmm.split(':').map(Number), make = k => { const d = C.toDate(k); d.setHours(h, m, 0, 0); return d; };
  for (const n of [0, 1, -1]) { const d = make(C.addDays(day, n)); if (C.autoDay(d, reset) === day) return d.getTime(); }
  return make(day).getTime();
};
C.left = e => (e.bone || 0) + (e.uneaten || 0);
C.net = e => Math.max(0, Math.round((e.qty - C.left(e)) * 1000) / 1000);
C.kcal = e => C.net(e) * e.k;
C.prot = e => C.net(e) * e.p;
C.sum = list => list.reduce((a, e) => ({ k: a.k + C.kcal(e), p: a.p + C.prot(e) }), { k: 0, p: 0 });
// Share one plate-weight between items by served weight, never more than an item has left.
C.split = (total, items) => {
  const room = items.map(x => Math.max(0, x)), all = room.reduce((a, b) => a + b, 0);
  if (!(total > 0) || !all) return room.map(() => 0);
  const t = Math.min(total, all);
  const out = room.map(r => Math.floor(t * r / all * 10) / 10);
  let rest = Math.round((t - out.reduce((a, b) => a + b, 0)) * 10) / 10;
  for (let i = 0; rest > 0.049 && i < 1000; i++) {
    const j = i % out.length;
    if (out[j] + 0.1 <= room[j] + 1e-9) { out[j] = C.r1(out[j] + 0.1); rest = C.r1(rest - 0.1); }
  }
  return out;
};

/* ---------- targets and carryover ---------- */
C.FLOOR = 1200;
// targets: [{from, k, p}] sorted by day; null means no target
C.targetFor = (s, day) => {
  let t = { k: null, p: null };
  for (const x of s.targets) if (x.from <= day) t = x;
  return t;
};
C.setTarget = (s, day, k, p) => {
  s.targets = s.targets.filter(t => t.from !== day);
  s.targets.push({ from: day, k: k || null, p: p || null });
  s.targets.sort((a, b) => a.from < b.from ? -1 : 1);
};
C.byDay = s => {
  const m = {};
  for (const e of s.entries) (m[e.day] = m[e.day] || []).push(e);
  return m;
};
// Balance = eaten minus target, over every logged day before `day`, since the last clear.
C.balance = (s, day, which) => {
  const clears = (s.clears[which] || []).filter(c => c.day <= day);
  const from = clears.length ? clears.reduce((a, c) => c.day > a ? c.day : a, '') : '';
  const m = C.byDay(s);
  let b = 0;
  for (const d of Object.keys(m)) {
    if (d >= day || d < from) continue;
    const t = C.targetFor(s, d)[which];
    if (t) b += C.sum(m[d])[which] - t;
  }
  return C.r1(b);
};
C.plan = (s, day, which) => {
  const base = C.targetFor(s, day)[which];
  if (!base) return { base: null, today: null, balance: 0, applied: 0, limited: false };
  const st = s.settings, on = which === 'k' ? st.carryK : st.carryP;
  if (!on) return { base, today: base, balance: 0, applied: 0, limited: false };
  const balance = C.balance(s, day, which), lim = which === 'k' ? st.limitK : st.limitP;
  let a = lim ? Math.max(-lim, Math.min(lim, balance)) : balance, why = 'limit';
  const floor = which === 'k' ? Math.min(C.FLOOR, base) : 0;
  if (base - a < floor) { a = base - floor; why = 'floor'; }
  a = C.r1(a);
  return { base, today: C.r1(base - a), balance, applied: a, limited: Math.abs(a - balance) > 0.05, why };
};

// What the day shows. Carryover either joins the day's count (target stays put) or moves the target.
// What is left to eat is the same both ways.
C.show = (s, day, which, eaten) => {
  const p = C.plan(s, day, which), add = s.settings.carryAs !== 'target';
  return Object.assign(p, { add, count: C.r1(eaten + (add ? p.applied : 0)), goal: add ? p.base : p.today });
};

/* ---------- body estimates ---------- */
C.ACT = [['Mostly sitting', 1.2], ['Light exercise, 1–3 days a week', 1.375], ['Moderate exercise, 3–5 days a week', 1.55], ['Hard exercise, 6–7 days a week', 1.725], ['Very hard daily training or physical job', 1.9]];
C.body = ({ sex, age, cm, kg, act }) => {
  const bmr = 10 * kg + 6.25 * cm - 5 * age + (sex === 'm' ? 5 : -161); // Mifflin-St Jeor
  const tdee = bmr * act, bmi = kg / Math.pow(cm / 100, 2), min = sex === 'm' ? 1500 : 1200;
  const goal = d => Math.round(Math.max(d < 0 ? Math.min(min, tdee) : 0, tdee + d) / 10) * 10;
  return {
    bmr: Math.round(bmr), tdee: Math.round(tdee), bmi: C.r1(bmi),
    band: bmi < 18.5 ? 'underweight' : bmi < 25 ? 'healthy range' : bmi < 30 ? 'overweight' : 'obese range',
    pLow: Math.round(kg * 1.2), pMid: Math.round(kg * 1.6), pHigh: Math.round(kg * 2),
    lose: goal(-500), loseSlow: goal(-250), keep: goal(0), gain: goal(250), canLose: bmi >= 18.5
  };
};

/* ---------- weight and blood pressure ---------- */
// A weight keeps the number and unit it was typed in, so converting never changes it.
C.LB = 0.45359237;
C.toKg = (w, u) => u === 'lb' ? w * C.LB : w;
C.conv = (w, from, to) => from === to ? w : C.r1(to === 'lb' ? w / C.LB : w * C.LB);
C.weight = (r, u) => C.conv(r.w, r.u, u);
C.okWeight = (w, u) => typeof w === 'number' && C.toKg(w, u) >= 20 && C.toKg(w, u) <= 400;
C.okBP = (a, b) => a >= 50 && a <= 300 && b >= 20 && b <= 200 && a > b;
C.okPulse = x => x >= 20 && x <= 250;
const cleanReading = r => {
  if (!r || typeof r !== 'object' || !isN(r.ts) || !r.ts || r.ts > 864e13) return null;
  const o = { id: cid(r.id) || 'x-' + r.ts, ts: r.ts };
  if ((r.u === 'kg' || r.u === 'lb') && C.okWeight(r.w, r.u)) { o.w = r.w; o.u = r.u; }
  if (isN(r.sys) && isN(r.dia) && C.okBP(r.sys, r.dia)) { o.sys = r.sys; o.dia = r.dia; }
  if (isN(r.pulse) && C.okPulse(r.pulse)) o.pulse = r.pulse;
  return o.w || o.sys || o.pulse ? o : null;
};
C.byTime = l => l.slice().sort((a, b) => a.ts - b.ts);

/* ---------- search ---------- */
C.plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9%]+/g, ' ').trim();
const near = (a, b) => { // one typo apart
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
};
const tokens = new Map();
const tok = t => { let v = tokens.get(t); if (!v) tokens.set(t, v = C.plain(t).split(' ')); return v; };
// usage: {foodId: {n, last}}; more often and more recent ranks first. Typos are only tried when nothing matches.
C.search = (foods, q, usage, now, exact) => { const r = find(foods, q, usage, now, false); return exact || r.length || !q.trim() ? r : find(foods, q, usage, now, true); };
const find = (foods, q, usage, now, typos) => {
  const words = C.plain(q).split(' ').filter(Boolean);
  const use = f => { const u = usage[f.id]; return u ? 5 + Math.log2(1 + u.n) * 4 + Math.max(0, 14 - (now - u.last) / 864e5) : 0; };
  const res = [];
  for (const f of foods) {
    let score = use(f) + (f.fav ? 30 : 0) + (f.rank || 0);
    if (words.length) {
      const name = tok(f.name), extra = f.words ? tok(f.words) : [];
      let ok = true;
      for (const w of words) {
        let s = 0;
        if (name.includes(w)) s = 40; else if (name.some(n => n.startsWith(w))) s = 32;
        else if (extra.includes(w)) s = 22; else if (extra.some(n => n.startsWith(w))) s = 16;
        else if (w.length > 2 && name.concat(extra).some(n => n.includes(w))) s = 8;
        else if (typos && w.length > 3 && name.concat(extra).some(n => near(w, n) || near(w, n.slice(0, w.length)))) s = 5;
        if (!s) { ok = false; break; }
        score += s;
      }
      if (!ok) continue;
      if (name[0].startsWith(words[0])) score += 4;
      score -= name.length * 0.5;
    }
    res.push([score, f]);
  }
  res.sort((a, b) => b[0] - a[0] || (a[1].name < b[1].name ? -1 : 1));
  return res.map(x => x[1]);
};

/* ---------- text ---------- */
C.num = (n, d = 1) => (Math.round((n + Number.EPSILON) * 10 ** d) / 10 ** d).toLocaleString('en-US', { maximumFractionDigits: d });
C.same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
C.count = (n, l) => /^[\d½¼]/.test(l) ? (n === 1 ? l : C.num(n, 2) + ' × ' + l) : C.num(n, 2) + ' ' + l;
C.amount = e => {
  const u = e.unit === 'g' ? 'g' : ' ' + e.unit + (e.unit === 'pc' ? 's' : '');
  const x = n => C.num(n, 2) + (e.unit === 'g' ? 'g' : '');
  if (e.m) {
    const l = C.left(e), z = (e.unit === 'g' ? 'g' : ' ' + e.unit), parts = [e.bone ? '- ' + x(e.bone) + ' bones' : '', e.uneaten ? '- ' + x(e.uneaten) + ' uneaten' : ''].filter(Boolean).join(' ');
    return C.count(e.m.n, e.m.l) + ' ≈ ' + C.num(e.qty, 1) + z + (l ? ' ' + parts + ' = ' + C.num(C.net(e), 1) + z : '');
  }
  const ex = String(e.expr || '').replace(/\*/g, '×').replace(/([-+×/])/g, ' $1 ');
  const hasMath = /[-+×/]/.test(ex);
  const l = C.left(e);
  const parts = [];
  if (e.bone) parts.push('- ' + x(e.bone) + ' bones');
  if (e.uneaten) parts.push('- ' + x(e.uneaten) + ' uneaten');
  const n1 = C.net(e) === 1 && e.unit === 'pc' ? ' pc' : u;
  if (!hasMath && !l) return C.num(e.qty, 2) + n1;
  const head = hasMath ? (l && /[-+/×]/.test(ex) ? '(' + ex + ')' : ex) : C.num(e.qty, 2);
  return (head + (e.unit === 'g' ? 'g' : '') + ' ' + parts.join(' ')).trim() + ' = ' + C.num(C.net(e), 2) + n1;
};
C.tape = list => list.map(e => '+' + C.r1(C.kcal(e)) + ' - ' + (e.fid === 'quick' ? e.name : C.amount(e) + ' ' + e.name)).join('\n');

/* ---------- saved data ---------- */
C.fresh = () => ({
  v: 1, entries: [], meals: [], custom: [], edits: {}, sizes: {}, hidden: [], favs: [], saved: [], targets: [], clears: { k: [], p: [] }, readings: [],
  manualDay: null, body: null,
  settings: { reset: '00:00', carryK: true, carryP: true, limitK: 0, limV: 2, limitP: 0, theme: 'auto', wu: 'kg', carryAs: 'add' }
});
const isN = x => typeof x === 'number' && isFinite(x) && x >= 0;
// Files can come from other people, so every field is checked before it is used.
const cid = x => String(x == null ? '' : x).replace(/[^\w-]/g, '').slice(0, 60);
const txt = (x, n = 120) => String(x == null ? '' : x).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const unit = x => txt(x, 12).replace(/[^\p{L}\p{N} ]/gu, '') || 'g';
const cleanSize = z => z && typeof z === 'object' && txt(z.l) && isN(z.g) && z.g > 0 && z.g <= 5000 ? Object.assign({ l: txt(z.l, 40), g: z.g }, /^[A-Z]$/.test(z.s) ? { s: z.s } : {}) : null;
const cleanItem = i => {
  const o = { fid: cid(i.fid) || 'quick', name: txt(i.name) || 'Item', unit: unit(i.unit), k: i.k, p: i.p, qty: i.qty };
  if (typeof i.expr === 'string') o.expr = /^[\d.+*/-]*$/.test(i.expr) ? i.expr.slice(0, 60) : '';
  for (const f of ['bone', 'uneaten']) if (isN(i[f])) o[f] = i[f];
  if (/^[A-Z]$/.test(i.src)) o.src = i.src;
  const m = cleanSize(i.m); if (m && isN(i.m.n) && i.m.n > 0) o.m = Object.assign(m, { n: i.m.n });
  return o;
};
const okItem = i => i && typeof i === 'object' && isN(i.k) && isN(i.p) && isN(i.qty) && typeof i.name === 'string';
const cleanFood = f => {
  const o = { id: cid(f.id), name: txt(f.name), unit: unit(f.unit), k: f.k, p: f.p, words: txt(f.words), cat: 'Mine', est: !!f.est };
  if (f.src === 'O') { o.src = 'O'; if (isN(f.ok) && isN(f.op)) { o.ok = f.ok; o.op = f.op; } }
  return o;
};
const okFood = f => f && typeof f === 'object' && typeof f.name === 'string' && txt(f.name) && isN(f.k) && isN(f.p);
C.FOODS_V = 'foods-1';
// Returns a clean state, or throws if the file is not one of ours.
C.load = raw => {
  const o = typeof raw === 'string' ? JSON.parse(raw) : raw;
  const foodsOnly = !!o && o.v === C.FOODS_V;
  if (!o || !(foodsOnly || (o.v === 1 && Array.isArray(o.entries)))) throw new Error('not a UY Food Log backup');
  const s = C.fresh(), arr = x => Array.isArray(x) ? x.filter(y => y != null) : [];
  s.custom = arr(o.custom).filter(f => okFood(f) && cid(f.id)).map(cleanFood);
  s.edits = {};
  for (const [id, f] of Object.entries(o.edits && typeof o.edits === 'object' ? o.edits : {})) if (okFood(f) && cid(id) === id && id !== '__proto__') s.edits[id] = { name: txt(f.name), unit: unit(f.unit), k: f.k, p: f.p, est: !!f.est };
  s.saved = arr(o.saved).filter(m => typeof m === 'object' && cid(m.id)).map(m => ({ id: cid(m.id), name: txt(m.name) || 'Meal', items: arr(m.items).filter(okItem).map(cleanItem) })).filter(m => m.items.length);
  if (o.sizes && typeof o.sizes === 'object') for (const [id, l] of Object.entries(o.sizes)) { const z = arr(l).map(cleanSize).filter(Boolean); if (cid(id) === id && id !== '__proto__' && z.length) s.sizes[id] = z; }
  if (foodsOnly) return Object.assign(s, { foodsOnly: true });
  s.entries = o.entries.filter(e => okItem(e) && C.isKey(e.day)).map(e => {
    const c = Object.assign({ id: cid(e.id), day: e.day, meal: cid(e.meal), ts: isN(e.ts) ? e.ts : 0 }, cleanItem(e));
    if (isN(e.at) && e.at && e.at < 864e13) c.at = e.at;
    if (!c.id) c.id = 'x-' + [c.day, c.ts, c.fid, c.qty, c.k].join('-').replace(/[^\w-]/g, '_');
    if (!c.meal) c.meal = 'x-' + c.day;
    return c;
  });
  s.readings = C.byTime(arr(o.readings).map(cleanReading).filter(Boolean));
  s.favs = arr(o.favs).map(cid); s.hidden = arr(o.hidden).map(cid);
  s.targets = arr(o.targets).filter(t => C.isKey(t.from)).map(t => ({ from: t.from, k: isN(t.k) && t.k ? t.k : null, p: isN(t.p) && t.p ? t.p : null })).sort((a, b) => a.from < b.from ? -1 : 1);
  for (const w of ['k', 'p']) s.clears[w] = arr(o.clears && o.clears[w]).filter(c => C.isKey(c.day)).map(c => ({ day: c.day, on: C.isKey(c.on) ? c.on : c.day, was: Number.isFinite(c.was) ? c.was : 0 }));
  s.manualDay = C.isKey(o.manualDay) ? o.manualDay : null;
  if (o.openMeal) s.openMeal = cid(o.openMeal);
  if (isN(o.savedAt)) s.savedAt = o.savedAt;
  const b = o.body; if (b && [b.age, b.cm, b.kg, b.act].every(isN)) s.body = { sex: b.sex === 'f' ? 'f' : 'm', age: b.age, cm: b.cm, kg: b.kg, act: b.act };
  const t = o.settings || {}, u = s.settings;
  if (/^([01]\d|2[0-3]):[0-5]\d$/.test(t.reset)) u.reset = t.reset;
  for (const k of ['carryK', 'carryP']) if (typeof t[k] === 'boolean') u[k] = t[k];
  for (const k of ['limitK', 'limitP']) if (isN(t[k])) u[k] = t[k];
  // Early versions came with a 300-calorie limit nobody had asked for.
  if (t.limV !== 2 && u.limitK === 300) u.limitK = 0;
  if (['auto', 'light', 'dark'].includes(t.theme)) u.theme = t.theme;
  if (t.wu === 'lb') u.wu = 'lb';
  if (t.carryAs === 'target') u.carryAs = 'target';
  return s;
};
// A file holding foods and saved meals only: no log, targets or body details.
C.foodsFile = s => ({ v: C.FOODS_V, custom: s.custom, edits: s.edits, sizes: s.sizes || {}, saved: s.saved });

/* ---------- merging ---------- */
// Adds what `inc` has and `mine` lacks. Nothing in `mine` is changed or removed.
C.merge = (mine, inc, base, withLog) => {
  const s = JSON.parse(JSON.stringify(mine));
  const r = { foods: 0, foodsSame: 0, differ: [], meals: 0, mealsSame: 0, entries: 0, entriesSame: 0, days: 0, readings: 0, readingsSame: 0 };
  const same = (a, b) => Math.abs(a.k - b.k) < 1e-3 && Math.abs(a.p - b.p) < 1e-3 && a.unit === b.unit;
  const now = () => base.concat(s.custom).map(f => Object.assign({}, f, s.edits[f.id]));
  const map = {};
  const differ = (m, t) => r.differ.push({ name: m.name, mine: { k: m.k, p: m.p, unit: m.unit }, theirs: { k: t.k, p: t.p, unit: t.unit } });
  for (const f of inc.custom) {
    const t = Object.assign({}, f, inc.edits[f.id]), all = now();
    const m = all.find(x => x.id === f.id) || all.find(x => C.plain(x.name) === C.plain(t.name));
    if (!m) { s.custom.push(f); r.foods++; continue; }
    if (m.unit === t.unit) map[f.id] = m.id;
    if (same(m, t)) r.foodsSame++; else differ(m, t);
  }
  const customIds = new Set(inc.custom.map(f => f.id));
  for (const id of Object.keys(inc.edits)) {
    if (customIds.has(id)) continue;
    const m = now().find(x => x.id === id);
    if (m && !same(m, inc.edits[id])) differ(m, inc.edits[id]);
  }
  for (const [id, l] of Object.entries(inc.sizes || {})) {
    const to = map[id] || id, have = (s.sizes = s.sizes || {})[to] || [], add = l.filter(z => !have.some(y => C.same(y.l, z.l)));
    if (add.length) s.sizes[to] = have.concat(add);
  }
  const re = i => Object.assign({}, i, { fid: map[i.fid] || i.fid });
  const sig = m => JSON.stringify(m.items.map(i => [C.plain(i.name), i.unit, i.qty]));
  for (const m of inc.saved) {
    const twin = s.saved.find(x => x.id === m.id) || s.saved.find(x => C.plain(x.name) === C.plain(m.name) && sig(x) === sig(m));
    if (twin) { r.mealsSame++; continue; }
    let name = m.name; for (let n = 2; s.saved.some(x => C.plain(x.name) === C.plain(name)); n++) name = m.name + ' (' + n + ')';
    s.saved.push({ id: m.id, name, items: m.items.map(re) }); r.meals++;
  }
  if (withLog) {
    const ids = new Set(s.entries.map(e => e.id)), had = new Set(s.entries.map(e => e.day)), added = new Set();
    for (const e of inc.entries) {
      if (ids.has(e.id)) { r.entriesSame++; continue; }
      ids.add(e.id); s.entries.push(re(e)); r.entries++;
      if (!had.has(e.day)) added.add(e.day);
    }
    r.days = added.size;
    if (r.entries) s.entries.sort((a, b) => a.ts - b.ts);
    const rid = new Set((s.readings = s.readings || []).map(x => x.id));
    for (const x of inc.readings || []) { if (rid.has(x.id)) { r.readingsSame++; continue; } rid.add(x.id); s.readings.push(x); r.readings++; }
    s.readings = C.byTime(s.readings);
  }
  return { state: s, r };
};
/* ---------- databases ---------- */
C.db = (text, prefix, src) => text.split('\n').map(l => { const [id, name, k, p, m] = l.split('|'); return { id: prefix + id, name, ...(m ? { m } : {}), k: +k, p: +p, unit: 'g', words: '', cat: src === 'P' ? 'FNRI' : 'USDA', src, est: false }; });
// Reads an Open Food Facts answer (either search service, or one product) into foods per gram.
C.off = d => {
  const list = d && (d.products || d.hits || (d.product ? [d.product] : [])), out = [], seen = new Set();
  for (const x of Array.isArray(list) ? list : []) {
    if (!x || typeof x !== 'object') continue;
    const n = x.nutriments || {}, num = v => (v === '' || v == null ? NaN : +v);
    let k = num(n['energy-kcal_100g']); if (!isFinite(k)) k = num(n['energy_100g']) / 4.184;
    const p = num(n.proteins_100g), code = String(x.code || '').replace(/\D/g, ''), brand = txt(Array.isArray(x.brands) ? x.brands[0] : String(x.brands || '').split(',')[0], 40), nm = txt(x.product_name || x.product_name_en, 90);
    if (!code || !nm || seen.has(code) || !(k >= 0 && k <= 910) || p > 100 || p < 0) continue;
    seen.add(code);
    out.push({ id: 'off-' + code, name: brand && !C.plain(nm).includes(C.plain(brand)) ? brand + ' ' + nm : nm, unit: 'g', k: +(k / 100).toFixed(4), p: isFinite(p) ? +(p / 100).toFixed(4) : 0, words: code, cat: 'Mine', est: !isFinite(p), src: 'O' });
  }
  return out;
};
root.C = C;
if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
