const t = require('node:test'), A = require('node:assert/strict');
const C = require('../www/core.js'), F = require('../www/foods.js');
const at = (d, h, m = 0) => { const [y, mo, da] = d.split('-').map(Number); return new Date(y, mo - 1, da, h, m); };
const st = (o = {}) => Object.assign(C.fresh(), o);
const eat = (day, k, p = 0) => ({ id: day + k, day, qty: 1, k, p, name: 'x', unit: 'serving' });

t('amount math', () => {
  A.equal(C.calc('120-18.9'), 101.1); A.equal(C.calc('98+88.1'), 186.1); A.equal(C.calc('3×20-5'), 55);
  A.equal(C.calc('120-'), 120); A.equal(C.calc('100−10−5'), 85); A.ok(Number.isNaN(C.calc('1..2'))); A.equal(C.calc(''), 0);
});
t('day reset', () => {
  A.equal(C.autoDay(at('2026-12-27', 23, 59), '00:00'), '2026-12-27');
  A.equal(C.autoDay(at('2026-12-28', 0, 0), '00:00'), '2026-12-28');
  A.equal(C.autoDay(at('2026-12-28', 1), '03:00'), '2026-12-27');
  A.equal(C.autoDay(at('2027-01-01', 1), '03:00'), '2026-12-31');
  A.equal(C.autoDay(at('2026-12-27', 22), '21:00'), '2026-12-28');
});
t('manual next day never skips a day', () => {
  const s = st({ manualDay: '2026-12-28' });
  A.equal(C.currentDay(s, at('2026-12-27', 22)), '2026-12-28');
  A.equal(C.currentDay(s, at('2026-12-28', 9)), '2026-12-28');
  A.equal(C.currentDay(s, at('2026-12-29', 0, 1)), '2026-12-29');
});
t('leftovers', () => {
  const e = { qty: 120, k: 2.2, p: 0.28, bone: 18.9, unit: 'g', name: 'Chicken' };
  A.equal(C.net(e), 101.1); A.equal(C.r1(C.kcal(e)), 222.4);
  A.equal(C.amount(e), '120g - 18.9g bones = 101.1g');
  A.equal(C.net({ qty: 10, bone: 50 }), 0);
});
t('shared bones split adds up and never exceeds an item', () => {
  for (const [w, it] of [[20, [100, 50]], [10, [33.3, 33.3, 33.3]], [500, [10, 20]], [7.7, [1, 200, 3.3]]]) {
    const o = C.split(w, it);
    A.ok(Math.abs(o.reduce((a, b) => a + b, 0) - Math.min(w, it.reduce((a, b) => a + b))) < 0.11, JSON.stringify(o));
    o.forEach((x, i) => A.ok(x <= it[i] + 1e-9));
  }
  A.deepEqual(C.split(30, [100, 50]), [20, 10]);
});
t('carryover examples from the plan', () => {
  let s = st({ entries: [eat('2026-12-27', 2200, 145)] }); C.setTarget(s, '2026-12-27', 2000, 125);
  A.equal(C.plan(s, '2026-12-28', 'k').today, 1800); A.equal(C.plan(s, '2026-12-28', 'p').today, 105);
  s.entries = [eat('2026-12-27', 1850, 110)];
  A.equal(C.plan(s, '2026-12-28', 'k').today, 2150); A.equal(C.plan(s, '2026-12-28', 'p').today, 140);
});
t('limit holds the rest in the balance', () => {
  const s = st({ entries: [eat('2026-12-26', 2900)] }); C.setTarget(s, '2026-12-26', 2000, null); s.settings.limitK = 300;
  let p = C.plan(s, '2026-12-27', 'k'); A.deepEqual([p.balance, p.applied, p.today, p.limited], [900, 300, 1700, true]);
  s.entries.push(eat('2026-12-27', 1700));
  A.equal(C.plan(s, '2026-12-28', 'k').balance, 600);
});
t('never clears by itself, skips empty days, clears by hand', () => {
  const s = st({ entries: [eat('2026-01-05', 2100)] }); C.setTarget(s, '2026-01-01', 2000, null);
  A.equal(C.balance(s, '2026-12-28', 'k'), 100);
  s.clears.k.push({ day: '2026-12-28' }); A.equal(C.balance(s, '2026-12-28', 'k'), 0);
  A.equal(C.balance(s, '2026-02-01', 'k'), 100);
  s.entries.push(eat('2026-12-28', 2050)); A.equal(C.balance(s, '2026-12-29', 'k'), 50);
});
t('editing a past day changes the balance; no target means no balance', () => {
  const s = st({ entries: [eat('2026-12-27', 2200)] });
  A.equal(C.plan(s, '2026-12-28', 'k').today, null); A.equal(C.balance(s, '2026-12-28', 'k'), 0);
  C.setTarget(s, '2026-12-27', 2000, null); s.entries[0].k = 2050; A.equal(C.balance(s, '2026-12-28', 'k'), 50);
  C.setTarget(s, '2026-12-28', 1800, null); A.equal(C.balance(s, '2026-12-28', 'k'), 50);
});
t('today never drops under 1,200 cal', () => {
  const s = st({ entries: [eat('2026-12-27', 6000)] }); s.settings.limitK = 0; C.setTarget(s, '2026-12-27', 2000, null);
  const p = C.plan(s, '2026-12-28', 'k'); A.equal(p.today, 1200); A.equal(p.balance, 4000);
});
t('body estimate (Mifflin-St Jeor)', () => {
  const b = C.body({ sex: 'm', age: 40, cm: 175, kg: 80, act: 1.55 });
  A.equal(b.bmr, 1699); A.equal(b.tdee, 2633); A.equal(b.bmi, 26.1); A.equal(b.pMid, 128);
  A.equal(C.body({ sex: 'f', age: 60, cm: 150, kg: 45, act: 1.2 }).lose >= 1000, true);
});
t('search', () => {
  const top = q => C.search(F, q, {}, Date.now())[0]?.name;
  A.equal(top('bro'), 'Brown rice'); A.equal(top('brown rice'), 'Brown rice'); A.equal(top('hard'), 'Hard-boiled egg');
  A.match(top('tinola breast'), /breast, tinola/); A.match(top('bangsu'), /Bangus/); A.match(top('itlog'), /egg/i);
  A.equal(C.search(F, 'zzzz', {}, 0).length, 0);
  A.equal(C.search(F, 'rice', { 'java-rice': { n: 9, last: Date.now() } }, Date.now())[0].name, 'Java rice');
});
t('tape text and backup round trip', () => {
  const e = { id: 'a', meal: 'm', ts: 5, fid: 'brown-rice', day: '2026-12-27', qty: 138.3, k: 1.11, p: .026, unit: 'g', name: 'Brown rice' };
  A.equal(C.tape([e]), '+153.5 - 138.3g Brown rice');
  const s = st({ entries: [e] }); A.deepEqual(C.load(JSON.stringify(s)), s);
  A.throws(() => C.load('{"v":9}')); A.throws(() => C.load('hello'));
});
t('food list is sound', () => {
  A.equal(new Set(F.map(f => f.id)).size, F.length);
  for (const f of F) A.ok(f.k >= 0 && f.p >= 0 && (f.unit !== 'g' || (f.k <= 9 && f.p * 4 <= f.k * 1.15 + 0.05)), f.name);
  for (const f of F) A.match(f.src, /^[USLGEPW]$/, f.name);
});

