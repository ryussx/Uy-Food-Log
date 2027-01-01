'use strict';
const KEY = 'uyfoodlog', P = (window.Capacitor && window.Capacitor.Plugins) || {};
const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const N = C.num;
let S = C.fresh(), tab = 'day', view = null, cur = null, foodQ = '', foodCat = '', lastPick = '';

/* ---------- saving ---------- */
function save() {
  S.savedAt = Date.now();
  const j = JSON.stringify(S);
  try { localStorage.setItem(KEY, j); } catch (e) { if (!P.Preferences) toast('Could not save. Export a backup now.'); }
  if (P.Preferences) P.Preferences.set({ key: KEY, value: j }).catch(() => toast('Could not save. Export a backup now.'));
}
async function boot() {
  const found = [];
  try { found.push(localStorage.getItem(KEY)); } catch (e) {}
  if (P.Preferences) try { found.push((await P.Preferences.get({ key: KEY })).value); } catch (e) {}
  const good = found.filter(Boolean).map(j => { try { return C.load(j); } catch (e) { try { localStorage.setItem(KEY + '-damaged', j); } catch (_) {} return null; } }).filter(Boolean);
  good.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  if (good[0]) S = good[0];
  theme(); tick(); render();
  setInterval(tick, 20000);
  setTimeout(() => { C.search(db().P, 'warm up', {}, 0, true); C.search(db().U, 'warm up', {}, 0, true); }, 1200);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
}
function tick() {
  const d = C.currentDay(S, new Date());
  if (d === cur) return;
  const follow = view === cur || !view;
  cur = d; if (follow) view = cur;
  if (S.manualDay && S.manualDay <= C.autoDay(new Date(), S.settings.reset)) { S.manualDay = null; save(); }
  render();
}
function theme() { const t = S.settings.theme; const c = t === 'auto' ? (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light') : t; document.documentElement.className = c; if (P.SystemBars) P.SystemBars.setStyle({ style: c === 'dark' ? 'DARK' : 'LIGHT' }).catch(() => {}); }
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', theme);

/* ---------- foods ---------- */
let DB = null;
function db() { // both food tables, read on first use
  if (!DB) { DB = { P: C.db(DB_FNRI, 'ph-', 'P'), U: C.db(DB_USDA, 'us-', 'U'), by: new Map() }; for (const f of DB.P.concat(DB.U)) DB.by.set(f.id, f); }
  return DB;
}
const isDb = id => /^(ph|us)-/.test(id);
// The main list, plus any FNRI or USDA food that has been logged, starred or changed.
function foods(all) {
  const ids = new Set(S.favs.concat(Object.keys(S.edits)).filter(isDb));
  for (const e of S.entries) if (isDb(e.fid)) ids.add(e.fid);
  const extra = ids.size ? [...ids].map(i => db().by.get(i)).filter(Boolean) : [], own = new Set(S.custom.map(c => c.id));
  const list = FOODS.concat(extra, S.custom).map(f => Object.assign({}, f, S.edits[f.id], { fav: S.favs.includes(f.id), own: own.has(f.id) }));
  return all ? list : list.filter(f => !S.hidden.includes(f.id));
}
const food = id => foods(true).find(f => f.id === id) || (isDb(id) ? db().by.get(id) : undefined);
function usage() {
  const u = {};
  for (const e of S.entries) { const x = u[e.fid] = u[e.fid] || { n: 0, last: 0, qty: 0 }; x.n++; if (e.ts >= x.last) { x.last = e.ts; x.qty = e.qty; x.m = e.m; } }
  return u;
}
const per = f => f.unit === 'g' ? 'g' : f.unit;
const SRC = { U: 'USDA', S: 'USDA, similar food', P: 'FNRI', O: 'Open Food Facts', L: 'Label', W: 'Web listing', G: 'Your log', E: 'Estimate', M: 'Added by you' };
// The values a food came with, before any change made in the app. Null for foods the user made.
function baseOf(id) {
  const c = S.custom.find(x => x.id === id);
  if (c) return c.src === 'O' ? { src: 'O', k: c.ok ?? c.k, p: c.op ?? c.p, unit: c.unit, est: c.est } : null;
  return FOODS.find(x => x.id === id) || (isDb(id) ? db().by.get(id) : null) || null;
}
const differs = (a, b) => Math.abs(a.k - b.k) > 1e-3 || Math.abs(a.p - b.p) > 1e-3 || a.unit !== b.unit;
const codeOf = f => { const b = baseOf(f.id); return !b ? 'M' : differs(f, b) ? 'C' : b.src; };
function label(code, x, b) {
  if (code !== 'C') return SRC[code] || '';
  return b ? `Customized (${SRC[b.src]}: ${Math.abs(x.k - b.k) > 1e-3 ? N(b.k, 3) : N(b.p, 3) + 'g protein'})` : 'Customized';
}
const pill = t => t ? `<span class="tag">${esc(t)}</span>` : '';
const tag = f => pill(label(codeOf(f), f, baseOf(f.id)));
function entryTag(e) { // logged items remember their source; older ones are matched by value
  if (e.fid === 'quick') return '';
  const b = baseOf(e.fid);
  if (e.src) return pill(label(e.src, e, b));
  const f = food(e.fid);
  return f && !differs(e, f) ? tag(f) : b && !differs(e, b) ? pill(SRC[b.src]) : pill('Earlier value');
}
const source = f => {
  const b = baseOf(f.id), mine = SRC.M.toLowerCase();
  if (!b) return `Calories and protein: ${mine}.`;
  const part = (n, u) => Math.abs(f[n] - b[n]) > 1e-3 ? `customized, was ${N(b[n], 3)}${u} (${SRC[b.src]})` : n === 'p' && f.est ? 'estimate' : SRC[b.src];
  return `Calories: ${part('k', '')}. Protein: ${part('p', 'g')}.`;
};
const rate = f => `${N(f.k, 3)} cal, ${f.est ? '~' : ''}${N(f.p, 3)}g protein per ${per(f)}`;

/* ---------- helpers ---------- */
const dayName = k => k === cur ? 'Today' : k === C.addDays(cur, -1) ? 'Yesterday' : C.toDate(k).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: k.slice(0, 4) === cur.slice(0, 4) ? undefined : 'numeric' });
const longDay = k => C.toDate(k).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const dayList = d => C.order(S.entries.filter(e => e.day === d));
const clock = t => new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/\s/g, ' ');
const shortDay = t => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const hhmm = t => { const d = new Date(t); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const onDay = e => { const d = new Date(C.at(e)); return C.at(e) > 0 && (C.key(d) === e.day || C.autoDay(d, S.settings.reset) === e.day); };
// Food typed in on another date shows that date, since the time eaten is not known.
const timeOf = e => !C.at(e) ? '' : (onDay(e) ? '' : shortDay(C.at(e)) + ', ') + clock(C.at(e));
// The moment for a time typed on a food day; null if it has not happened yet.
function moment(day, v) {
  let t = C.timeOn(day, v, S.settings.reset); const lim = Date.now() + 6e4;
  if (t > lim && S.manualDay === day) t -= 864e5; // day started early by hand
  return t > lim ? null : t;
}
// Reads a time box into the item. False means the time is not usable.
function setTime(e, el) {
  if (!el || !el.value || el.value === el.defaultValue) return true;
  const t = moment(e.day, el.value); if (t === null) { toast('That time has not happened yet.'); return false; }
  e.at = t; return true;
}
let tt;
function toast(msg, act, fn) {
  const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>` + (act ? `<button>${esc(act)}</button>` : '');
  if (act) $('button', t).onclick = () => { t.className = ''; fn(); };
  t.className = 'on'; clearTimeout(tt); tt = setTimeout(() => t.className = '', act ? 7000 : 3200);
}
const layers = [];
function open(html, full) {
  const d = document.createElement('div'); d.className = 'layer';
  d.innerHTML = `<div class="${full ? 'full' : 'sheet'}" role="dialog" aria-modal="true">${html}</div>`;
  if (!full) d.addEventListener('click', e => { if (e.target === d) close(); });
  $('#layers').append(d); layers.push(d); return d;
}
function close(n = 1) { while (n-- && layers.length) layers.pop().remove(); }
function closeAll() { close(layers.length); }
function ask(title, body, yes, fn, bad) {
  const d = open(`<h1>${esc(title)}</h1><p>${esc(body)}</p><div class="row"><button class="btn grow" data-a="close">Cancel</button><button class="btn grow ${bad ? 'bad' : 'go'}" id="yes">${esc(yes)}</button></div>`);
  $('#yes', d).onclick = () => { close(); fn(); };
}
const val = (id, el = document) => $('#' + id, el).value.trim();
const numv = id => { const t = val(id); if (!t) return null; const n = C.calc(t); return isFinite(n) ? n : NaN; };

/* ---------- log ---------- */
function gauge(which, eaten) {
  const p = C.show(S, view, which, eaten), cal = which === 'k', dg = cal ? 0 : 1;
  const head = cal ? `<div class="n total">${N(p.count, 0)}<span class="small dim"> cal</span></div>` : `<div class="row sp"><b>Protein</b><span class="n" style="font-size:21px;font-weight:600">${N(p.count)}g</span></div>`;
  if (!p.base) return head;
  const left = p.goal - p.count, pct = p.goal > 0 ? Math.max(0, Math.min(100, p.count / p.goal * 100)) : 100;
  const word = cal ? (left >= 0 ? 'left' : 'over') : (left > 0 ? 'to go' : 'above target');
  let m = '';
  if (p.balance) {
    const over = p.balance > 0, a = Math.abs(p.applied);
    m = p.add ? `<div class="n small dim">${N(eaten, dg)}${cal ? '' : 'g'} eaten ${over ? '+' : '-'} ${N(a, dg)}${cal ? '' : 'g'} carried over</div>` : `<div class="n small dim">${N(p.base, dg)} target ${over ? '-' : '+'} ${N(a, dg)} carried over = ${N(p.today, dg)}</div>`;
    if (p.limited) m += `<div class="n small dim">Balance: ${N(Math.abs(p.balance), dg)} ${over ? 'over' : 'under'}, ${N(a, dg)} ${p.add ? 'counted' : 'applied'} today ${p.why === 'limit' ? '(your daily limit in Settings)' : `(keeps ${N(Math.min(C.FLOOR, p.base), 0)} cal for the day)`}</div>`;
  }
  return head + `<div class="bar ${cal && left < 0 ? 'over' : ''}"><i style="width:${pct}%"></i></div>
  <div class="row sp n"><span class="${cal && left < 0 ? 'red' : ''}"><b>${N(Math.abs(left), cal ? 0 : 1)}</b>${cal ? ' cal' : 'g'} ${word}</span><span class="dim">of ${N(p.goal, cal ? 0 : 1)}</span></div>${m}`;
}
function renderDay() {
  const list = dayList(view), t = C.sum(list), isCur = view === cur;
  let h = `<div class="daybar"><button class="sq" data-a="go" data-v="-1" aria-label="Previous day">‹</button><button class="grow" data-a="pickday"><h1>${dayName(view)}</h1><span class="small dim">${longDay(view)}</span></button><button class="sq" data-a="go" data-v="1" aria-label="Next day" ${isCur ? 'disabled style="opacity:.25"' : ''}>›</button></div>
  <div class="card">${gauge('k', t.k)}<div class="pro">${gauge('p', t.p)}</div></div>`;
  const ids = [...new Set(list.map(e => e.meal))]; let run = 0;
  // Numbered and added up in the order eaten, shown newest first.
  h += ids.map((id, i) => {
    const es = list.filter(e => e.meal === id), m = C.sum(es), openM = S.openMeal === id && isCur;
    run += m.k;
    return `<section class="tape"><header><span>Meal ${i + 1}${C.at(es[0]) ? ` <button class="time" data-a="mealtime" data-v="${id}" aria-label="Change time of meal ${i + 1}">${timeOf(es[0])}</button>` : ''}</span><span class="n small dim">${N(m.p)}g protein</span></header>` +
      es.map(e => `<div class="lrow"><button class="line" data-a="edit" data-v="${e.id}"><span class="grow">${esc(e.name)}<br><span class="n small dim">${esc(e.fid === 'quick' ? 'manual' : C.amount(e))} · ${N(C.prot(e))}g protein${C.at(e) ? ' · ' + timeOf(e) : ''}</span> ${entryTag(e)}</span><span class="n k">${N(C.kcal(e))}</span></button><button class="x" data-a="delentry" data-v="${e.id}" aria-label="Delete ${esc(e.name)}">✕</button></div>`).join('') +
      `<div class="sum n"><span>Meal total</span><span>${N(m.k)} cal</span></div>${i ? `<div class="row sp n small dim"><span>Eaten up to this meal</span><span>${N(run)} cal</span></div>` : ''}
      <div class="acts"><button class="btn ${openM ? 'go' : ''}" data-a="finish" data-v="${id}">${openM ? 'Finish meal' : 'Leftovers'}</button><button class="btn" data-a="savemeal" data-v="${id}">Save as meal</button><button class="btn bad" data-a="delmeal" data-v="${id}">Delete meal</button></div></section>`;
  }).reverse().join('');
  if (!list.length) h += `<p class="dim" style="text-align:center;padding:26px 20px">Nothing logged ${isCur ? 'yet. Tap Add food, pick what you ate, and enter the grams.' : 'on this day. It is skipped in your running balance.'}</p>`;
  h += `<div class="acts">`;
  if (list.length) h += `<button class="btn" data-a="copy">Copy as tape</button><button class="btn bad" data-a="delday">Clear this day</button>`;
  if (isCur && S.manualDay) h += `<button class="btn" data-a="undoday">Undo day start</button>`;
  else if (isCur) h += `<button class="btn" data-a="nextday">Start next day</button>`;
  return h + `</div>`;
}
function renderHistory() {
  const m = C.byDay(S), days = Object.keys(m).sort().reverse();
  if (!days.length) return `<h1>History</h1><p class="dim">Days you log will show here with weekly averages.</p>`;
  const last = []; for (let i = 13; i >= 0; i--) last.push(C.addDays(cur, -i));
  const tot = last.map(d => m[d] ? C.sum(m[d]).k : 0), mx = Math.max(...tot, 1);
  let h = `<h1>History</h1><div class="card" style="margin-top:12px"><b>Calories, last 14 days</b><div class="bars">${last.map((d, i) => `<button data-a="see" data-v="${d}" aria-label="${dayName(d)} ${N(tot[i], 0)} calories"><i class="${tot[i] ? '' : 'none'}" style="height:${tot[i] / mx * 100}%"></i></button>`).join('')}</div><div class="row sp small dim n"><span>${C.toDate(last[0]).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span><span>highest ${N(mx, 0)}</span><span>Today</span></div></div>`;
  const wk = d => C.addDays(d, -((C.toDate(d).getDay() + 6) % 7)), weeks = {};
  for (const d of days) (weeks[wk(d)] = weeks[wk(d)] || []).push(d);
  for (const w of Object.keys(weeks).sort().reverse()) {
    const full = weeks[w].filter(d => d < cur), a = C.sum(full.flatMap(d => m[d]));
    h += `<h2>${w === wk(cur) ? 'This week' : 'Week of ' + C.toDate(w).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}${full.length ? `<br><span class="n" style="font-weight:400">average ${N(a.k / full.length, 0)} cal, ${N(a.p / full.length, 0)}g protein over ${full.length} day${full.length > 1 ? 's' : ''}</span>` : ''}</h2><div class="group">` +
      weeks[w].map(d => { const t = C.sum(m[d]); return `<button class="item" data-a="see" data-v="${d}"><span class="grow">${dayName(d)}</span><span class="n r"><b>${N(t.k, 0)}</b> cal<br><span class="small dim">${N(t.p, 0)}g protein</span></span></button>`; }).join('') + `</div>`;
  }
  return h;
}
function foodRow(f, act, extra = '') { return `<button class="item" data-a="${act}" data-v="${esc(f.id)}"><span class="grow">${f.fav ? '★ ' : ''}${esc(f.name)}<br><span class="n small dim">${rate(f)}</span><br>${tag(f)}</span>${extra}</button>`; }
const cats = () => ['', 'Mine', 'Starred', ...new Set(FOODS.map(f => f.cat)), 'Hidden'];
let shown = 60, dbShown = 12;
const head = t => `<h2 style="margin-top:16px">${t}</h2>`;
// Own list first, then the Philippine table, then USDA.
function results(q, own, act) {
  const u = usage(), now = Date.now(), a = C.search(own, q, u, now);
  const rows = (l, n) => `<div class="group">${l.slice(0, n).map(f => foodRow(f, act)).join('')}</div>`;
  const more = (l, n) => l.length > n ? `<button class="btn" data-a="more" style="width:100%;margin-bottom:12px">Show more (${N(l.length - n, 0)})</button>` : '';
  let h = a.length ? rows(a, shown) + more(a, shown) : '';
  if (C.plain(q).length > 1 && !(act === 'editfood' && foodCat)) {
    const have = new Set(own.map(f => f.id).concat(S.hidden));
    for (const [k, t] of [['P', 'Philippine food table (FNRI)'], ['U', 'USDA']]) {
      const l = C.search(db()[k].filter(f => !have.has(f.id)), q, {}, now, a.length > 0);
      if (l.length) h += head(t) + rows(l, dbShown) + more(l, dbShown);
    }
  }
  return h;
}
function foodList() {
  let fs = foods(foodCat === 'Hidden');
  if (foodCat === 'Mine') fs = fs.filter(f => f.own); else if (foodCat === 'Starred') fs = fs.filter(f => f.fav); else if (foodCat === 'Hidden') fs = fs.filter(f => S.hidden.includes(f.id)); else if (foodCat) fs = fs.filter(f => f.cat === foodCat);
  return results(foodQ, fs, 'editfood') || `<p class="dim">No foods here.</p>`;
}
function renderFoods() {
  return `<div class="row sp"><h1>Foods</h1><button class="btn go" data-a="newfood">+ New food</button></div>
  <input id="fq" type="search" placeholder="Search foods" value="${esc(foodQ)}" autocomplete="off" style="margin-top:10px">
  <div class="chips" style="margin:0 -14px">${cats().map(c => `<button class="chip ${c === foodCat ? 'on' : ''}" data-a="cat" data-v="${esc(c)}">${esc(c || 'All')}</button>`).join('')}</div>
  <p class="small dim" style="margin:0 4px 10px">The tag shows where the calories come from. ~ means the protein is an estimate. Tap a food to correct it.</p><div id="flist">${foodList()}</div>`;
}
function renderSettings() {
  const s = S.settings, t = C.targetFor(S, cur), bk = C.balance(S, cur, 'k'), bp = C.balance(S, cur, 'p');
  const bal = (b, u) => b ? `${N(Math.abs(b))}${u} ${b > 0 ? 'over' : 'under'}` : 'Zero';
  const lastC = w => { const c = S.clears[w][S.clears[w].length - 1]; return c ? `<br><span class="small dim">Last cleared ${longDay(c.on || c.day)}</span>` : ''; };
  return `<h1>Settings</h1>
  <h2>Daily target</h2><div class="card"><div class="set"><span>${t.k || t.p ? `<b class="n">${t.k ? N(t.k) + ' cal' : ''}${t.k && t.p ? ', ' : ''}${t.p ? N(t.p) + 'g protein' : ''}</b>` : 'No target, just tracking'}</span><button class="btn" data-a="target">${t.k || t.p ? 'Change' : 'Set target'}</button></div>
  <div class="set"><span>Estimate my BMR and calorie needs</span><button class="btn" data-a="body">Calculate</button></div></div>
  <h2>Carry over to the next day</h2><div class="card">
  <label class="set"><span>What it does</span><select data-s="carryAs"><option value="add">Adds to the day</option><option value="target" ${s.carryAs === 'target' ? 'selected' : ''}>Changes the target</option></select></label>
  <label class="set"><span>Calories</span><input type="checkbox" data-s="carryK" ${s.carryK ? 'checked' : ''}></label>
  <label class="set"><span>Most calories to shift in one day<br><span class="small dim">Blank for no limit</span></span><input inputmode="numeric" data-s="limitK" value="${s.limitK || ''}"></label>
  <label class="set"><span>Protein</span><input type="checkbox" data-s="carryP" ${s.carryP ? 'checked' : ''}></label>
  <label class="set"><span>Most protein (g) to shift in one day<br><span class="small dim">Blank for no limit</span></span><input inputmode="numeric" data-s="limitP" value="${s.limitP || ''}"></label>
  <div class="set"><span>Calorie balance<br><b class="n">${bal(bk, ' cal')}</b>${lastC('k')}</span><button class="btn" data-a="clear" data-v="k" ${bk ? '' : 'disabled style="opacity:.4"'}>Clear balance</button></div>
  <div class="set"><span>Protein balance<br><b class="n">${bal(bp, 'g')}</b>${lastC('p')}</span><button class="btn" data-a="clear" data-v="p" ${bp ? '' : 'disabled style="opacity:.4"'}>Clear balance</button></div>
  <p class="small dim" style="margin:6px 0 0">The balance never clears by itself. It counts finished days with food logged, and needs a target. ${s.carryAs === 'target' ? `Today's calorie target won't be pushed below ${N(C.FLOOR)}; any extra stays in the balance.` : `Your target stays the same. Extra calories are added only until ${N(C.FLOOR)} are left for the day; the rest stays in the balance.`}</p></div>
  <h2>Day reset</h2><div class="card"><label class="set"><span>New day starts at<br><span class="small dim">3:00 AM keeps late-night food on the same day</span></span><input type="time" data-s="reset" value="${s.reset}"></label></div>
  <h2>Look</h2><div class="card"><label class="set"><span>Theme</span><select data-s="theme">${[['auto', 'Phone setting'], ['light', 'Light'], ['dark', 'Dark']].map(o => `<option value="${o[0]}" ${o[0] === s.theme ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></label></div>
  <h2>Food data</h2><div class="card small"><p style="margin-top:0"><b>FNRI:</b> Philippine Food Composition Tables, DOST-FNRI, copied from github.com/nedpals/fct-fnri-api. Calories are worked out from protein, fat and carbohydrate.</p><p><b>USDA:</b> National Nutrient Database, SR Legacy.</p><p><b>Open Food Facts:</b> online search only, Open Database License.</p><p style="margin-bottom:0"><b>Sizes:</b> cups, slices and pieces use FNRI household measures, Philippine egg grades, USDA weights, your old logs or a typical size. The amount screen shows which.</p><p style="margin-bottom:0"><b>Web listing:</b> figures found online, not from the restaurant itself. <b>Estimate:</b> a typical value for that food.</p></div>
  <h2>Backup</h2><div class="card"><p style="margin-top:0">Your log, weight and BP are saved only on this phone. Export a copy now and then, and before uninstalling.</p><div class="row"><button class="btn go grow" data-a="export">Export backup</button><label class="btn grow" style="text-align:center">Import file<input type="file" id="imp" accept=".json,application/json,text/plain,application/octet-stream"></label></div><div class="set" style="margin-top:12px"><span>Share only my foods and saved meals<br><span class="small dim">Leaves out your log, weight, BP, targets and body details</span></span><button class="btn" data-a="sharefoods">Share foods</button></div></div>`;
}
function render() {
  if (!cur) return;
  const v = $('#view'), y = v.scrollTop, same = v.dataset.k === tab + view;
  v.innerHTML = { day: renderDay, history: renderHistory, body: renderBody, foods: renderFoods, settings: renderSettings }[tab]();
  v.dataset.k = tab + view; v.scrollTop = same ? y : 0;
  $('#addbar').style.display = tab === 'day' || tab === 'body' ? '' : 'none';
  $('#addbar').innerHTML = tab === 'body' ? '<button class="big" data-a="reading">+ Add reading</button>' : '<button class="big" data-a="picker">+ Add food</button><button class="big alt" data-a="quick">+ Manual</button>';
  if (tab === 'body') chartTouch();
  $$('#tabs button').forEach(b => { b.classList.toggle('on', b.dataset.v === tab); b.setAttribute('aria-current', b.dataset.v === tab ? 'page' : 'false'); });
}

/* ---------- adding ---------- */
let pq = '', pmode = 'foods', session = [];
function mealFor(day) {
  const last = S.entries.filter(e => e.day === day).sort((a, b) => a.ts - b.ts).pop();
  if (day === cur) {
    if (S.openMeal && last && S.entries.some(e => e.meal === S.openMeal && e.day === day) && Date.now() - last.ts < 2 * 36e5) return S.openMeal;
    return S.openMeal = uid();
  }
  return last ? last.meal : uid();
}
function addEntry(o) {
  let meal;
  if (o.at) { // logged for an earlier time: join a meal eaten around then, or start one
    const near = S.entries.filter(x => x.day === view && Math.abs(C.at(x) - o.at) < 2 * 36e5).sort((a, b) => Math.abs(C.at(a) - o.at) - Math.abs(C.at(b) - o.at))[0];
    meal = near ? near.meal : uid();
  }
  const e = Object.assign({ id: uid(), day: view, meal: meal || mealFor(view), ts: Date.now() }, o);
  S.entries.push(e); session.push(e.id);
  if (tab === 'day') $('#view').scrollTop = 0; // the newest meal is at the top
  return e;
}
function picker() {
  pq = ''; pmode = 'foods'; session = []; shown = 60; dbShown = 12;
  const d = open(`<div class="row" style="padding:0 14px"><input id="pq" type="search" placeholder="What did you eat?" autocomplete="off" enterkeyhint="search"><button class="link" data-a="close">Close</button></div>
  <div class="chips"><button class="chip on" data-a="pmode" data-v="foods">Foods</button><button class="chip" data-a="pmode" data-v="meals">Saved meals</button><button class="chip" data-a="quick">Manual entry</button><button class="chip" data-a="newfood">+ New food</button></div>
  <div class="list" id="plist"></div><div id="pdone"></div>`, true);
  pickList();
}
function pickList() {
  const el = $('#plist'); if (!el) return;
  if (pmode === 'meals') {
    const q = C.plain(pq), ms = S.saved.filter(m => C.plain(m.name).includes(q));
    el.innerHTML = ms.map(m => { const t = C.sum(m.items); return `<button class="item" data-a="logmeal" data-v="${m.id}"><span class="grow">${esc(m.name)}<br><span class="n small dim">${m.items.length} item${m.items.length > 1 ? 's' : ''}, ${N(t.k, 0)} cal, ${N(t.p, 0)}g protein</span></span></button>`; }).join('') || `<p class="dim">${S.saved.length ? 'No saved meal by that name.' : 'No saved meals yet. In your log, tap Save as meal under a meal you eat often.'}</p>`;
  } else {
    el.innerHTML = results(pq, foods(), 'food') + (pq.trim() ? `<div class="group" style="margin-top:16px"><button class="item" data-a="online"><span class="grow"><b style="color:var(--go)">Search online for "${esc(pq)}"</b><br><span class="small dim">Packaged products from Open Food Facts. Needs internet.</span></span></button><button class="item" data-a="newfood"><b style="color:var(--go)">+ Add "${esc(pq)}" as a new food</b></button></div>` : '');
  }
  const es = S.entries.filter(e => session.includes(e.id)), t = C.sum(es);
  $('#pdone').innerHTML = es.length ? `<div class="done"><span class="grow n"><b>${es.length} added</b><br>${N(t.k, 0)} cal, ${N(t.p, 0)}g protein</span><button class="btn go" style="background:var(--go);color:var(--goink);padding:13px 24px" data-a="close">Done</button></div>` : '';
}
let pad = null;
// Sizes the user set come first and replace a standard size of the same name.
function sizes(f) {
  const own = (S.sizes[f.id] || []).map(z => ({ l: z.l, g: z.g, s: 'Y' })), std = sizesFor(Object.assign({ cat: '' }, FOODS.find(x => x.id === f.id), isDb(f.id) ? db().by.get(f.id) : 0, { id: f.id, name: f.name, unit: f.unit }));
  const cup = own.find(o => C.same(o.l, 'cup'));
  if (cup) std.forEach(z => { if (z.l === '½ cup') { z.g = C.r1(cup.g / 2); z.s = 'Y'; } });
  return own.concat(std.filter(z => !own.some(o => C.same(o.l, z.l))));
}
const unitOf = f => f.unit === 'g' ? 'g' : ' ' + f.unit;
function openPad(f, e) {
  const u = usage()[f.id];
  pad = { f, e, m: e && e.m ? { l: e.m.l, g: e.m.g, s: e.m.s } : null, ex: e ? String(e.m ? e.m.n : e.expr || e.qty) : '', fresh: !!e };
  const k = (t, c = '') => `<button data-a="key" data-v="${t}" class="${c}" aria-label="${{ '-': 'minus', '+': 'plus', '*': 'times', '<': 'delete' }[t] || t}">${{ '-': '−', '*': '×', '<': '⌫' }[t] || t}</button>`;
  open(`<div class="row sp"><h1 class="grow">${esc(f.name)}</h1><button class="link" data-a="close">Cancel</button></div>
  <div class="n small dim">${rate(f)} ${e ? entryTag(e) : tag(f)}</div>
  ${/^(g|ml)$/.test(f.unit) ? '<div class="chips" id="sz" style="margin:0 -16px"></div>' : ''}
  <div class="screen"><div class="n ex" id="ex"></div><div class="n" id="out"></div></div>
  ${!e && u ? `<button class="btn n" data-a="lastqty" style="margin-bottom:10px">Same as last time: ${esc(u.m ? C.count(u.m.n, u.m.l) : N(u.qty, 2) + unitOf(f))}</button>` : ''}
  <div class="pad">${k('7') + k('8') + k('9') + k('<', 'op') + k('4') + k('5') + k('6') + k('-', 'op') + k('1') + k('2') + k('3') + k('+', 'op') + k('.') + k('0') + k('00') + k('*', 'op')}</div>
  ${e ? timeBox(e) : ''}
  <button class="big" id="ok" data-a="addit" style="margin-top:10px">${e ? 'Save' : 'Add'}</button>
  ${e ? `<div class="acts" style="margin-bottom:0"><button class="btn" data-a="finish" data-v="${e.meal}">Leftovers</button><button class="btn" data-a="moveday">Move to another day</button><button class="btn bad" data-a="del">Delete</button></div>` : ''}`);
  drawSizes(); drawPad();
}
function drawSizes() {
  const el = $('#sz'); if (!el) return;
  const l = sizes(pad.f), m = pad.m; if (m && !l.some(z => z.l === m.l)) l.unshift(m);
  pad.sizes = l;
  el.innerHTML = `<button class="chip ${m ? '' : 'on'}" data-a="size" data-v="">${pad.f.unit === 'g' ? 'grams' : 'ml'}</button>` + l.map((z, i) => `<button class="chip ${m && z.l === m.l ? 'on' : ''}" data-a="size" data-v="${i}">${esc(z.l)}</button>`).join('') + `<button class="chip" data-a="newsize">+ Size</button>`;
  const on = $('.on', el); if (on) el.scrollLeft = Math.max(0, on.offsetLeft - 60);
}
function pickSize(v) {
  const was = pad.m, q = C.calc(pad.ex);
  if (v === '') { if (!was) return; pad.m = null; pad.ex = q > 0 ? String(C.r1(q * was.g)) : ''; }
  else { pad.m = Object.assign({}, pad.sizes[+v]); if (!was || !(q > 0)) pad.ex = '1'; }
  pad.fresh = true; drawSizes(); drawPad();
}
function sizeForm(z) {
  const f = pad.f, u = f.unit, own = z && (S.sizes[f.id] || []).some(x => x.l === z.l);
  const d = open(`<div class="row sp"><h1>${z ? 'Change size' : 'Add a size'}</h1><button class="link" data-a="close">Cancel</button></div><p class="small dim" style="margin:0">${esc(f.name)}. ${z ? 'Your size is used from now on. Food already logged stays the same.' : 'For example 1 sandok, or your own rice cup.'}</p>
  <label class="f">Name<input id="zn" value="${z ? esc(z.l) : ''}" ${z ? 'readonly' : ''} placeholder="sandok" maxlength="40" autocomplete="off"></label><label class="f">One weighs (${u}, edible part only)<input id="zg" inputmode="decimal" value="${z ? z.g : ''}"></label>
  <button class="big" id="zs" style="margin-top:16px">Save</button>${own ? '<div class="acts" style="margin-bottom:0"><button class="btn bad" id="zd">Remove my size</button></div>' : ''}`);
  const put = l => { if (l.length) S.sizes[f.id] = l; else delete S.sizes[f.id]; save(); close(); };
  $('#zs', d).onclick = () => {
    const l = val('zn').replace(/^1\s+(?=\D)/, ''), g = numv('zg');
    if (!l) return toast('Give the size a name.');
    if (!(g > 0 && g <= 5000)) return toast('Enter the weight as a number.');
    put([{ l, g }].concat((S.sizes[f.id] || []).filter(x => !C.same(x.l, l))));
    if (!pad.m) pad.ex = '1';
    pad.m = { l, g, s: 'Y' }; pad.fresh = true; drawSizes(); drawPad();
  };
  if (own) $('#zd', d).onclick = () => { put(S.sizes[f.id].filter(x => x.l !== z.l)); const std = sizes(f).find(x => x.l === z.l); if (std) pad.m = std; else { const q = C.calc(pad.ex); pad.m = null; pad.ex = q > 0 ? String(C.r1(q * z.g)) : ''; } pad.fresh = true; drawSizes(); drawPad(); };
}
// What the keypad currently means, in grams (or the food's own unit)
const padQty = () => { const q = C.calc(pad.ex); return pad.m ? Math.round(q * pad.m.g * 10) / 10 : q; };
function drawPad() {
  const { f, e, ex, m } = pad, q = padQty(), u = unitOf(f), lost = e ? C.left(e) : 0;
  $('#ex').textContent = (ex ? ex.replace(/\*/g, '×').replace(/([-+×])/g, ' $1 ') : '0') + (m ? (/^[\d½¼]/.test(m.l) ? ' × ' : ' ') + m.l : u);
  $('#ex').classList.toggle('long', !!m); $('#ex').scrollLeft = 9999;
  const ok = isFinite(q) && q > 0 && q > lost, net = q - lost;
  const each = m ? `<div class="small dim" style="font-family:Roboto,system-ui,sans-serif">1 ${esc(m.l)} ≈ ${N(m.g, 1)}${u} (${esc(SIZE_SRC[m.s] || 'your size')}) <button class="link" style="padding:6px 0 6px 6px;margin:0" data-a="editsize">Change</button></div>` : '';
  $('#out').innerHTML = (q < 0 ? '<span class="red">Amount is below zero</span>' : lost && q <= lost ? '<span class="red">Less than the leftovers entered</span>' : ok ? `${m || /[-+*]/.test(ex) || lost ? (m ? '≈ ' : '= ') + N(net, m ? 1 : 2) + u + (lost ? ' after leftovers' : '') + '<br>' : ''}<b>${N(net * f.k)} cal</b>, ${N(net * f.p)}g protein` : `<span class="dim">${m ? 'Enter how many. Use 0.5 for half.' : 'Enter the amount. For bones: 120 − 18.9'}</span>`) + each;
  $('#ok').disabled = !ok;
}
function key(k) {
  let x = pad.ex;
  if (k === '<') { pad.fresh = false; x = x.slice(0, -1); }
  else if ('-+*'.includes(k)) { pad.fresh = false; if (x) x = x.replace(/[-+*.]$/, '') + k; }
  else {
    if (pad.fresh) { x = ''; pad.fresh = false; }
    const last = x.split(/[-+*]/).pop();
    if (k === '.') { if (last.includes('.')) return; x += last ? '.' : '0.'; }
    else if (last.replace('.', '').length < 6) { if (last === '0') x = x.slice(0, -1); x += k === '00' && (!last || last === '0') ? '0' : k; }
  }
  if (x.length < 60) pad.ex = x;
  drawPad();
}
function addIt() {
  const { f, e, m } = pad, ex = pad.ex.replace(/[-+*.]+$/, ''), n = C.calc(ex), qty = padQty();
  if (!(qty > 0)) return;
  const expr = !m && /[-+*]/.test(ex) ? ex : '', o = { qty, expr };
  if (m) o.m = { l: m.l, g: m.g, ...(m.s ? { s: m.s } : {}), n };
  if (e) { if (!setTime(e, $('#et'))) return; delete e.m; Object.assign(e, o); save(); close(); render(); return; }
  addEntry(Object.assign({ fid: f.id, name: f.name, unit: f.unit, k: f.k, p: f.p, src: codeOf(f) }, o));
  save(); close(); render();
  if ($('#pq')) { pq = ''; $('#pq').value = ''; pickList(); $('#plist').scrollTop = 0; }
}
const timeBox = (e, v = onDay(e) ? hhmm(C.at(e)) : '') => `<label class="set" style="padding:8px 0 0;border:0"><span>Time eaten</span><input type="time" id="et" value="${v}"></label>`;
function quick(e) {
  const d = open(`<h1>${e ? 'Edit item' : 'Manual entry'}</h1><p class="small dim" style="margin:0">For anything you assume or already know. Enter calories, protein or both.</p>
  <label class="f">Name (optional)<input id="qn" placeholder="Manual entry" value="${e ? esc(e.name) : $('#pq') ? esc(pq) : ''}" autocomplete="off"></label><div class="left"><label class="f">Calories<input id="qk" inputmode="decimal" value="${e ? e.k : ''}"></label><label class="f">Protein (g)<input id="qp" inputmode="decimal" value="${e ? e.p : ''}"></label></div>
  ${e ? timeBox(e) : timeBox({ day: view }, view === cur ? hhmm(Date.now()) : '')}
  <button class="big" id="qs" style="margin-top:16px">${e ? 'Save' : 'Add'}</button>${e ? `<div class="acts" style="margin-bottom:0"><button class="btn" data-a="moveday">Move to another day</button><button class="btn bad" data-a="del">Delete</button></div>` : ''}`);
  if (e) pad = { e };
  $('#qs', d).onclick = () => {
    const k0 = numv('qk'), p0 = numv('qp'), k = k0 || 0, p = p0 || 0;
    if (Number.isNaN(k0) || Number.isNaN(p0) || k < 0 || p < 0) return toast('Enter numbers only.');
    if (!k && !p) return toast('Enter calories, protein or both.');
    const o = { name: val('qn') || 'Manual entry', k, p };
    if (e) { if (!setTime(e, $('#et', d))) return; Object.assign(e, o); }
    else { const x = { day: view }; if (!setTime(x, $('#et', d))) return; if (x.at) o.at = x.at; }
    if (!e) addEntry(Object.assign({ fid: 'quick', unit: 'serving', qty: 1, expr: '' }, o));
    save(); close(); render(); pickList();
  };
}

/* ---------- leftovers ---------- */
function finish(id) {
  const es = S.entries.filter(e => e.meal === id && e.fid !== 'quick'), grams = es.filter(e => e.unit === 'g');
  if (!es.length) { S.openMeal = null; save(); render(); return toast('Meal finished.'); }
  const d = open(`<h1>Leftovers</h1><p class="small dim" style="margin:0">Enter what you did not eat. Leave blank if you finished it.</p>
  ${grams.length > 1 ? `<div class="card" style="margin-top:12px"><b>Bones from several items on one plate?</b><p class="small dim" style="margin:2px 0 8px">Tick the items, enter the combined weight, and it is split by served weight.</p>${grams.map(e => `<label class="row" style="padding:7px 0"><input type="checkbox" class="sb" value="${e.id}"><span class="grow">${esc(e.name)}</span><span class="n small dim">${N(e.qty, 2)}g</span></label>`).join('')}<div class="row"><input id="sw" inputmode="decimal" placeholder="Total grams" aria-label="Combined weight in grams"><button class="btn go" id="ss">Split</button></div></div>` : ''}
  ${es.map(e => `<div class="card lo" data-id="${e.id}" style="margin:12px 0 0"><div class="row sp"><b class="grow">${esc(e.name)}</b><span class="n small dim">${e.m ? '≈ ' : ''}${N(e.qty, 2)}${e.unit === 'g' ? 'g' : ' ' + e.unit} served</span></div><div class="left"><label class="f" style="margin:0">Bones, inedible<input class="b" inputmode="decimal" value="${e.bone || ''}"></label><label class="f" style="margin:0">Uneaten food<input class="u" inputmode="decimal" value="${e.uneaten || ''}"></label></div><div class="n small dim o" style="margin-top:7px"></div></div>`).join('')}
  <button class="big" id="lsave" style="margin-top:14px">Save meal</button>`);
  const read = i => { const n = C.calc(i.value); return isFinite(n) && n >= 0 ? n : NaN; };
  const draw = () => {
    let ok = true;
    $$('.lo', d).forEach(c => {
      const e = es.find(x => x.id === c.dataset.id), b = read($('.b', c)), u = read($('.u', c)), bad = !(b + u <= e.qty + 1e-9);
      if (bad) ok = false;
      const n = Object.assign({}, e, { bone: b, uneaten: u });
      $('.o', c).innerHTML = bad ? '<span class="red">Leftovers can’t be more than what was served</span>' : `Eaten: ${N(C.net(n), 2)}${e.unit === 'g' ? 'g' : ' ' + e.unit}, ${N(C.kcal(n))} cal, ${N(C.prot(n))}g protein`;
    });
    $('#lsave', d).disabled = !ok;
  };
  d.addEventListener('input', draw); draw();
  if ($('#ss', d)) $('#ss', d).onclick = () => {
    const ids = $$('.sb:checked', d).map(x => x.value), w = read($('#sw', d));
    if (!ids.length || !(w > 0)) return toast('Tick the items and enter the total grams.');
    const cs = ids.map(i => $(`.lo[data-id="${i}"]`, d)), its = ids.map(i => es.find(e => e.id === i));
    const room = its.map((e, i) => e.qty - (read($('.u', cs[i])) || 0));
    if (w > room.reduce((a, b) => a + b, 0)) return toast('That is more than those items weighed.');
    C.split(w, room).forEach((x, i) => { $('.b', cs[i]).value = x || ''; });
    draw(); toast('Split between ' + ids.length + ' item' + (ids.length > 1 ? 's.' : '.'));
  };
  $('#lsave', d).onclick = () => {
    $$('.lo', d).forEach(c => { const e = es.find(x => x.id === c.dataset.id); e.bone = read($('.b', c)) || 0; e.uneaten = read($('.u', c)) || 0; });
    if (S.openMeal === id) S.openMeal = null;
    save(); closeAll(); render();
  };
}

/* ---------- deleting ---------- */
const count = l => `${l.length} item${l.length === 1 ? '' : 's'} (${N(C.sum(l).k, 0)} cal)`;
const dayPhrase = d => d === cur ? 'today' : longDay(d);
// Removes the matching log entries; Undo puts them back where they were.
function remove(match, msg) {
  const gone = S.entries.map((e, i) => [i, e]).filter(x => match(x[1])), openM = S.openMeal;
  if (!gone.length) return;
  S.entries = S.entries.filter(e => !match(e));
  if (openM && !S.entries.some(e => e.meal === openM)) S.openMeal = null;
  save(); render();
  toast(msg, 'Undo', () => { gone.forEach(([i, e]) => S.entries.splice(i, 0, e)); S.openMeal = openM; save(); render(); });
}

/* ---------- saved meals ---------- */
function saveMeal(id) {
  const items = S.entries.filter(e => e.meal === id).map(e => ({ fid: e.fid, name: e.name, unit: e.unit, k: e.k, p: e.p, qty: C.net(e), ...(e.src ? { src: e.src } : {}), ...(e.m && !C.left(e) ? { m: e.m } : {}) })).filter(i => i.qty > 0);
  const d = open(`<h1>Save as meal</h1><p class="small dim" style="margin:0">Next time, log all ${items.length} item${items.length > 1 ? 's' : ''} at once and adjust the amounts.</p><label class="f">Name<input id="mn" placeholder="Usual breakfast" autocomplete="off"></label><button class="big" id="ms" style="margin-top:16px">Save</button>`);
  $('#ms', d).onclick = () => { const n = val('mn'); if (!n) return toast('Give the meal a name.'); S.saved.push({ id: uid(), name: n, items }); save(); close(); toast('Saved. Find it under Add food, Saved meals.'); };
}
function logMeal(id) {
  const m = S.saved.find(x => x.id === id); if (!m) return;
  const its = m.items.map(i => { const f = i.fid !== 'quick' && food(i.fid); return f && f.unit === i.unit ? Object.assign({}, i, { name: f.name, k: f.k, p: f.p, src: codeOf(f) }) : i; });
  const d = open(`<h1>${esc(m.name)}</h1><p class="small dim" style="margin:0 0 8px">Change any amount, or clear it to leave that item out.</p>${its.map(i => `<div class="set"><span class="grow">${esc(i.name)}</span><label class="row"><input class="mq" inputmode="decimal" value="${i.m ? i.m.n : i.qty}" style="width:84px" aria-label="${esc(i.name)} amount"><span class="small dim" style="width:76px">${esc(i.m ? i.m.l : i.unit)}</span></label></div>`).join('')}
  <button class="big" id="ml" style="margin-top:14px">Log meal</button><div class="acts" style="margin-bottom:0"><button class="btn bad" id="mx">Delete saved meal</button></div>`);
  $('#ml', d).onclick = () => {
    const q = $$('.mq', d).map(i => C.calc(i.value));
    if (q.some(x => !(x >= 0))) return toast('One of the amounts is not a number.');
    if (!q.some(x => x > 0)) return toast('Enter at least one amount.');
    its.forEach((i, n) => { if (q[n] > 0) addEntry(Object.assign({}, i, i.m ? { qty: Math.round(q[n] * i.m.g * 10) / 10, m: Object.assign({}, i.m, { n: q[n] }) } : { qty: q[n] }, { expr: '' })); });
    save(); closeAll(); render(); toast(m.name + ' logged.');
  };
  $('#mx', d).onclick = () => ask('Delete saved meal?', `"${m.name}" will be removed from your saved meals. Your log stays as it is.`, 'Delete', () => { S.saved = S.saved.filter(x => x !== m); save(); close(); pickList(); }, true);
}

/* ---------- food editor ---------- */
function foodForm(f) {
  const isNew = !f, unit = f ? f.unit : 'g', per0 = unit === 'g' ? 100 : 1, r = x => +(x * per0).toFixed(3);
  const d = open(`<div class="row sp"><h1>${isNew ? 'New food' : 'Edit food'}</h1><button class="link" data-a="close">Cancel</button></div>
  <label class="f">Name<input id="fn" value="${esc(f ? f.name : pq || foodQ)}" autocomplete="off"></label>
  <label class="f">Measured by<select id="fu"><option value="g" ${unit === 'g' ? 'selected' : ''}>Weight in grams</option>${['pc', 'serving', 'sachet', 'pack', 'cup', 'bottle', 'can', 'glass', 'ml'].map(u => `<option ${u === unit ? 'selected' : ''}>${u}</option>`).join('')}</select></label>
  ${f ? `<p class="small dim" style="margin:12px 0 0">${source(f)}</p>` : ''}<p class="small dim" id="fh" style="margin:12px 0 0"></p>
  <div class="left" style="grid-template-columns:repeat(3,1fr)"><label class="f" style="margin:0" id="fpl"><span>Per grams</span><input id="fg" inputmode="decimal" value="${per0}"></label><label class="f" style="margin:0">Calories<input id="fk" inputmode="decimal" value="${f ? r(f.k) : ''}"></label><label class="f" style="margin:0">Protein (g)<input id="fp" inputmode="decimal" value="${f ? r(f.p) : ''}"></label></div>
  <div class="n" id="fo" style="margin:10px 0 0;min-height:24px"></div>
  ${f && dayList(cur).some(e => e.fid === f.id) ? `<label class="row" style="padding:8px 0"><input type="checkbox" id="fa" checked><span>Also update it in today's log</span></label>` : ''}
  <button class="big" id="fs" style="margin-top:12px">Save</button>
  ${f ? `<div class="acts" style="margin-bottom:0"><button class="btn" id="ff">${f.fav ? 'Remove star' : '★ Star'}</button>${S.hidden.includes(f.id) ? '<button class="btn" id="fx">Show again</button>' : `<button class="btn bad" id="fx">${f.own ? 'Delete' : 'Hide'}</button>`}${S.edits[f.id] && !f.own ? '<button class="btn" id="fr">Restore original</button>' : ''}</div>` : ''}`);
  const draw = () => {
    const g = $('#fu', d).value === 'g'; $('#fpl span', d).textContent = g ? 'Per grams' : 'Per how many';
    $('#fh', d).textContent = g ? 'Copy these from the label, or enter 1 gram to type values per gram.' : 'Enter the values for one, or for several at once.';
    const b = numv('fg'), k = numv('fk'), p = numv('fp') || 0;
    $('#fo', d).textContent = b > 0 && k >= 0 && k !== null ? `= ${N(k / b, 3)} cal and ${N(p / b, 3)}g protein per ${g ? 'gram' : $('#fu', d).value}` : '';
  };
  d.addEventListener('input', draw); draw();
  $('#fs', d).onclick = () => {
    const name = val('fn'), b = numv('fg'), k = numv('fk'), p = numv('fp') || 0, u = val('fu');
    if (!name) return toast('Enter a name.');
    if (!(b > 0) || k === null || !(k >= 0) || !(p >= 0)) return toast('Enter the calories as a number.');
    if (u === 'g' && k / b > 9.1) return toast('That is over 9 calories per gram, more than pure oil. Check the numbers.');
    const o = { name, unit: u, k: +(k / b).toFixed(4), p: +(p / b).toFixed(4) };
    if (isNew) {
      const nf = Object.assign({ id: 'my-' + uid(), words: '', cat: 'Mine', est: false }, o);
      S.custom.push(nf); save(); close(); render(); toast('Saved to your foods.');
      if ($('#pq')) { openPad(food(nf.id)); pickList(); }
      return;
    }
    o.est = f.est && Math.abs(o.p - f.p) < 1e-4;
    if (f.own) { const c = S.custom.find(x => x.id === f.id); if (c.src === 'O' && c.ok === undefined) { c.ok = c.k; c.op = c.p; } Object.assign(c, o); } else S.edits[f.id] = o;
    if ($('#fa', d) && $('#fa', d).checked && u === f.unit) dayList(cur).forEach(e => { if (e.fid === f.id) Object.assign(e, { name, k: o.k, p: o.p, src: codeOf(food(f.id)) }); });
    save(); close(); render();
  };
  if (!f) return;
  $('#ff', d).onclick = () => { S.favs = f.fav ? S.favs.filter(x => x !== f.id) : S.favs.concat(f.id); save(); close(); render(); };
  if ($('#fr', d)) $('#fr', d).onclick = () => { delete S.edits[f.id]; save(); close(); render(); toast('Original values restored.'); };
  $('#fx', d).onclick = () => {
    if (S.hidden.includes(f.id)) { S.hidden = S.hidden.filter(x => x !== f.id); save(); close(); return render(); }
    if (f.own) return ask('Delete this food?', `"${f.name}" will be removed from your foods. Days you already logged stay the same.`, 'Delete', () => { S.custom = S.custom.filter(c => c.id !== f.id); save(); close(); render(); }, true);
    S.hidden.push(f.id); save(); close(); render(); toast('Hidden.', 'Undo', () => { S.hidden = S.hidden.filter(x => x !== f.id); save(); render(); });
  };
}

/* ---------- online search ---------- */
async function getJSON(url) {
  const ua = 'UYFoodLog/1.0 (https://github.com/ryussx/uy-food-log)';
  if (P.CapacitorHttp) {
    const r = await P.CapacitorHttp.get({ url, headers: { 'User-Agent': ua, Accept: 'application/json' }, connectTimeout: 10000, readTimeout: 20000 });
    if (r.status !== 200) throw new Error('status ' + r.status);
    return typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
  }
  const r = await fetch(url); if (!r.ok) throw new Error('status ' + r.status); return r.json();
}
let found = [];
async function online() {
  const q = pq.trim(), d = open(`<div class="row sp"><h1>Online results</h1><button class="link" data-a="close">Close</button></div><p class="small dim" style="margin:0 0 10px">Shoppers enter this data, so check it against the label. Picking one saves it to your foods.</p><div id="ores"><p class="dim">Searching for "${esc(q)}"…</p></div><p class="small dim">Data: Open Food Facts contributors, Open Database License.</p>`);
  const fields = 'code,product_name,product_name_en,brands,nutriments', e = encodeURIComponent(q), box = $('#ores', d), off = 'https://world.openfoodfacts.org/';
  const urls = /^\d{8,14}$/.test(q) ? [off + 'api/v2/product/' + q + '.json?fields=' + fields]
    : ['https://search.openfoodfacts.org/search?q=' + e + '&page_size=30&fields=' + fields, off + 'cgi/search.pl?search_terms=' + e + '&search_simple=1&action=process&json=1&page_size=30&fields=' + fields];
  let ok = false; found = [];
  for (const u of urls) { try { const l = C.off(await getJSON(u)); ok = true; if (l.length) { found = l; break; } } catch (err) {} }
  if (!layers.includes(d)) return;
  box.innerHTML = found.length ? `<div class="group">${found.map(f => `<button class="item" data-a="pickonline" data-v="${f.id}"><span class="grow">${esc(f.name)}<br><span class="n small dim">${N(f.k, 3)} cal, ${f.est ? 'protein not listed' : N(f.p, 3) + 'g protein'} per g</span></span></button>`).join('')}</div>`
    : ok ? `<p>Nothing found with calories listed. Try the brand and product name, or add it from the label with + New food.</p>` : `<p>Could not reach Open Food Facts. Check your internet and try again in a minute.</p>`;
}
function pickOnline(id) {
  const f = found.find(x => x.id === id); if (!f) return;
  if (!S.custom.some(c => c.id === id)) { S.custom.push(f); save(); }
  close(); openPad(food(id)); pickList();
}

/* ---------- targets and body ---------- */
function setTarget(k, p) { C.setTarget(S, cur, k, p); save(); render(); }
function target() {
  const t = C.targetFor(S, cur);
  const d = open(`<h1>Daily target</h1><p class="small dim" style="margin:0">Leave either one blank to just track it. Changes apply from today on.</p><div class="left"><label class="f">Calories<input id="tk" inputmode="numeric" value="${t.k || ''}"></label><label class="f">Protein (g)<input id="tp" inputmode="numeric" value="${t.p || ''}"></label></div><button class="big" id="ts" style="margin-top:16px">Save</button>`);
  $('#ts', d).onclick = () => { const k = numv('tk'), p = numv('tp'); if (Number.isNaN(k) || Number.isNaN(p) || k < 0 || p < 0) return toast('Enter numbers only.'); close(); setTarget(k, p); };
}
function body() {
  const b = S.body || {}, u = S.settings.wu, lw = lastWeight(), w0 = lw ? C.weight(lw, u) : b.kg ? C.conv(b.kg, 'kg', u) : '';
  const d = open(`<div class="row sp"><h1>Estimate my needs</h1><button class="link" data-a="close">Close</button></div><div class="left"><label class="f">Sex<select id="bs"><option value="m">Male</option><option value="f" ${b.sex === 'f' ? 'selected' : ''}>Female</option></select></label><label class="f">Age<input id="ba" inputmode="numeric" value="${b.age || ''}"></label><label class="f">Height (cm)<input id="bh" inputmode="decimal" value="${b.cm || ''}"></label><label class="f">Weight (${u})<input id="bw" inputmode="decimal" value="${w0}"></label></div>
  <label class="f">Activity<select id="bx">${C.ACT.map(a => `<option value="${a[1]}" ${b.act === a[1] ? 'selected' : ''}>${a[0]}</option>`).join('')}</select></label><button class="big" id="bc" style="margin-top:16px">Calculate</button><div id="bo"></div>`);
  $('#bc', d).onclick = () => {
    const x = { sex: val('bs'), age: numv('ba'), cm: numv('bh'), kg: Math.round(C.toKg(numv('bw'), u) * 100) / 100, act: +val('bx') };
    if (!(x.age >= 18 && x.age <= 110)) return toast('This formula is for adults. Enter an age of 18 or over.');
    if (!(x.cm >= 120 && x.cm <= 230) || !(x.kg >= 30 && x.kg <= 300)) return toast('Check the height in cm and the weight in ' + u + '.');
    S.body = x; save();
    const r = C.body(x), use = (l, v) => `<button class="item" data-a="usek" data-v="${v}"><span class="grow">${l}</span><b class="n">${N(v)} cal</b></button>`;
    $('#bo', d).innerHTML = `<div class="card n" style="margin-top:16px"><div class="set"><span>BMR, at complete rest</span><b>${N(r.bmr)} cal</b></div><div class="set"><span>Daily burn (TDEE)</span><b>${N(r.tdee)} cal</b></div><div class="set"><span>BMI</span><b>${r.bmi}, ${r.band}</b></div><div class="set"><span>Protein range</span><b>${r.pLow}–${r.pHigh}g</b></div></div>
    <h2>Tap to use as my target</h2><div class="group">${r.canLose ? (r.lose < r.loseSlow ? use('Lose weight', r.lose) : '') + (r.loseSlow < r.keep ? use('Lose weight slowly', r.loseSlow) : '') : ''}${use('Stay the same', r.keep)}${use('Gain slowly', r.gain)}<button class="item" data-a="usep" data-v="${r.pMid}"><span class="grow">Protein, 1.6g per kg</span><b class="n">${r.pMid}g</b></button></div><p class="small dim">Estimates from the Mifflin-St Jeor formula. Real needs can differ, so check against your weight trend.</p>`;
    $('#bo', d).scrollIntoView({ block: 'start' });
  };
}

/* ---------- weight and blood pressure ---------- */
let range = 30, bodyN = 60, chart = null;
const lastWeight = () => S.readings.filter(r => r.w).pop();
const whenR = t => { const k = C.key(new Date(t)), now = C.key(new Date()); return (k === now ? 'Today' : k === C.addDays(now, -1) ? 'Yesterday' : new Date(t).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: k.slice(0, 4) === now.slice(0, 4) ? undefined : 'numeric' })) + ', ' + clock(t); };
const other = u => u === 'kg' ? 'lb' : 'kg';
const bpText = r => r.sys ? `${r.sys}/${r.dia}` : '';
const seg = (act, on, l) => `<div class="seg">${l.map(([v, t]) => `<button data-a="${act}" data-v="${v}" class="${String(v) === String(on) ? 'on' : ''}" aria-pressed="${String(v) === String(on)}">${t}</button>`).join('')}</div>`;
function renderBody() {
  const u = S.settings.wu, all = S.readings, ws = all.filter(r => r.w), w = ws[ws.length - 1], pw = ws[ws.length - 2], b = all.filter(r => r.sys || r.pulse).pop();
  let h = `<div class="row sp" style="margin-bottom:10px"><h1>Body</h1>${seg('unit', u, [['kg', 'kg'], ['lb', 'lb']])}</div>`;
  if (!all.length) return h + `<p class="dim" style="text-align:center;padding:26px 20px">No readings yet. Tap Add reading to record your weight, blood pressure or both.</p>`;
  h += '<div class="card">';
  if (w) {
    const d = pw ? C.r1(C.weight(w, u) - C.weight(pw, u)) : 0;
    h += `<div class="row sp"><b>Weight</b><span class="small dim">${whenR(w.ts)}</span></div><div class="n total">${N(C.weight(w, u), 1)}<span class="small dim"> ${u}</span></div><div class="n dim">${N(C.weight(w, other(u)), 1)} ${other(u)}</div>` +
      (pw ? `<div style="margin-top:4px">${d ? `<span class="n">${N(Math.abs(d), 1)} ${u}</span> ${d < 0 ? 'lower' : 'higher'} than` : 'Same as'} ${whenR(pw.ts).replace(/^(Today|Yesterday)/, x => x.toLowerCase())}</div>` : '');
  }
  if (b) h += `<div class="${w ? 'pro' : ''}"><div class="row sp"><b>${b.sys ? 'Blood pressure' : 'Pulse'}</b><span class="small dim">${whenR(b.ts)}</span></div><div class="n" style="font-size:26px;font-weight:600">${b.sys ? bpText(b) + '<span class="small dim"> mmHg</span>' : b.pulse + '<span class="small dim"> bpm</span>'}</div>${b.sys && b.pulse ? `<div class="n dim">Pulse ${b.pulse} bpm</div>` : ''}</div>`;
  h += '</div>';
  if (ws.length) h += `<div class="card"><div class="row sp" style="margin-bottom:8px"><b>Weight chart</b>${seg('range', range, [[30, '30 d'], [90, '90 d'], [0, 'All']])}</div>${weightChart(ws, u)}</div>`;
  return h + `<h2>All readings</h2><div class="group">${all.slice().reverse().slice(0, bodyN).map(r => `<button class="item" data-a="reading" data-v="${r.id}"><span class="grow">${whenR(r.ts)}${r.sys || r.pulse ? `<br><span class="n small dim">${[r.sys ? 'BP ' + bpText(r) : '', r.pulse ? 'pulse ' + r.pulse : ''].filter(Boolean).join(' · ')}</span>` : ''}</span>${r.w ? `<span class="n r"><b>${N(C.weight(r, u), 1)}</b> ${u}<br><span class="small dim">${N(C.weight(r, other(u)), 1)} ${other(u)}</span></span>` : ''}</button>`).join('')}</div>${all.length > bodyN ? '<button class="btn" data-a="morebody" style="width:100%">Show more</button>' : ''}`;
}
function weightChart(ws, u) {
  chart = null;
  const from = range ? C.toDate(C.addDays(C.key(new Date()), -range)).getTime() - 432e5 : 0, l = ws.filter(r => r.ts >= from);
  if (l.length < 2) return `<p class="dim" style="margin:0">${ws.length < 2 ? 'Add another weight to see your chart.' : 'Fewer than two weights in this period.'}</p>`;
  const W = 340, H = 160, L = 40, R = 10, T = 12, B = 24, v = l.map(r => C.weight(r, u));
  let lo = Math.floor(Math.min(...v)), hi = Math.ceil(Math.max(...v)); if (hi - lo < 2) { lo--; hi++; } if ((hi - lo) % 2) hi++;
  const t0 = l[0].ts, t1 = l[l.length - 1].ts, x = t => L + (W - L - R) * (t1 > t0 ? (t - t0) / (t1 - t0) : .5), y = n => T + (H - T - B) * (hi - n) / (hi - lo);
  const pts = l.map((r, i) => ({ x: x(r.ts), y: y(v[i]), text: `${N(v[i], 1)} ${u} (${N(C.weight(r, other(u)), 1)} ${other(u)}) · ${whenR(r.ts)}` })), end = pts[pts.length - 1];
  chart = pts;
  return `<svg id="wc" viewBox="0 0 ${W} ${H}" role="img" aria-label="Weight from ${shortDay(t0)} to ${shortDay(t1)}, ${N(v[0], 1)} to ${N(v[v.length - 1], 1)} ${u}">${[hi, (hi + lo) / 2, lo].map(n => `<line x1="${L}" x2="${W - R}" y1="${y(n)}" y2="${y(n)}" stroke="var(--line)"/><text x="${L - 7}" y="${y(n) + 4}" text-anchor="end">${n}</text>`).join('')}<text x="${L}" y="${H - 6}">${shortDay(t0)}</text><text x="${W - R}" y="${H - 6}" text-anchor="end">${shortDay(t1)}</text><line id="wx" y1="${T}" y2="${H - B}" stroke="var(--dim)" visibility="hidden"/><polyline points="${pts.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ')}" fill="none" stroke="var(--go)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${l.length <= 31 ? pts.slice(0, -1).map(p => `<circle cx="${p.x}" cy="${p.y}" r="2.5" fill="var(--go)"/>`).join('') : ''}<circle id="wp" cx="${end.x}" cy="${end.y}" r="5" fill="var(--go)" stroke="var(--tape)" stroke-width="2"/></svg><div class="n small dim" id="wt" style="margin-top:4px;min-height:20px">Touch the chart to see a reading.</div>`;
}
function chartTouch() {
  const c = $('#wc'); if (!c || !chart) return;
  c.onpointerdown = c.onpointermove = e => {
    const b = c.getBoundingClientRect(), px = (e.clientX - b.left) / b.width * 340, p = chart.reduce((a, q) => Math.abs(q.x - px) < Math.abs(a.x - px) ? q : a);
    $('#wt').textContent = p.text; $('#wp').setAttribute('cx', p.x); $('#wp').setAttribute('cy', p.y);
    const l = $('#wx'); l.setAttribute('x1', p.x); l.setAttribute('x2', p.x); l.setAttribute('visibility', 'visible');
  };
}
function readingForm(r) {
  const local = t => C.key(new Date(t)) + 'T' + hhmm(t), t0 = r ? r.ts : Date.now();
  let u = r && r.w ? r.u : S.settings.wu, kept = r && r.w ? { w: r.w, u: r.u } : null; // the number as typed, so switching units back is exact
  const d = open(`<div class="row sp"><h1>${r ? 'Edit reading' : 'Add reading'}</h1><button class="link" data-a="close">Cancel</button></div><p class="small dim" style="margin:0">Fill in weight, blood pressure or both.</p>
  <div class="row" style="align-items:flex-end;margin-top:12px"><label class="f grow" style="margin:0">Weight<input id="rw" inputmode="decimal" autocomplete="off" value="${kept ? kept.w : ''}"></label><div class="seg" id="ru"><button data-u="kg">kg</button><button data-u="lb">lb</button></div></div><div class="n small dim" id="rc" style="min-height:20px;margin-top:4px"></div>
  <div class="left" style="grid-template-columns:repeat(3,1fr);margin-top:2px;align-items:end"><label class="f" style="margin:0">BP upper<input id="rs" inputmode="numeric" placeholder="120" value="${r && r.sys || ''}"></label><label class="f" style="margin:0">BP lower<input id="rd" inputmode="numeric" placeholder="80" value="${r && r.dia || ''}"></label><label class="f" style="margin:0">Pulse (optional)<input id="rp" inputmode="numeric" value="${r && r.pulse || ''}"></label></div>
  <label class="f">Date and time<input type="datetime-local" id="rt" max="${local(Date.now())}" value="${local(t0)}"></label>
  <button class="big" id="rok" style="margin-top:16px">Save</button>${r ? '<div class="acts" style="margin-bottom:0"><button class="btn bad" id="rx">Delete</button></div>' : ''}`);
  const w = $('#rw', d), draw = () => {
    $$('#ru button', d).forEach(b => { b.classList.toggle('on', b.dataset.u === u); b.setAttribute('aria-pressed', b.dataset.u === u); });
    $('#rc', d).textContent = kept ? `= ${N(C.conv(kept.w, kept.u, other(u)), 1)} ${other(u)}` : '';
  };
  w.oninput = () => { const n = numv('rw'); kept = n > 0 ? { w: n, u } : null; draw(); };
  $('#ru', d).onclick = e => { const v = e.target.dataset.u; if (!v || v === u) return; u = v; if (kept) w.value = C.conv(kept.w, kept.u, u); draw(); };
  draw();
  $('#rok', d).onclick = () => {
    const wv = numv('rw'), a = numv('rs'), b = numv('rd'), p = numv('rp'), at = val('rt'), ts = at === local(t0) ? t0 : new Date(at).getTime(), o = {};
    if ([wv, a, b, p].some(Number.isNaN)) return toast('Enter numbers only.');
    if (wv === null && a === null && b === null && p === null) return toast('Enter a weight or blood pressure.');
    if (wv !== null) { if (!C.okWeight(kept ? kept.w : 0, kept ? kept.u : u)) return toast('Check the weight and whether it is kg or lb.'); o.w = kept.w; o.u = kept.u; }
    if (a !== null || b !== null) { if (a === null || b === null) return toast('Enter both BP numbers.'); if (!C.okBP(a, b)) return toast('Check the BP numbers. The upper one is the larger.'); o.sys = a; o.dia = b; }
    if (p !== null) { if (!C.okPulse(p)) return toast('Check the pulse.'); o.pulse = p; }
    if (!(ts > 0)) return toast('Pick a date and time.');
    if (ts > Date.now() + 6e4) return toast('That time has not happened yet.');
    S.readings = C.byTime(S.readings.filter(x => x !== r).concat(Object.assign({ id: r ? r.id : uid(), ts }, o)));
    S.settings.wu = o.w && !r ? u : S.settings.wu;
    save(); close(); render(); if (!r) $('#view').scrollTop = 0;
  };
  if (r) $('#rx', d).onclick = () => { S.readings = S.readings.filter(x => x !== r); save(); close(); render(); toast('Deleted.', 'Undo', () => { S.readings = C.byTime(S.readings.concat(r)); save(); render(); }); };
}
// Moves a whole meal to another time.
function mealTime(id) {
  const es = dayList(view).filter(e => e.meal === id), a = C.at(es[0]), z = C.at(es[es.length - 1]);
  const d = open(`<h1>Time of this meal</h1><p class="small dim" style="margin:0">Changes every item in the meal. To change one item, tap it instead.</p><input type="time" id="et" value="${onDay(es[0]) ? hhmm(a) : ''}" style="margin:12px 0"><button class="big" id="eg">Save</button>`);
  $('#eg', d).onclick = () => {
    const v = val('et'); if (!v) return toast('Pick a time.');
    if (v === $('#et', d).defaultValue) return close();
    const t = moment(view, v); if (t === null) return toast('That time has not happened yet.');
    const now = Date.now(); es.forEach(e => { e.at = z - a > 3 * 36e5 ? t : Math.min(now, t + C.at(e) - a); });
    save(); close(); render();
  };
}

/* ---------- backup ---------- */
async function sendFile(name, obj, title) {
  const data = JSON.stringify(obj);
  try {
    if (P.Filesystem && P.Share) {
      const { uri } = await P.Filesystem.writeFile({ path: name, data, directory: 'CACHE', encoding: 'utf8' });
      try { await P.Share.share({ title: name, files: [uri], dialogTitle: title }); } catch (e) { if (!/cancel/i.test(e && e.message)) throw e; }
      return;
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name; a.click();
  } catch (e) { toast('Export failed: ' + (e && e.message || 'unknown error')); }
}
const exportIt = () => sendFile('uy-food-log-' + C.key(new Date()) + '.json', S, 'Save your backup');
function shareFoods() {
  if (!S.custom.length && !S.saved.length && !Object.keys(S.edits).length && !Object.keys(S.sizes).length) return toast('Nothing to share yet. Add a food or save a meal first.');
  sendFile('uy-food-log-foods-' + C.key(new Date()) + '.json', C.foodsFile(S), 'Share your foods');
}
function swap(s) { S = s; cur = view = null; save(); theme(); tick(); }
async function importIt(file) {
  let s; try { s = C.load(await file.text()); } catch (e) { return toast('That file is not a UY Food Log file.'); }
  const n = new Set(s.entries.map(e => e.day)).size, pl = (x, w) => `${N(x, 0)} ${w}${x === 1 ? '' : 's'}`;
  const has = `${pl(s.custom.length, 'added food')}, ${pl(s.saved.length, 'saved meal')}` + (s.foodsOnly ? '' : `, ${pl(n, 'logged day')}` + (s.readings.length ? `, ${pl(s.readings.length, 'weight or BP reading')}` : ''));
  const opt = (id, t, d) => `<button class="item" id="${id}"><span class="grow"><b>${t}</b><br><span class="small dim">${d}</span></span></button>`;
  const d = open(`<div class="row sp"><h1>Import file</h1><button class="link" data-a="close">Cancel</button></div><p style="margin:4px 0 12px">In this file: ${has}.</p>
  <div class="group">${opt('im1', 'Merge foods and saved meals', 'Best for a file from someone else. Their log stays out of yours.')}${s.foodsOnly ? '' : opt('im2', 'Merge everything', 'Best for your own data. Also adds the logged days, weight and BP.')}</div>
  ${s.foodsOnly ? '' : `<div class="group">${opt('im3', '<span class="red">Replace everything on this phone</span>', 'Your current log, weight, BP, foods and settings are swapped for the file.')}</div>`}`);
  $('#im1', d).onclick = () => { close(); mergeIn(s, false); };
  if (s.foodsOnly) return;
  $('#im2', d).onclick = () => { close(); mergeIn(s, true); };
  $('#im3', d).onclick = () => { close(); ask('Replace everything with this file?', `What is on this phone now${S.readings.length ? `, including your ${pl(S.readings.length, 'weight or BP reading')},` : ''} will be replaced with ${has}.`, 'Replace', () => { const old = S; swap(s); toast('Backup restored.', 'Undo', () => swap(old)); }, true); };
}
function mergeIn(inc, withLog) {
  const old = S, bal = s => ['k', 'p'].map(w => C.plan(s, cur, w).balance), b0 = bal(old), { state, r } = C.merge(old, inc, FOODS.concat([...new Set(Object.keys(old.edits).concat(Object.keys(inc.edits)))].filter(isDb).map(i => db().by.get(i)).filter(Boolean)), withLog), b1 = bal(state);
  swap(state);
  const line = (a, add, same) => `<div class="set"><span>${a}</span><span class="r"><b>${N(add, 0)} added</b><br><span class="small dim">${N(same, 0)} already here</span></span></div>`;
  const w = (b, u) => b ? `${N(Math.abs(b))}${u} ${b > 0 ? 'over' : 'under'}` : 'zero', v = f => `${N(f.k, 3)} cal, ${N(f.p, 3)}g protein per ${esc(per(f))}`;
  const moved = [[0, 'Calorie', ' cal'], [1, 'Protein', 'g']].filter(x => Math.abs(b0[x[0]] - b1[x[0]]) > 0.05);
  const d = open(`<h1>Merged</h1><div class="card" style="margin-top:10px">${line('Foods', r.foods, r.foodsSame)}${line('Saved meals', r.meals, r.mealsSame)}${withLog ? line(`Log entries${r.days ? `<br><span class="small dim">${N(r.days, 0)} new day${r.days === 1 ? '' : 's'}</span>` : ''}`, r.entries, r.entriesSame) : ''}${r.readings + r.readingsSame ? line('Weight and BP', r.readings, r.readingsSame) : ''}</div>
  ${moved.length ? `<div class="card"><b>Your running balance changed</b>${moved.map(x => `<div class="small">${x[1]}: ${w(b0[x[0]], x[2])} → ${w(b1[x[0]], x[2])}</div>`).join('')}</div>` : ''}
  ${r.differ.length ? `<h2>Different values, yours kept</h2><div class="card">${r.differ.map(f => `<div class="set" style="display:block"><b>${esc(f.name)}</b><div class="small">Yours: ${v(f.mine)}</div><div class="small dim">File: ${v(f.theirs)}</div></div>`).join('')}</div>` : ''}
  <div class="row"><button class="btn grow" id="mu">Undo merge</button><button class="btn go grow" data-a="close">Done</button></div>`);
  $('#mu', d).onclick = () => { close(); swap(old); toast('Merge undone.'); };
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
  toast('Copied.');
}

/* ---------- actions ---------- */
const act = {
  tab: v => { if (v === 'day' && tab === 'day') view = cur; tab = v; render(); },
  go: v => { const d = C.addDays(view, +v); if (d <= cur) { view = d; render(); } },
  see: v => { view = v; tab = 'day'; render(); },
  pickday: () => { const d = open(`<h1>Go to day</h1><input type="date" id="gd" max="${cur}" value="${view}" style="margin:12px 0"><button class="big" id="gg">Go</button>`); $('#gg', d).onclick = () => { const v = val('gd'); if (!C.isKey(v) || v > cur) return toast('Pick today or an earlier day.'); close(); act.see(v); }; },
  close: () => close(), picker, quick: () => quick(),
  pmode: (v, b) => { pmode = v; $$('.chips [data-a=pmode]', layers[layers.length - 1]).forEach(x => x.classList.toggle('on', x === b)); pickList(); },
  food: v => openPad(food(v)), key, addit: addIt,
  lastqty: () => { const u = usage()[pad.f.id]; pad.m = u.m ? { l: u.m.l, g: u.m.g, s: u.m.s } : null; pad.ex = String(u.m ? u.m.n : u.qty); pad.fresh = false; addIt(); },
  size: pickSize, newsize: () => sizeForm(), editsize: () => sizeForm(pad.m),
  edit: v => { const e = S.entries.find(x => x.id === v); if (e.fid === 'quick') return quick(e); openPad({ id: e.fid, name: e.name, unit: e.unit, k: e.k, p: e.p }, e); },
  delentry: v => remove(e => e.id === v, 'Deleted.'),
  del: () => { const id = pad.e.id; close(); act.delentry(id); },
  delmeal: v => { const l = S.entries.filter(e => e.meal === v && e.day === view); ask('Delete this meal?', `${count(l)} will be removed from ${dayPhrase(view)}.`, 'Delete meal', () => remove(e => e.meal === v && e.day === view, 'Meal deleted.'), true); },
  delday: () => { const d = view, l = dayList(d); ask(d === cur ? 'Clear everything logged today?' : 'Clear this whole day?', `${count(l)} will be removed from ${dayPhrase(d)}.` + (d === cur ? '' : ' A day with nothing logged is skipped in your running balance.'), 'Clear day', () => remove(e => e.day === d, 'Day cleared.'), true); },
  moveday: () => { const e = pad.e, d = open(`<h1>Move to another day</h1><input type="date" id="md" max="${cur}" value="${e.day}" style="margin:12px 0"><button class="big" id="mg">Move</button>`); $('#mg', d).onclick = () => { const v = val('md'); if (!C.isKey(v) || v > cur) return toast('Pick today or an earlier day.'); if (v !== e.day) { if (e.at) e.at = C.timeOn(v, hhmm(e.at), S.settings.reset); const l = S.entries.filter(x => x.day === v).pop(); e.meal = l ? l.meal : uid(); e.day = v; } save(); closeAll(); render(); toast('Moved to ' + dayName(v) + '.'); }; },
  finish, savemeal: saveMeal, logmeal: logMeal,
  copy: () => copyText(C.tape(dayList(view))),
  nextday: () => ask('Start the next day now?', 'Your totals go back to zero, and anything you add counts for ' + longDay(C.addDays(cur, 1)) + '. No day is skipped.', 'Start next day', () => { S.manualDay = C.addDays(cur, 1); S.openMeal = null; save(); view = cur; tick(); }),
  undoday: () => { const from = cur, back = C.autoDay(new Date(), S.settings.reset), n = dayList(from).length; ask('Go back to ' + longDay(back) + '?', n ? `The ${n} item${n > 1 ? 's' : ''} logged since then will move back too.` : 'You have not logged anything since.', 'Go back', () => { S.entries.forEach(e => { if (e.day === from) e.day = back; }); const nt = S.targets.find(t => t.from === from); if (nt) { S.targets = S.targets.filter(t => t !== nt); C.setTarget(S, back, nt.k, nt.p); } for (const w of ['k', 'p']) S.clears[w].forEach(c => { if (c.day === from) c.day = back; }); S.manualDay = null; view = cur; save(); tick(); }); },
  cat: v => { foodCat = v; shown = 60; dbShown = 12; const c = $('.chips'), x = c.scrollLeft; render(); $('.chips').scrollLeft = x; },
  newfood: () => foodForm(), editfood: v => foodForm(food(v)),
  reading: v => readingForm(S.readings.find(r => r.id === v)), unit: v => { S.settings.wu = v; save(); render(); }, range: v => { range = +v; render(); }, morebody: () => { bodyN += 60; render(); },
  mealtime: mealTime,
  target, body, usek: v => { setTarget(+v, C.targetFor(S, cur).p); toast(N(+v) + ' cal set as your daily target.'); }, usep: v => { setTarget(C.targetFor(S, cur).k, +v); toast(v + 'g protein set as your daily target.'); },
  clear: v => { const b = C.balance(S, cur, v), u = v === 'k' ? ' cal' : 'g protein'; ask(`Clear the ${v === 'k' ? 'calorie' : 'protein'} balance?`, `You are ${N(Math.abs(b))}${u} ${b > 0 ? 'over' : 'under'}. This sets it to zero from today. Your food history stays.`, 'Clear balance', () => { const c = { day: cur, on: C.key(new Date()), was: b }; S.clears[v].push(c); save(); render(); toast('Balance cleared.', 'Undo', () => { S.clears[v] = S.clears[v].filter(x => x !== c); save(); render(); }); }, true); },
  export: exportIt, sharefoods: shareFoods, online, pickonline: pickOnline, more: () => { shown += 100; dbShown += 40; if ($('#pq')) pickList(); else $('#flist').innerHTML = foodList(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) { $('#toast').className = ''; act[b.dataset.a](b.dataset.v, b); } });
document.addEventListener('input', e => {
  if (e.target.id === 'pq') { pq = e.target.value; shown = 60; dbShown = 12; pickList(); $('#plist').scrollTop = 0; }
  if (e.target.id === 'fq') { foodQ = e.target.value; shown = 60; dbShown = 12; $('#flist').innerHTML = foodList(); }
});
document.addEventListener('change', e => {
  const t = e.target, k = t.dataset.s;
  if (t.id === 'imp' && t.files[0]) { importIt(t.files[0]); t.value = ''; return; }
  if (!k) return;
  if (t.type === 'checkbox') S.settings[k] = t.checked;
  else if (k === 'limitK' || k === 'limitP') { const n = t.value.trim() ? C.calc(t.value) : 0; if (!(n >= 0)) { toast('Enter a number, or leave it blank.'); return render(); } S.settings[k] = n; }
  else if (k === 'reset') { if (!t.value) return render(); S.settings.reset = t.value; }
  else S.settings[k] = t.value;
  save(); theme(); tick(); render();
});
function back() {
  if (layers.length) return close();
  if (tab !== 'day') { tab = 'day'; return render(); }
  if (view !== cur) { view = cur; return render(); }
  if (P.App) P.App.minimizeApp ? P.App.minimizeApp() : P.App.exitApp();
}
if (P.App && P.App.addListener) P.App.addListener('backButton', back);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') return back();
  if (pad && $('#ex') && !/INPUT|SELECT/.test(document.activeElement.tagName)) { const k = e.key === 'Backspace' ? '<' : e.key; if (/^[\d.+*<-]$/.test(k)) key(k); else if (e.key === 'Enter') { e.preventDefault(); if (!$('#ok').disabled) addIt(); } }
});
boot();
