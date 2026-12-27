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
  let a = lim ? Math.max(-lim, Math.min(lim, balance)) : balance;
  const floor = which === 'k' ? Math.min(C.FLOOR, base) : 0;
  if (base - a < floor) a = base - floor;
  a = C.r1(a);
  return { base, today: C.r1(base - a), balance, applied: a, limited: Math.abs(a - balance) > 0.05 };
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

/* ---------- search ---------- */
C.plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9%]+/g, ' ').trim();
const near = (a, b) => { // one typo apart
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
};
// usage: {foodId: {n, last}}; more often and more recent ranks first
C.search = (foods, q, usage, now) => {
  const words = C.plain(q).split(' ').filter(Boolean);
  const use = f => { const u = usage[f.id]; return u ? 5 + Math.log2(1 + u.n) * 4 + Math.max(0, 14 - (now - u.last) / 864e5) : 0; };
  const res = [];
  for (const f of foods) {
    let score = use(f) + (f.fav ? 30 : 0) + (f.rank || 0);
    if (words.length) {
      const name = C.plain(f.name).split(' '), extra = C.plain(f.words || '').split(' ');
      let ok = true;
      for (const w of words) {
        let s = 0;
        if (name.includes(w)) s = 40; else if (name.some(n => n.startsWith(w))) s = 32;
        else if (extra.includes(w)) s = 22; else if (extra.some(n => n.startsWith(w))) s = 16;
        else if (w.length > 2 && name.concat(extra).some(n => n.includes(w))) s = 8;
        else if (w.length > 3 && name.concat(extra).some(n => near(w, n) || near(w, n.slice(0, w.length)))) s = 5;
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
C.amount = e => {
  const u = e.unit === 'g' ? 'g' : ' ' + e.unit + (e.unit === 'pc' ? 's' : '');
  const x = n => C.num(n, 2) + (e.unit === 'g' ? 'g' : '');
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
  v: 1, entries: [], meals: [], custom: [], edits: {}, hidden: [], favs: [], saved: [], targets: [], clears: { k: [], p: [] },
  manualDay: null, body: null,
  settings: { reset: '00:00', carryK: true, carryP: true, limitK: 300, limitP: 0, theme: 'auto' }
});
const isN = x => typeof x === 'number' && isFinite(x) && x >= 0;
// Returns a clean state, or throws if the file is not one of ours.
C.load = raw => {
  const o = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (!o || o.v !== 1 || !Array.isArray(o.entries)) throw new Error('not a UY Food Log backup');
  const f = C.fresh(), arr = x => Array.isArray(x) ? x.filter(y => y != null) : [];
  const s = Object.assign({}, f, o);
  s.settings = Object.assign({}, f.settings, o.settings);
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(s.settings.reset)) s.settings.reset = '00:00';
  s.entries = o.entries.filter(e => e && C.isKey(e.day) && isN(e.qty) && isN(e.k) && isN(e.p) && typeof e.name === 'string');
  for (const k of ['meals', 'custom', 'hidden', 'favs', 'saved', 'targets']) s[k] = arr(o[k]);
  s.custom = s.custom.filter(x => x.id && typeof x.name === 'string' && isN(x.k) && isN(x.p));
  s.targets = s.targets.filter(t => C.isKey(t.from));
  s.edits = o.edits && typeof o.edits === 'object' ? o.edits : {};
  s.clears = { k: arr(o.clears && o.clears.k), p: arr(o.clears && o.clears.p) };
  if (!C.isKey(s.manualDay)) s.manualDay = null;
  return s;
};
root.C = C;
if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