const E = (id, day, o = {}) => Object.assign({ id, day, meal: 'm' + day, ts: 1, fid: 'brown-rice', name: 'Brown rice', unit: 'g', k: 1.12, p: .023, qty: 100, expr: '' }, o);
const own = (id, name, k, p = .1, unit = 'g') => ({ id, name, unit, k, p, words: '', cat: 'Mine', est: false });
t('merge adds only what is new and is safe to repeat', () => {
  const a = st({ entries: [E('1', '2026-12-26')], custom: [own('my-a', 'Lola adobo', 2)] });
  const b = C.load(st({ entries: [E('1', '2026-12-26', { qty: 999 }), E('2', '2026-12-26'), E('3', '2026-12-20', { ts: 0, fid: 'my-b' })], custom: [own('my-b', 'Lola Adobo', 2), own('my-c', 'New dish', 3)], saved: [{ id: 's1', name: 'Lunch', items: [E('x', '2026-12-20', { fid: 'my-b' })] }] }));
  const before = JSON.stringify(a), one = C.merge(a, b, F, true);
  A.equal(JSON.stringify(a), before);
  A.deepEqual([one.r.foods, one.r.foodsSame, one.r.meals, one.r.entries, one.r.entriesSame, one.r.days, one.r.differ.length], [1, 1, 1, 2, 1, 1, 0]);
  A.equal(one.state.entries.find(e => e.id === '1').qty, 100);
  A.equal(one.state.entries.find(e => e.id === '3').fid, 'my-a'); A.equal(one.state.saved[0].items[0].fid, 'my-a');
  const two = C.merge(one.state, b, F, true);
  A.deepEqual(two.state, one.state); A.deepEqual([two.r.foods, two.r.meals, two.r.entries], [0, 0, 0]);
});
t('merge keeps my values, targets and clears, and lists differences', () => {
  const a = st({ custom: [own('my-a', 'Lola adobo', 2)], clears: { k: [{ day: '2026-12-01', on: '2026-12-01', was: 5 }], p: [] } }); C.setTarget(a, '2026-12-01', 2000, null);
  const b = st({ custom: [own('z', 'lola adobo', 2.5), own('y', 'Tilapia, air fried', 9)], edits: { 'brown-rice': { name: 'Brown rice', unit: 'g', k: 1.3, p: .02, est: false } }, entries: [E('9', '2026-12-10', { qty: 2000 })] }); C.setTarget(b, '2026-01-01', 1500, 90);
  const foods = C.merge(a, b, F, false); A.equal(foods.state.entries.length, 0);
  const m = C.merge(a, b, F, true);
  A.deepEqual(m.state.targets, a.targets); A.deepEqual(m.state.clears, a.clears); A.deepEqual(m.state.settings, a.settings); A.deepEqual(m.state.edits, {});
  A.deepEqual(m.r.differ.map(d => d.name), ['Lola adobo', 'Tilapia, air fried', 'Brown rice']);
  A.equal(m.state.custom.length, 1); A.equal(C.balance(m.state, '2026-12-28', 'k'), 240);
});
t('same meal name with other items is added under a new name', () => {
  const a = st({ saved: [{ id: 'a', name: 'Lunch', items: [E('1', '2026-12-20')] }] }), b = st({ saved: [{ id: 'b', name: 'Lunch', items: [E('1', '2026-12-20', { qty: 5 })] }] });
  A.deepEqual(C.merge(a, b, F, false).state.saved.map(m => m.name), ['Lunch', 'Lunch (2)']);
});
t('foods-only file holds nothing personal', () => {
  const s = st({ entries: [E('1', '2026-12-20')], custom: [own('my-a', 'Dish', 2)], body: { sex: 'm', age: 40, cm: 170, kg: 70, act: 1.2 } }); C.setTarget(s, '2026-12-01', 2000, 125);
  const f = C.foodsFile(s); A.deepEqual(Object.keys(f).sort(), ['custom', 'edits', 'saved', 'sizes', 'v']);
  const l = C.load(JSON.stringify(f)); A.equal(l.foodsOnly, true); A.equal(l.entries.length, 0); A.equal(l.custom.length, 1);
});
t('hostile file is cleaned', () => {
  const x = '"><img src=x onerror=alert(1)>', l = C.load(JSON.stringify(st({ entries: [E(x, '2026-12-20', { meal: x, unit: x, fid: x, expr: x, bone: x }), E('n', '2026-12-20', { k: 'x' })], custom: [own(x, 'A', 1, .1, x)], saved: [{ id: x, name: 'M', items: [E('q', '2026-12-20', { unit: x })] }], targets: [{ from: '2026-01-01', k: x, p: 5 }], settings: { theme: x, limitK: x, reset: x } })));
  A.equal(l.entries.length, 1); A.equal(l.entries[0].expr, ''); A.equal(l.targets[0].k, null); A.equal(l.settings.limitK, 0); A.equal(l.settings.theme, 'auto');
  A.doesNotMatch(JSON.stringify([l.entries, l.custom, l.saved]), /[<>]/);
});

