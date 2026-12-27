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
  const s = st({ entries: [eat('2026-12-26', 2900)] }); C.setTarget(s, '2026-12-26', 2000, null);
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
  const e = { id: 'a', fid: 'brown-rice', day: '2026-12-27', qty: 138.3, k: 1.11, p: .026, unit: 'g', name: 'Brown rice' };
  A.equal(C.tape([e]), '+153.5 - 138.3g Brown rice');
  const s = st({ entries: [e] }); A.deepEqual(C.load(JSON.stringify(s)), s);
  A.throws(() => C.load('{"v":9}')); A.throws(() => C.load('hello'));
});
t('food list is sound', () => {
  A.equal(new Set(F.map(f => f.id)).size, F.length);
  for (const f of F) A.ok(f.k >= 0 && f.p >= 0 && (f.unit !== 'g' || (f.k <= 9 && f.p * 4 <= f.k * 1.15)), f.name);
  for (const f of F) A.match(f.src, /^[USLGE]$/, f.name);
});