const fnri = C.db(require('../www/db-fnri.js'), 'ph-', 'P'), usda = C.db(require('../www/db-usda.js'), 'us-', 'U');
t('FNRI and USDA tables are sound', () => {
  A.ok(fnri.length > 1500 && usda.length > 6000);
  A.equal(new Set(fnri.concat(usda).map(f => f.id)).size, fnri.length + usda.length);
  for (const f of fnri.concat(usda)) A.ok(f.name && f.k >= 0 && f.k <= 9.1 && f.p >= 0 && f.p <= 1, f.id + f.name);
  const k = id => Math.round(fnri.find(f => f.id === id).k * 100);
  A.deepEqual(['ph-E102', 'ph-G076', 'ph-G183', 'ph-R022', 'ph-J019'].map(k), [259, 188, 212, 243, 508]); // published by FNRI
});
t('every chicken cut comes with and without skin', () => {
  for (const c of ['breast', 'wing', 'thigh', 'drumstick', 'leg quarter']) for (const d of ['tinola', 'adobo', 'curry', 'afritada', 'pininyahan', 'turbo broiled', 'lechon manok', 'grilled']) {
    const a = F.find(f => f.name === `Chicken ${c}, ${d}, with skin`), b = F.find(f => f.name === `Chicken ${c}, ${d}, no skin`);
    A.ok(a && b, c + d); A.ok(b.k < a.k, c + d);
  }
  A.equal(F.find(f => f.id === 'chicken-breast-tinola').name, 'Chicken breast, tinola, with skin');
  A.match(C.search(F, 'chicken breast tinola skinless', {}, 0)[0].name, /tinola, no skin/);
});
t('search finds brands and local names', () => {
  const top = (q, l = F) => (C.search(l, q, {}, 0)[0] || {}).name;
  A.match(top('chickenjoy'), /Chickenjoy/); A.match(top('v cut'), /V-Cut/); A.match(top('vcut'), /V-Cut/); A.match(top('chippy'), /Chippy/); A.match(top('piknik'), /Piknik/);
  A.match(top('mcdo fries'), /McDonald's Fries/); A.match(top('bulalo'), /Bulalo/); A.match(top('chao fan'), /Chao Fan/); A.match(top('turon', fnri), /Turon/);
});
t('Open Food Facts answers', () => {
  const p = { code: '4800016644801', product_name: 'Piattos <b>', brands: "Jack 'n Jill, URC", nutriments: { 'energy-kcal_100g': 500, proteins_100g: 6.67 } };
  const a = C.off({ products: [p, p, { code: '1', product_name: 'No data' }, { code: '2', product_name: 'kJ', nutriments: { energy_100g: 418.4 } }] });
  A.equal(a.length, 2); A.equal(a[0].id, 'off-4800016644801'); A.equal(a[0].k, 5); A.equal(a[0].name, "Jack 'n Jill Piattos <b>"); A.equal(a[1].k, 1); A.equal(a[1].est, true);
  A.equal(C.off({ hits: [Object.assign({}, p, { brands: ["Jack 'n Jill"] })] }).length, 1); A.equal(C.off({ status: 0 }).length, 0); A.equal(C.off(null).length, 0);
  const s = C.load(JSON.stringify(st({ custom: [Object.assign(a[0], { ok: 5, op: .0667 })] }))); A.equal(s.custom[0].src, 'O'); A.equal(s.custom[0].ok, 5);
});

const Z = require('../www/measures.js'), sz = (id, l) => { const f = F.find(x => x.id === id); A.ok(f, id); const z = Z(f).find(x => x.l === l); A.ok(z, id + ' ' + l); return z.g; };
t('sizes: Philippine measures and coverage', () => {
  A.equal(sz('brown-rice', 'cup'), 160); A.equal(sz('white-rice', '½ cup'), 80); A.equal(sz('banana-latundan', 'pc'), 40); A.equal(sz('pandesal', 'pc, small'), 17); A.equal(sz('galunggong-air-fried', 'pc'), 35);
  A.equal(sz('hard-boiled-egg', 'pc, medium'), 51); A.equal(sz('pork-meat-cooked', 'matchbox slice'), 30);
  const w = F.filter(f => f.unit === 'g'), none = w.filter(f => !Z(f).length); A.deepEqual(none.map(f => f.name), []);
  for (const f of w) for (const z of Z(f)) A.ok(z.l && z.g > 0 && z.g <= 400 && 'FUGNLT'.includes(z.s), f.name + z.l);
  for (const f of F.filter(x => x.unit !== 'g' && x.unit !== 'ml')) A.equal(Z(f).length, 0);
  const u = usda.filter(f => f.m); A.ok(u.length > 5000); for (const f of u) for (const z of Z(f)) A.ok(z.l && z.g > 0, f.name);
  A.equal(Z(fnri.find(f => f.id === 'ph-H004'))[0].l, 'pc, medium'); A.deepEqual(Z({ id: 'my-1', name: 'Egg salad', unit: 'g' }), []);
});
t('sizes in text, backups and merges', () => {
  const e = E('1', '2026-12-20', { qty: 102, m: { l: 'pc, medium', g: 51, s: 'N', n: 2 } });
  A.equal(C.amount(e), '2 pc, medium ≈ 102g'); A.equal(C.amount(Object.assign({}, e, { uneaten: 20 })), '2 pc, medium ≈ 102g - 20g uneaten = 82g');
  A.equal(C.amount(E('2', '2026-12-20', { qty: 80, m: { l: '½ cup', g: 80, n: 1 } })), '½ cup ≈ 80g'); A.equal(C.amount(E('2', '2026-12-20', { qty: 240, m: { l: '½ cup', g: 80, n: 3 } })), '3 × ½ cup ≈ 240g');
  const s = st({ entries: [e], sizes: { 'brown-rice': [{ l: 'cup', g: 180 }] } }); A.deepEqual(C.load(JSON.stringify(s)), s);
  const m = C.merge(s, C.load(JSON.stringify({ v: 'foods-1', sizes: { 'brown-rice': [{ l: 'Cup', g: 200 }, { l: 'sandok', g: 90 }, { l: '½ cup', g: 95 }, { l: 'bad', g: -1 }] } })), F, false).state;
  A.deepEqual(m.sizes['brown-rice'], [{ l: 'cup', g: 180 }, { l: 'sandok', g: 90 }, { l: '½ cup', g: 95 }]);
  A.deepEqual(C.load('{"v":1,"entries":[]}').sizes, {});
});

t('weight, BP and backups', () => {
  A.equal(C.conv(70, 'kg', 'lb'), 154.3); A.equal(C.conv(154.3, 'lb', 'kg'), 70); A.equal(C.weight({ w: 72.45, u: 'kg' }, 'kg'), 72.45);
  const R = [{ id: 'a', ts: 5, w: 70, u: 'kg', sys: 120, dia: 80, pulse: 66 }, { id: 'b', ts: 9, w: 154, u: 'lb' }];
  const s = st({ readings: R }); A.deepEqual(C.load(JSON.stringify(s)).readings, R);
  const bad = [{ id: '1', ts: 1, w: 'x', u: 'kg' }, { id: '2', ts: 2, w: 70, u: 'st' }, { id: '3', ts: 3, sys: 80, dia: 120 }, null, { w: 70, u: 'kg' }, { id: '<b>', ts: 4, pulse: 70 }];
  A.deepEqual(C.load(JSON.stringify(st({ readings: bad }))).readings, [{ id: 'b', ts: 4, pulse: 70 }]);
  A.deepEqual(C.load('{"v":1,"entries":[]}').readings, []);
  A.ok(!('readings' in C.foodsFile(s)));
  const inc = st({ readings: [R[0], { id: 'c', ts: 7, w: 71, u: 'kg' }] }), m = C.merge(s, inc, F, true);
  A.deepEqual(m.state.readings.map(r => r.id), ['a', 'c', 'b']); A.equal(m.r.readings, 1); A.equal(m.r.readingsSame, 1);
  A.equal(C.merge(s, inc, F, false).state.readings.length, 2);
});
t('meal times', () => {
  const at = (d, h) => new Date(`${d}T${h}:00`).getTime();
  A.equal(C.timeOn('2026-12-28', '12:30', '00:00'), at('2026-12-28', '12:30')); A.equal(C.timeOn('2026-12-28', '01:00', '03:00'), at('2026-12-29', '01:00')); A.equal(C.timeOn('2026-12-28', '22:00', '21:00'), at('2026-12-27', '22:00'));
  const l = [{ id: 1, meal: 'd', ts: 100 }, { id: 2, meal: 'd', ts: 110 }, { id: 3, meal: 'l', ts: 120, at: 50 }, { id: 4, meal: 'l', ts: 121, at: 40 }];
  A.deepEqual(C.order(l).map(e => e.id), [4, 3, 1, 2]);
  A.equal(C.load(JSON.stringify(st({ entries: [E('1', '2026-12-20', { at: 77 })] }))).entries[0].at, 77);
});

t('carryover adds to the day or moves the target', () => {
  const s = st({ entries: [eat('2026-12-27', 2300, 80), eat('2026-12-28', 500, 30)] }); C.setTarget(s, '2026-12-27', 2000, 100);
  let k = C.show(s, '2026-12-28', 'k', 500), p = C.show(s, '2026-12-28', 'p', 30); A.deepEqual([k.count, k.goal, p.count, p.goal], [800, 2000, 10, 100]);
  s.settings.carryAs = 'target'; k = C.show(s, '2026-12-28', 'k', 500); p = C.show(s, '2026-12-28', 'p', 30); A.deepEqual([k.count, k.goal, p.count, p.goal], [500, 1700, 30, 120]);
  A.equal(C.load(JSON.stringify(s)).settings.carryAs, 'target');
  const old = JSON.parse(JSON.stringify(s)); delete old.settings.carryAs; A.equal(C.load(old).settings.carryAs, 'add');
  A.equal(C.balance(s, '2026-12-29', 'k'), -1200); // carryover is never counted twice
  s.settings.carryAs = 'add'; A.equal(C.balance(s, '2026-12-29', 'k'), -1200);
  A.deepEqual([C.show(st(), '2026-12-28', 'k', 500).count, C.show(st(), '2026-12-28', 'k', 500).base], [500, null]);
});

t('late entries for yesterday carry over in full', () => {
  const s = st({ entries: [eat('2026-12-31', 2700)] }); C.setTarget(s, '2026-12-31', 2400, 150);
  A.equal(C.show(s, '2027-01-01', 'k', 0).count, 300);
  s.entries.push(eat('2026-12-31', 707)); const p = C.show(s, '2027-01-01', 'k', 0); A.equal(p.count, 1007); A.equal(p.limited, false);
  const old = JSON.parse(JSON.stringify(s)); old.settings.limitK = 300; delete old.settings.limV;
  const l = C.load(old); A.equal(l.settings.limitK, 0); l.settings.limitK = 300; A.equal(C.load(JSON.stringify(l)).settings.limitK, 300);
});
