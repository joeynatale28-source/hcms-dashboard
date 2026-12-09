/* Hungary Creek Middle School: UI-only demo. No backend, no real sign-in. Content comes from data.js. */
(() => {
'use strict';
const H = window.HC;
const $ = (s, el = document) => el.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };

/* ---------- Icons ---------- */
const ICON = Object.assign({ 
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  cal: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/>',
  lock: '<rect width="16" height="11" x="4" y="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', }, {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  calc: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8M16 14v4M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M8 18h.01M12 18h.01"/>',
  bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
  flask: '<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5a1 1 0 0 0 .9 1.5h12.8a1 1 0 0 0 .9-1.5L14.2 10.4a2 2 0 0 1-.2-.9V2"/><path d="M8.5 2h7M7 16h10"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
  palette: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  building: '<path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6M9 11h.01M15 11h.01"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  news: '<path d="M4 4h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2z"/><path d="M18 8h2a0 0 0 0 1 0 0v10a2 2 0 0 1-2 2M8 8h6M8 12h6M8 16h4"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  clip: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h9"/>'
});
const ic = (n, cls = '') => `<svg class="svg ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ''}</svg>`;

/* ---------- Dates and times ---------- */
const DAY = 864e5;
const startOfDay = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const isWeekend = d => d.getDay() === 0 || d.getDay() === 6;
const today = () => startOfDay(new Date());
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const dayDiff = (a, b) => Math.round((startOfDay(a) - startOfDay(b)) / DAY);
const NB = s => String(s).replace(/ /g, ' ');
const fmtD = d => NB(d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
const fmtLong = d => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const wd = n => { let d = addDays(today(), n); const step = n < 0 ? -1 : 1; while (isWeekend(d)) d = addDays(d, step); return d; };   /* a weekday near today + n */
const schoolDay = () => { let d = today(); while (isWeekend(d)) d = addDays(d, 1); return d; };
const lastSchoolDay = () => { let d = today(); while (isWeekend(d)) d = addDays(d, -1); return d; };
const ANCHOR = new Date(2026, 11, 7);   /* Monday Dec 7, 2026 is Day 1; weekdays alternate Day 1 / Day 2 (a stand-in for the real rotation) */
function dayNo(d) {
  let n = 0, x = startOfDay(ANCHOR); const t = startOfDay(d), step = t >= x ? 1 : -1;
  while (!sameDay(x, t)) { x = addDays(x, step); if (!isWeekend(x)) n += step; }
  return ((n % 2) + 2) % 2 === 0 ? 1 : 2;
}
const hm = m => { const h = Math.floor(m / 60), mm = m % 60; return { s: `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')}`, ap: h >= 12 ? 'PM' : 'AM' }; };
const tm = m => { const t = hm(m); return NB(`${t.s} ${t.ap}`); };
const rng = ([a, b]) => { const A = hm(a), B = hm(b); return NB(A.ap === B.ap ? `${A.s}–${B.s} ${B.ap}` : `${A.s} ${A.ap}–${B.s} ${B.ap}`); };
const ago = ms => { const h = (Date.now() - ms) / 36e5; return h < 1 ? 'Just now' : h < 24 ? `${Math.floor(h)}h ago` : `${Math.floor(h / 24)}d ago`; };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const clipWords = (s, n) => { if (s.length <= n) return s; const c = s.slice(0, n + 1).replace(/\s+\S*$/, '').replace(/[,;:.\s]+$/, ''); return c + '…'; };

/* ---------- Grades ---------- */
const letter = p => p >= 97 ? 'A+' : p >= 93 ? 'A' : p >= 90 ? 'A−' : p >= 87 ? 'B+' : p >= 83 ? 'B' : p >= 80 ? 'B−' : p >= 77 ? 'C+' : p >= 73 ? 'C' : p >= 70 ? 'C−' : 'D';
const POINTS = { 'A+': 4, 'A': 4, 'A−': 3.7, 'B+': 3.3, 'B': 3, 'B−': 2.7, 'C+': 2.3, 'C': 2, 'C−': 1.7, 'D': 1 };
const GOOD = 'var(--good)', WARN = 'var(--warn)', BAD = 'var(--bad)';
const bandColor = l => l[0] === 'A' ? GOOD : l[0] === 'B' ? WARN : BAD;
const CLS = Object.fromEntries(H.classes.map(c => [c.k, c]));
const period = c => (c.day - 1) * 4 + c.slot;
const gpa = () => (H.classes.reduce((s, c) => s + POINTS[letter(c.pct)], 0) / H.classes.length).toFixed(2);

/* ---------- State ---------- */
const ROLES = ['Student', 'Teacher', 'Counselor', 'Admin', 'Central Office', 'Parent'];
const ROLE_LABEL = { Admin: 'Admin/Principal' };
const ROLE_ICON = { Student: 'book', Teacher: 'pen', Counselor: 'chat', Admin: 'building', 'Central Office': 'globe', Parent: 'users' };
const NAV = {
  Student: [['today', 'Today', 'sun'], ['classes', 'Classes', 'book'], ['messages', 'Messages', 'mail'], ['grades', 'Grades', 'chart'], ['courses', 'Course sign-up', 'cap'], ['calendar', 'Calendar', 'cal']],
  Teacher: [['overview', 'Overview', 'sun'], ['calendar', 'Calendar', 'cal']],
  Counselor: [['desk', 'Follow-ups', 'inbox'], ['calendar', 'Calendar', 'cal']],
  Admin: [['overview', 'School overview', 'chart'], ['calendar', 'Calendar', 'cal']],
  'Central Office': [['overview', 'District overview', 'building'], ['calendar', 'Calendar', 'cal']],
  Parent: [['life', 'School life', 'users'], ['calendar', 'Calendar', 'cal']]
};
const SRC = { Teacher: '#6B9AF0', 'Henrico district': '#4DBDB3', School: '#A3A3A3' };
const NOTIF = {
  Student: [['ann', 'Announcements', 'Teachers and the district.'], ['msg', 'Messages', 'New messages from teachers.'], ['due', 'Due dates', 'A reminder the day before work is due.']],
  Teacher: [['late', 'Late work', 'When a student finishes missing work.'], ['ann', 'Announcements', 'School and district posts.']],
  Counselor: [['fu', 'Follow-ups', 'When a follow-up is due.'], ['mt', 'Meetings', 'A reminder before each meeting.']],
  Admin: [['att', 'Attendance report', 'A daily summary.'], ['ann', 'Announcements', 'School and district posts.']],
  'Central Office': [['att', 'District report', 'A daily attendance summary.'], ['ann', 'Announcements', 'District posts.']],
  Parent: [['miss', 'Missing work', 'When something is marked missing.'], ['form', 'Forms to sign', 'When a makeup form is ready.'], ['ann', 'Announcements', 'Teachers, the school and the district.']]
};

const S = {
  screen: 'login', role: 'Student', pick: 'Student', sec: 'today', theme: lsGet('hc_theme') || 'dark',
  drawer: false, dlg: null, settings: null,
  miss: H.missing.map(m => ({ ...m, status: 'missing', due: wd(m.off) })),
  soon: H.dueSoon.map(d => ({ ...d, due: wd(d.off) })),
  ann: H.announcements.map(a => ({ ...a, at: Date.now() - a.h * 36e5 })),
  events: H.events.map(e => ({ ...e, d: new Date(e.date[0], e.date[1] - 1, e.date[2]) })),
  inbox: H.inbox.map(m => ({ ...m, at: Date.now() - m.h * 36e5, replies: [] })),
  sent: H.sent.map(m => ({ ...m, at: Date.now() - m.h * 36e5 })),
  queue: H.queue.map(q => ({ ...q, cls: 'alg', due: wd(q.off) })),
  follow: H.followups.map(f => ({ ...f, due: wd(f.off) })),
  forms: H.missing.map(m => ({ id: 'f' + m.id, miss: m.id, signed: false })),
  notif: {}, annAll: false, folder: 'inbox', msg: 'i1', reading: false, draft: {},
  req: {}, els: [], reqSent: false, calOff: 0
};
let uidN = 100;
const uid = p => p + (++uidN);
const person = () => H.people[S.role];
const roleName = r => ROLE_LABEL[r] || r;
const missingOpen = () => S.miss.filter(m => m.status === 'missing');

/* ---------- Small components ---------- */
const initials = n => { const w = n.replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s*/, '').split(/\s+/).filter(Boolean); return ((w[0] || '')[0] || '') + (w.length > 1 ? w[w.length - 1][0] : ''); };
const av = (n, cls = '') => `<span class="av ${cls}" aria-hidden="true">${esc(initials(n))}</span>`;
const cdot = c => `<span class="cdot" style="--c:${c.color}"><i></i>${esc(c.name)}</span>`;
const tile = (c, cls = '') => `<span class="tile ${cls}" style="--c:${c.color}">${ic(c.icon)}</span>`;
const tag = (label, color, lo = '') => `<span class="tag ${lo}" style="--c:${color}"><i></i>${esc(label)}</span>`;
const srcTag = s => tag(s, SRC[s] || '#A3A3A3');
const gbar = (p, l) => `<div class="gb" role="img" aria-label="${p} percent"><i style="--p:${p}%;--bc:${bandColor(l)}"></i></div>`;
const ph = (title, sub, action = '') => `<div class="ph"><div><h1>${title}</h1><div class="sub">${sub}</div></div>${action}</div>`;
const card = (title, body, opt = {}) => `<section class="card ${opt.cls || ''}">${title ? `<div class="ch"><h2>${title}</h2>${opt.count != null ? `<span class="count">${opt.count}</span>` : ''}${opt.hint ? `<span class="hint">${opt.hint}</span>` : ''}</div>` : ''}<div class="cb ${opt.pad ? 'pad' : ''}">${body}</div></section>`;
const empty = (icon, title, text) => `<div class="empty"><div><div class="ill">${ic(icon)}</div><h3>${title}</h3><p>${text}</p></div></div>`;
const dueText = d => { const n = dayDiff(d, today()); return n < 0 ? `${plural(-n, 'day')} overdue` : n === 0 ? 'Due today' : n === 1 ? 'Tomorrow' : `In ${n} days`; };
const lateText = d => { const n = dayDiff(today(), d); return plural(Math.max(n, 0), 'day') + ' late'; };
const foot = () => `<footer class="foot"><b>${esc(H.school.name)}</b><span class="nw">${esc(H.school.address)}</span> · <span class="nw">${esc(H.school.mascot)}</span> · <span class="nw">${esc(H.school.hours)}</span> · <span class="nw">Half-day dismissal ${esc(H.school.halfDay)}</span><br>${esc(H.school.motto)}</footer>`;
const logo = () => `<span class="logo" aria-hidden="true"><svg viewBox="0 0 24 24"><ellipse cx="6" cy="11" rx="2" ry="2.5"/><ellipse cx="10" cy="6.6" rx="2" ry="2.6"/><ellipse cx="14" cy="6.6" rx="2" ry="2.6"/><ellipse cx="18" cy="11" rx="2" ry="2.5"/><path d="M12 12c-3.2 0-5.7 2.9-5.7 5.3 0 1.7 1.3 2.4 2.8 2.4 1.1 0 1.8-.5 2.9-.5s1.8.5 2.9.5c1.5 0 2.8-.7 2.8-2.4 0-2.4-2.5-5.3-5.7-5.3z"/></svg></span>`;

/* ---------- Announcements ---------- */
const sortedAnn = () => [...S.ann].sort((a, b) => b.at - a.at);
const annItem = a => `<article class="an"><div class="meta">${srcTag(a.source)}<span>${esc(a.author)} · ${ago(a.at)}</span></div><h3>${esc(a.title)}</h3><p>${esc(a.body)}</p></article>`;
function annCard(list, title = 'Announcements', limit = 4) {
  const shown = S.annAll ? list : list.slice(0, limit);
  const more = list.length > limit ? `<div class="more"><button class="btn sm out" data-act="annall">${S.annAll ? 'Show fewer' : `Show all ${list.length}`}</button></div>` : '';
  return card(title, list.length ? shown.map(annItem).join('') + more : empty('mail', 'No announcements', 'New posts show up here.'), { count: list.length });
}

/* ---------- Student: Today ---------- */
function todayView() {
  const t = today(), sd = schoolDay(), isToday = sameDay(t, sd), dn = dayNo(sd);
  const hr = new Date().getHours();
  const hello = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
  const meets = dn === 1 ? 'periods 1–4 meet; periods 5–8 do not meet' : 'periods 5–8 meet; periods 1–4 do not meet';
  const sub = isToday ? `${fmtLong(t)} · Day ${dn} — ${meets.replace('meet;', 'meet today;')}` : `No school today · Next school day is ${fmtLong(sd)} · Day ${dn} — ${meets}`;
  const nowM = new Date().getHours() * 60 + new Date().getMinutes();
  const inHours = isToday && nowM >= H.bell.arrival[0] && nowM < H.bell.slots[3][1];
  const rows = [{ name: 'Arrival / Drop Off', sub: 'Doors open for students', r: H.bell.arrival }, { name: 'Advisory', sub: `${H.advisory.teacher} · ${H.advisory.room}`, r: H.bell.advisory }]
    .concat(H.classes.filter(c => c.day === dn).sort((a, b) => a.slot - b.slot).map(c => ({ c, name: c.name, sub: `Period ${period(c)} · ${c.teacher} · ${c.room}`, r: H.bell.slots[c.slot - 1], note: H.bell.notes[c.slot] })));
  const cur = inHours ? rows.findIndex(r => nowM >= r.r[0] && nowM < r.r[1]) : -1;
  const nextIdx = inHours && cur < 0 ? rows.findIndex(r => r.r[0] > nowM) : -1;
  const markAt = cur >= 0 ? cur : nextIdx;
  const sched = rows.map((r, i) => (i === markAt ? `<div class="nowline">Now · ${tm(nowM)}</div>` : '') +
    `<div class="blk ${i === cur ? 'now' : ''}" style="${r.c ? `--c:${r.c.color}` : ''}" ${i === cur ? 'aria-current="time"' : ''}><div class="tm">${rng(r.r)}</div><span class="rib"></span><div class="bt"><div class="t">${esc(r.name)}</div><div class="s">${esc(r.sub)}</div>${r.note ? `<div class="s">${esc(r.note)}</div>` : ''}</div></div>`).join('');
  return `${ph(`${hello}, Joey`, esc(sub))}
  <div class="grid g75 rev">
    <div class="col">${card(isToday ? 'Today’s schedule' : 'Next school day', sched, { hint: `Day ${dn}` })}${annCard(sortedAnn().filter(a => a.source !== 'School'))}</div>
    <div class="col">${missingCard(true)}${soonCard()}</div>
  </div>`;
}
function missingCard(canFinish) {
  const items = S.miss.filter(m => m.status !== 'accepted');
  const rows = items.map(m => { const c = CLS[m.cls];
    return `<div class="li"><div class="main-c"><div class="t">${esc(m.title)}</div><div class="s">${cdot(c)} · Due ${fmtD(m.due)} · <span class="late nw">${dueText(m.due)}</span></div></div>${m.status === 'sent' ? `<span class="pill">Sent for review</span>` : canFinish ? `<button class="btn sm out" data-act="finish" data-id="${m.id}" data-fk="finish-${m.id}">I finished this</button>` : ''}</div>`; }).join('');
  return card('Missing work', items.length ? rows : empty('check', 'Nothing missing', 'Everything due so far is in.'), { count: missingOpen().length });
}
function soonCard() {
  const lo = today(), hi = addDays(lo, 7);
  const items = S.soon.filter(d => d.due >= lo && d.due <= hi).sort((a, b) => a.due - b.due);
  const rows = items.map(d => `<div class="li"><div class="main-c"><div class="t">${esc(d.title)}</div><div class="s">${cdot(CLS[d.cls])} · ${fmtD(d.due)}</div></div><span class="s nw">${dueText(d.due)}</span></div>`).join('');
  return card('Due in the next 7 days', items.length ? rows : empty('check', 'Nothing due soon', 'No work is due in the next 7 days.'), { count: items.length });
}

/* ---------- Student: Classes ---------- */
function classesView() {
  const cards = H.classes.map(c => {
    const l = letter(c.pct), miss = S.miss.find(m => m.cls === c.k && m.status !== 'accepted');
    const nxt = S.soon.filter(d => d.cls === c.k && d.due >= today()).sort((a, b) => a.due - b.due)[0];
    const foot = miss ? `<span class="late">${miss.status === 'sent' ? 'Sent for review' : 'Missing'}</span> · <b>${esc(miss.title)}</b>${miss.status === 'missing' ? ` · <span class="nw">${dueText(miss.due)}</span>` : ''}`
      : nxt ? `Next due · <b>${esc(nxt.title)}</b> · ${fmtD(nxt.due)}` : 'Nothing due in the next 7 days.';
    return `<article class="card cc"><div class="hd">${tile(c)}<div><div class="t">${esc(c.name)}</div><div class="s">${esc(c.teacher)} · ${esc(c.room)}</div></div></div>
      <div class="when"><span class="pill">Day ${c.day} · Period ${period(c)}</span><span class="pill">${rng(H.bell.slots[c.slot - 1])}</span></div>
      <div class="gr"><span class="l">${l}</span>${gbar(c.pct, l)}<span class="p">${c.pct}%</span></div>
      <div class="nx">${foot}</div></article>`;
  }).join('');
  const a = H.advisory;
  const adv = `<article class="card cc"><div class="hd"><span class="tile plain">${ic('users')}</span><div><div class="t">${a.name}</div><div class="s">${esc(a.teacher)} · ${esc(a.room)}</div></div></div>
    <div class="when"><span class="pill">Days 1 and 2</span><span class="pill">${rng(H.bell.advisory)}</span></div>
    <div class="s" style="margin:0">Check-in, announcements and planning with your advisor. Advisory is not graded.</div>
    <div class="nx">Meets every school day, before first period.</div></article>`;
  return `${ph('Classes', 'Your eight classes and advisory.')}<div class="grid g3" style="align-items:stretch">${cards}${adv}</div>`;
}

/* ---------- Student: Messages ---------- */
const msgList = () => S.folder === 'inbox' ? S.inbox : S.sent;
function messagesView() {
  const list = [...msgList()].sort((a, b) => b.at - a.at);
  if (!list.find(m => m.id === S.msg)) S.msg = list[0] ? list[0].id : null;
  const unread = S.inbox.filter(m => m.unread).length;
  const rows = list.map(m => { const name = S.folder === 'inbox' ? m.from : m.to;
    return `<button class="mrow ${m.id === S.msg ? 'sel' : ''} ${m.unread ? 'unread' : ''}" data-act="openmsg" data-id="${m.id}" data-fk="msg-${m.id}">${m.unread ? '<span class="udot" aria-label="Unread"></span>' : ''}${av(name)}<div><div class="fr">${S.folder === 'sent' ? 'To: ' : ''}${esc(name)}</div><div class="sj">${esc(m.subject)}</div><div class="pv">${esc(m.preview)}</div></div><span class="tt">${ago(m.at)}</span></button>`; }).join('');
  const m = list.find(x => x.id === S.msg);
  const c = m && m.cls ? CLS[m.cls] : null;
  const who = m ? (S.folder === 'inbox' ? m.from : m.to) : '';
  const read = m ? `<div class="mscroll"><div class="minner">
      <div class="mhead"><button class="icon-btn bare mback" data-act="mback" aria-label="Back to messages">${ic('left')}</button>${av(who, 's44')}<div class="who"><div class="nm">${esc(who)}</div><div class="ad">${c ? `${cdot(c)} · ${esc(c.room)}` : `Advisory · ${esc(H.advisory.room)}`}</div></div><span class="wh">${ago(m.at)}</span></div>
      <h2 class="msub">${esc(m.subject)}</h2>
      <div class="mbody">${m.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      ${(m.replies || []).map(r => `<div class="mrep"><div class="rh">You · ${ago(r.at)}</div><div class="mbody"><p>${esc(r.text)}</p></div></div>`).join('')}
    </div></div>
    ${S.folder === 'inbox' ? `<div class="reply"><div class="rb"><textarea class="inp" id="reply" placeholder="Write a reply to ${esc(who)}" aria-label="Reply">${esc(S.draft[m.id] || '')}</textarea><div class="ra"><span>Replies are saved in Sent.</span><button class="btn pri" data-act="reply" data-id="${m.id}">${ic('send', 'sm')}Send reply</button></div></div></div>` : ''}`
    : empty('mail', 'No message selected', 'Choose a message from the list.');
  return `${ph('Messages', `${unread ? plural(unread, 'unread message') : 'No unread messages'} · ${S.inbox.length} in inbox · ${S.sent.length} sent`, `<button class="btn pri" data-act="compose">${ic('plus', 'sm')}New message</button>`)}
  <div class="card mail ${S.reading ? 'reading' : ''}">
    <div class="mlist"><div class="mh"><div class="seg" role="tablist"><button role="tab" class="${S.folder === 'inbox' ? 'on' : ''}" data-act="folder" data-v="inbox">Inbox <span class="count">${S.inbox.length}</span></button><button role="tab" class="${S.folder === 'sent' ? 'on' : ''}" data-act="folder" data-v="sent">Sent <span class="count">${S.sent.length}</span></button></div></div>
    <div class="mrows">${rows || empty('mail', 'Nothing here yet', 'Messages you send show up here.')}</div></div>
    <div class="mread">${read}</div>
  </div>`;
}

/* ---------- Student: Grades ---------- */
function gradesView() {
  const n = missingOpen().length;
  const rows = H.classes.map(c => {
    const l = letter(c.pct);
    const miss = S.miss.filter(m => m.cls === c.k && m.status !== 'accepted').map(m => `<div class="asg"><span>${esc(m.title)}</span><span class="sc late">${m.status === 'sent' ? 'Sent for review' : 'Missing'}</span></div>`).join('');
    const done = (H.graded[c.k] || []).map(([t, d, sc]) => `<div class="asg"><span>${esc(t)}</span><span class="sc">${sc}</span></div>`).join('');
    return `<div class="grc"><div class="gl"><div class="hd" style="display:flex;gap:12px;align-items:center;margin-bottom:14px">${tile(c)}<div><div class="t">${esc(c.name)}</div><div class="s">${esc(c.teacher)}</div></div></div><div class="gr"><span class="l">${l}</span>${gbar(c.pct, l)}<span class="p">${c.pct}%</span></div></div><div class="asgs">${miss}${done}</div></div>`;
  }).join('');
  return `${ph('Grades', `GPA ${gpa()} · ${n} missing`)}${card('All classes', rows)}`;
}

/* ---------- Student: Course sign-up ---------- */
const seat = c => { const low = c.left <= 5; return `<div class="seat ${low ? 'low' : ''}"><div class="tx2"><span>${c.left} of ${c.of} seats left</span>${low ? '<span class="few">Few seats left</span>' : ''}</div><div class="gb" role="img" aria-label="${c.left} of ${c.of} seats left"><i style="--p:${Math.round(c.left / c.of * 100)}%"></i></div></div>`; };
function coursesView() {
  const reqOk = H.courses.required.every(g => S.req[g.subject]);
  const n = S.els.length, ok = reqOk && n >= 1 && n <= 3;
  const chosenReq = H.courses.required.filter(g => S.req[g.subject]).length;
  if (S.reqSent) {
    const all = [...H.courses.required.flatMap(g => g.opts), ...H.courses.electives];
    const picked = [...H.courses.required.map(g => S.req[g.subject]), ...S.els].map(id => all.find(c => c.id === id));
    return `${ph('Course sign-up', 'Your request is with the counseling office.')}
    ${card('Request sent', picked.map(c => `<div class="li"><span class="tile plain">${ic(c.icon)}</span><div class="main-c"><div class="t">${esc(c.name)}</div><div class="s">${c.credit.toFixed(1)} credit</div></div></div>`).join('') + `<div class="li"><div class="main-c s">A counselor confirms your schedule and replies in Messages.</div><button class="btn sm out" data-act="reqedit">Change request</button></div>`, { count: picked.length })}`;
  }
  const opt = (c, subj, kind) => { const on = kind === 'r' ? S.req[subj] === c.id : S.els.includes(c.id);
    return `<button class="opt" role="${kind === 'r' ? 'radio' : 'checkbox'}" aria-checked="${on}" data-act="pick" data-kind="${kind}" data-subj="${esc(subj || '')}" data-id="${c.id}" data-fk="pick-${c.id}"><div class="hd"><span class="tile plain">${ic(c.icon)}</span><div><div class="t">${esc(c.name)}</div><div class="s">${esc(subj || 'Elective')} · ${c.credit.toFixed(1)} credit</div></div><span class="ind ${kind}">${ic('check')}</span></div><div class="tx">${esc(c.text)}</div>${seat(c)}</button>`; };
  const how = `<section class="card how"><div class="ch"><h2>How it works</h2></div><div class="cb"><ol><li>Choose one course in each required subject.</li><li>Choose one to three electives.</li><li>Send your request. A counselor confirms your schedule.</li></ol></div></section>`;
  const status = `${chosenReq} of ${H.courses.required.length} required · ${plural(n, 'elective')} chosen`;
  return `${ph('Course sign-up', `Pick your courses for next year. ${status}.`, `<button class="btn pri" data-act="sendreq" ${ok ? '' : 'disabled'} title="${ok ? '' : 'Choose every required subject and one to three electives'}">Send request</button>`)}
  <div class="sechead"><h2>Required courses</h2><span>One per subject</span></div>
  <div class="opts">${H.courses.required.flatMap(g => g.opts.map(c => opt(c, g.subject, 'r'))).join('')}${how}</div>
  <div class="sechead"><h2>Electives</h2><span>Choose 1 to 3 · ${n} chosen</span></div>
  <div class="opts">${H.courses.electives.map(c => opt(c, '', 'c')).join('')}</div>`;
}

/* ---------- Calendar ---------- */
function calendarView(canEdit) {
  const base = new Date(today().getFullYear(), today().getMonth() + S.calOff, 1);
  const y = base.getFullYear(), mo = base.getMonth(), dim = new Date(y, mo + 1, 0).getDate();
  const lead = base.getDay(), weeks = Math.ceil((lead + dim) / 7), t = today();
  const evOn = d => S.events.filter(e => sameDay(e.d, d)).sort((a, b) => a.title.localeCompare(b.title));
  let w = '';
  for (let r = 0; r < weeks; r++) {
    w += '<div class="week" role="row">';
    for (let c = 0; c < 7; c++) {
      const d = new Date(y, mo, r * 7 + c - lead + 1), inM = d.getMonth() === mo, es = inM ? evOn(d) : [];
      const chips = es.map(e => { const ty = H.eventTypes[e.type]; return canEdit ? `<button class="ev lo" style="--c:${ty[1]}" data-act="evedit" data-id="${e.id}" aria-label="${esc(e.title)}, ${ty[0]}. Edit">${esc(e.title)}</button>` : `<span class="ev lo" style="--c:${ty[1]}" title="${ty[0]}">${esc(e.title)}</span>`; }).join('');
      w += `<div class="day ${inM ? '' : 'out'} ${sameDay(d, t) ? 'today' : ''}" role="cell"><span class="dn" ${sameDay(d, t) ? 'aria-label="Today"' : ''}>${d.getDate()}</span><div class="evs">${chips}</div><div class="evdots">${es.map(e => `<i style="--c:${H.eventTypes[e.type][1]}"></i>`).join('')}</div></div>`;
    }
    w += '</div>';
  }
  const month = S.events.filter(e => e.d.getFullYear() === y && e.d.getMonth() === mo).sort((a, b) => a.d - b.d);
  const list = month.length ? month.map(e => { const ty = H.eventTypes[e.type];
    return `<div class="li"><span class="dategap">${fmtD(e.d)}</span><div class="main-c t">${esc(e.title)}</div>${tag(ty[0], ty[1], 'lo')}${canEdit ? `<button class="icon-btn bare" data-act="evedit" data-id="${e.id}" aria-label="Edit ${esc(e.title)}">${ic('edit', 'sm')}</button>` : ''}</div>`; }).join('')
    : empty('cal', 'No events this month', canEdit ? 'Add one with the button above.' : 'Nothing is scheduled.');
  const legend = Object.values(H.eventTypes).map(([n, c]) => `<span style="--c:${c}"><i></i>${n}</span>`).join('');
  const title = canEdit ? 'Calendar' : 'Calendar';
  return `${ph(title, canEdit ? 'Add and edit school events. Students and families see them right away.' : 'School events, half days and testing.', canEdit ? `<button class="btn pri" data-act="evnew">${ic('plus', 'sm')}Add event</button>` : '')}
  <div class="col"><section class="card cal"><div class="toolbar"><h2>${base.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h2><div class="legend">${legend}</div>
    <button class="icon-btn" data-act="calprev" aria-label="Previous month">${ic('left')}</button><button class="btn" data-act="caltoday">Today</button><button class="icon-btn" data-act="calnext" aria-label="Next month">${ic('right')}</button></div>
    <div class="dow" role="row">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<div role="columnheader">${d}</div>`).join('')}</div><div class="weeks" role="grid">${w}</div></section>
  ${card('This month', list, { count: month.length })}</div>`;
}

/* ---------- Teacher ---------- */
function teacherView() {
  const sd = schoolDay(), dn = dayNo(sd), isToday = sameDay(today(), sd), counts = H.teacherSections[dn];
  const cls = CLS.alg;
  const rows = counts.map((n, i) => `<div class="li"><span class="cdot" style="--c:${cls.color}"><i></i></span><div class="main-c"><div class="t">${esc(cls.name)} · Period ${(dn - 1) * 4 + i + 1}</div><div class="s">${rng(H.bell.slots[i])} · ${esc(cls.room)}</div></div><span class="s nw">${n} students</span></div>`).join('');
  const queue = S.queue.map(q => `<div class="li" style="align-items:flex-start">${av(q.who, 's40')}<div class="main-c"><div class="t">${esc(q.title)}</div><div class="s">${esc(q.who)} · <span class="late nw">${lateText(q.due)}</span> · Due ${fmtD(q.due)}</div><div style="margin-top:8px"><button class="btn sm out" data-act="accept" data-id="${q.id}" data-fk="acc-${q.id}">${ic('check', 'xs')}Accept — mark as graded</button></div></div></div>`).join('');
  const mine = sortedAnn().filter(a => a.author === person().name);
  return `${ph(isToday ? 'Your classes today' : 'Your classes next school day', `${esc(person().name)} · Algebra I · Day ${dn} — periods ${dn === 1 ? '1–4' : '5–8'}`, `<button class="btn pri" data-act="announce">${ic('plus', 'sm')}New announcement</button>`)}
  <div class="grid g75">
    <div class="col">${card(isToday ? 'Classes today' : 'Classes next school day', rows, { count: counts.length })}
      ${card('Your announcements', mine.length ? mine.map(annItem).join('') : empty('mail', 'No announcements yet', 'Use New announcement to post one.'), { count: mine.length })}</div>
    <div class="col">${card('Grading queue', S.queue.length ? queue : empty('check', 'All caught up', 'Late work waiting to be graded shows up here.'), { count: S.queue.length })}
      ${card('Quick actions', `<button class="li nv-row" data-act="evnew" style="width:100%">${ic('plus')}<span class="main-c t">Add a calendar event</span>${ic('right', 'sm')}</button><button class="li nv-row" data-act="nav" data-v="calendar" style="width:100%">${ic('cal')}<span class="main-c t">Open the calendar</span>${ic('right', 'sm')}</button>`)}</div>
  </div>`;
}

/* ---------- Counselor ---------- */
function counselorView() {
  const open = S.follow.filter(f => f.status !== 'Done'), done = S.follow.filter(f => f.status === 'Done');
  const stColor = { Open: '#6B9AF0', 'In progress': '#D97706', Done: '#34B26B' };
  const q = [...open, ...done].map(f => `<div class="li" style="align-items:flex-start">${av(f.who, 's40')}<div class="main-c"><div class="t">${esc(f.who)} <span class="s nw">· Grade ${f.grade}</span></div><div class="s">${esc(f.reason)}</div><div class="s">${f.status === 'Done' ? 'Completed' : `Follow up by ${fmtD(f.due)}`}</div></div><div style="display:grid;gap:8px;justify-items:end">${tag(f.status, stColor[f.status])}${f.status !== 'Done' ? `<button class="btn sm out" data-act="fudone" data-id="${f.id}">Mark done</button>` : ''}</div></div>`).join('');
  const sd = schoolDay(), isToday = sameDay(today(), sd);
  const meets = H.meetings.map(m => `<div class="li"><span class="dategap" style="width:76px">${tm(m.at)}</span><div class="main-c"><div class="t">${esc(m.who)}</div><div class="s">${esc(m.topic)}</div></div></div>`).join('');
  const refs = H.referrals.map(r => `<div class="li"><div class="main-c"><div class="t">${esc(r.who)}</div><div class="s">${esc(r.what)} · from ${esc(r.from)}</div></div>${tag(r.status, r.status === 'Open' ? '#6B9AF0' : '#7C3AED')}</div>`).join('');
  return `${ph('Follow-ups', `${esc(person().name)} · ${plural(open.length, 'student')} waiting on a follow-up`)}
  <div class="grid g75"><div class="col">${card('Follow-up queue', q, { count: S.follow.length })}</div>
    <div class="col">${card(isToday ? 'Today’s meetings' : `${sd.toLocaleDateString('en-US', { weekday: 'long' })}’s meetings`, meets, { count: H.meetings.length })}${card('Open referrals', refs, { count: H.referrals.length })}</div></div>`;
}

/* ---------- Admin and Central Office ---------- */
const lastDays = () => { const out = []; let d = lastSchoolDay(); while (out.length < 5) { if (!isWeekend(d)) out.unshift(d); d = addDays(d, -1); } return out; };
const wavg = () => H.schools.reduce((s, x) => s + x.att * x.students, 0) / H.schools.reduce((s, x) => s + x.students, 0);
const fmtN = n => n.toLocaleString('en-US');
function adminView() {
  const students = H.schools[0].students, att = H.attendance[4], absent = H.byGrade.reduce((s, g) => s + g.absent, 0);
  const days = lastDays(), latestIsToday = sameDay(days[4], today());
  const school = sortedAnn().filter(a => a.source === 'School');
  const stats = `<div class="stats"><div class="stat"><b>${fmtN(students)}</b><span>Students enrolled</span></div><div class="stat"><b>${att.toFixed(1)}%</b><span>${latestIsToday ? 'Attendance today' : 'Attendance, last school day'}</span></div><div class="stat"><b>${absent}</b><span>${latestIsToday ? 'Absent today' : 'Absent, last school day'}</span></div><div class="stat"><b>${H.missingSchool}</b><span>Missing assignments</span></div></div>`;
  const yt = [[90, 0], [92.5, 25], [95, 50], [97.5, 75], [100, 100]];
  const chart = `<div class="chartwrap"><div class="chart"><div class="yax">${yt.map(([v, p]) => `<span style="bottom:${p}%">${v}%</span>`).join('')}</div><div class="plot">${yt.map(([, p]) => `<div class="gl" style="bottom:${p}%"></div>`).join('')}<div class="bars">${H.attendance.map((v, i) => `<div class="bcol ${i === 4 ? 'last' : ''}" style="--h:${(v - 90) / 10 * 100}%"><div class="bv">${v.toFixed(1)}%</div><div class="bar"></div></div>`).join('')}</div></div></div>
    <div class="xax"><span></span><div class="xlab">${days.map((d, i) => `<div>${d.toLocaleDateString('en-US', { weekday: 'short' })}<small>${NB(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))}</small>${i === 4 && latestIsToday ? '<em>Today</em>' : ''}</div>`).join('')}</div></div></div><div class="chartnote">Percent of students present. The scale starts at 90%.</div>`;
  const grades = `<table class="tbl"><thead><tr><th>Grade</th><th class="n">Students</th><th class="n">Absent</th><th class="n">Present</th></tr></thead><tbody>${H.byGrade.map(g => `<tr><td>Grade ${g.grade}</td><td class="n">${g.students}</td><td class="n">${g.absent}</td><td class="n">${((g.students - g.absent) / g.students * 100).toFixed(1)}%</td></tr>`).join('')}</tbody></table>`;
  return `${ph('School overview', `${esc(H.school.name)} · Principal ${esc(H.school.principal)}`, `<button class="btn pri" data-act="announce">${ic('plus', 'sm')}New announcement</button>`)}
  <div class="col">${card('', stats).replace('class="cb "', 'class="cb" style="padding:0"')}
  ${card('Attendance, last 5 school days', chart)}
  <div class="grid g57"><div class="col">${card('Attendance by grade', grades, { hint: latestIsToday ? 'Today' : 'Last school day' })}</div>
    <div class="col">${card('Recent announcements', school.length ? school.map(annItem).join('') : empty('mail', 'No announcements yet', 'Use New announcement to post one.'), { count: school.length })}</div></div></div>`;
}
function centralView() {
  const total = H.schools.reduce((s, x) => s + x.students, 0), w = wavg(), dist = sortedAnn().filter(a => a.source === 'Henrico district');
  const stats = `<div class="stats" style="--n:3"><div class="stat"><b>${fmtN(total)}</b><span>Students enrolled</span></div><div class="stat"><b>${H.schools.length}</b><span>Schools</span></div><div class="stat"><b>${w.toFixed(1)}%</b><span>Attendance today, weighted by enrolment</span></div></div>`;
  const tbl = `<table class="tbl"><thead><tr><th>School</th><th>Level</th><th class="n">Students</th><th class="n">Attendance</th></tr></thead><tbody>${H.schools.map(s => `<tr><td>${esc(s.name)}</td><td>${s.type}</td><td class="n">${fmtN(s.students)}</td><td class="n">${s.att.toFixed(1)}%</td></tr>`).join('')}</tbody></table>`;
  return `${ph('District overview', `${esc(person().name)} · ${esc(person().title || person().line)}`, `<button class="btn pri" data-act="announce">${ic('plus', 'sm')}New announcement</button>`)}
  <div class="col">${card('', stats).replace('class="cb "', 'class="cb" style="padding:0"')}
  <div class="grid g75"><div class="col">${card('Schools', tbl, { count: H.schools.length })}</div>
    <div class="col">${card('District announcements', dist.length ? dist.map(annItem).join('') : empty('mail', 'No announcements yet', 'Use New announcement to post one.'), { count: dist.length })}</div></div></div>`;
}

/* ---------- Parent ---------- */
function parentView() {
  const grades = H.classes.map(c => { const l = letter(c.pct);
    return `<div class="grow">${tile(c)}<div class="main-c"><div class="t">${esc(c.name)}</div><div class="s">${esc(c.teacher)}</div></div><span class="l">${l}</span>${gbar(c.pct, l)}<span class="p">${c.pct}%</span></div>`; }).join('');
  const forms = S.forms.map(f => { const m = S.miss.find(x => x.id === f.miss), c = CLS[m.cls];
    return `<div class="li"><div class="main-c"><div class="t">Makeup plan — ${esc(c.name)}</div><div class="s">${esc(m.title)}</div></div>${f.signed ? `<span class="pill">Signed</span>` : `<button class="btn sm out" data-act="sign" data-id="${f.id}">Sign form</button>`}</div>`; }).join('');
  const unsigned = S.forms.filter(f => !f.signed).length;
  return `${ph('Joey Natale’s school life', `Grade 7 · ${esc(H.school.name)}`)}
  <div class="grid g2"><div class="col">${card('Grades', grades, { hint: `GPA ${gpa()}` })}</div>
    <div class="col">${missingCard(false)}${card('Makeup forms to sign', forms, { count: unsigned })}</div></div>
  <div class="col" style="margin-top:16px">${annCard(sortedAnn(), 'Announcements', 4)}</div>`;
}

/* ---------- Shell ---------- */
function sidebar() {
  const nav = NAV[S.role], p = person(), unread = S.inbox.filter(m => m.unread).length;
  return `<aside class="side" aria-label="Navigation"><div class="brand">${logo()}<span class="wm">${esc(H.school.short)}</span><button class="icon-btn bare" data-act="settings" aria-label="Settings">${ic('gear')}</button></div>
  <nav class="side-scroll"><div class="sec-h">${esc(roleName(S.role))}</div>${nav.map(([id, label, icon]) => `<button class="nv" data-act="nav" data-v="${id}" aria-current="${S.sec === id ? 'page' : 'false'}">${ic(icon)}<span class="lbl">${label}</span>${S.role === 'Student' && id === 'messages' && unread ? `<span class="count">${unread}</span>` : ''}</button>`).join('')}</nav>
  <button class="me" data-act="rolemenu" aria-haspopup="menu">${av(p.name, 's40')}<span class="who"><b>${esc(p.name)}</b><span>${esc(p.line)}</span></span>${ic('down', 'sm chev')}</button></aside>`;
}
function body() {
  const v = S.role, s = S.sec;
  if (s === 'calendar') return calendarView(v === 'Teacher' || v === 'Admin');
  if (v === 'Student') return { today: todayView, classes: classesView, messages: messagesView, grades: gradesView, courses: coursesView }[s]();
  return { Teacher: teacherView, Counselor: counselorView, Admin: adminView, 'Central Office': centralView, Parent: parentView }[v]();
}
function appView(fresh) {
  return `<div class="shell ${S.drawer ? 'drawer' : ''}"><div class="dscrim" data-act="drawer"></div>${sidebar()}
  <div class="main"><div class="mtop"><button class="icon-btn bare" data-act="drawer" aria-label="Open menu">${ic('menu')}</button>${logo()}<span class="wm">${esc(H.school.short)}</span><span class="sp"></span><button class="icon-btn bare" data-act="settings" aria-label="Settings">${ic('gear')}</button></div>
  <main class="page"><div class="view ${fresh ? 'fresh' : ''}">${body()}</div></main>${foot()}</div></div>`;
}

/* ---------- Login ---------- */
function loginView() {
  return `<div class="auth"><div class="auth-top">${logo()}<span class="wm">${esc(H.school.short)}</span></div>
  <main class="auth-main"><div class="acard"><h1>${esc(H.school.name)}</h1><p class="sub">${esc(H.school.mascot)} · Glen Allen, VA 23060</p>
    <div class="lab" id="iam">I am a…</div>
    <div class="roles" role="radiogroup" aria-labelledby="iam">${ROLES.map(r => `<button class="role" role="radio" aria-checked="${S.pick === r}" data-act="pickrole" data-v="${r}">${ic(ROLE_ICON[r])}${esc(roleName(r))}</button>`).join('')}</div>
    <button class="msbtn" data-act="signin"><span class="ms4" aria-hidden="true"><i style="background:#F25022"></i><i style="background:#7FBA00"></i><i style="background:#00A4EF"></i><i style="background:#FFB900"></i></span>Sign in with Microsoft</button>
    <div class="alt"><button data-act="signin">or continue with a demo account</button></div></div></main>${foot()}</div>`;
}

/* ---------- Layer: dialogs, settings, menus, toasts ---------- */
const sheet = (title, bodyHTML, footHTML, form = '') => `<div class="scrim" data-act="closedlg"></div><${form ? `form data-form="${form}" novalidate` : 'div'} class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheet-h"><h2>${esc(title)}</h2><button type="button" class="icon-btn bare" data-act="closedlg" aria-label="Close">${ic('x')}</button></div><div class="sheet-b">${bodyHTML}</div><div class="sheet-f">${footHTML}</div></${form ? 'form' : 'div'}>`;
const AUD = { Teacher: ['My students', 'Students and families'], Admin: ['Students', 'Families', 'Teachers', 'Everyone'], 'Central Office': ['All schools', 'Families', 'Principals'] };
function announceDlg() {
  const opts = AUD[S.role] || AUD.Teacher;
  return sheet('New announcement', `<div class="fld"><label for="f-title">Title</label><input class="inp" id="f-title" name="title" placeholder="e.g. Unit 4 review on Thursday" autocomplete="off" required></div>
    <div class="fld"><label for="f-aud">Audience</label><select class="inp" id="f-aud" name="aud" required><option value="" disabled selected>Choose an audience</option>${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></div>
    <div class="fld" style="margin:0"><label for="f-body">Message</label><textarea class="inp" id="f-body" name="body" placeholder="Write the full announcement" required></textarea></div>`,
    `<button type="button" class="btn ghost" data-act="closedlg">Cancel</button><button type="submit" class="btn pri">Post</button>`, 'announce');
}
function eventDlg() {
  const e = S.dlg.id ? S.events.find(x => x.id === S.dlg.id) : null;
  return sheet(e ? 'Edit event' : 'Add event', `<div class="fld"><label for="f-title">Title</label><input class="inp" id="f-title" name="title" placeholder="e.g. Unit 4 review day" value="${esc(e ? e.title : '')}" autocomplete="off" required></div>
    <div class="fld"><label for="f-date">Date</label><input class="inp" id="f-date" name="date" type="date" placeholder="YYYY-MM-DD" value="${e ? iso(e.d) : ''}" required></div>
    <div class="fld" style="margin:0"><label for="f-type">Type</label><select class="inp" id="f-type" name="type" required><option value="" disabled ${e ? '' : 'selected'}>Choose a type</option>${Object.entries(H.eventTypes).map(([k, [n]]) => `<option value="${k}" ${e && e.type === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>`,
    `${e ? `<button type="button" class="btn ghost danger" data-act="evdel" style="margin-right:auto">${ic('trash', 'sm')}Delete</button>` : ''}<button type="button" class="btn ghost" data-act="closedlg">Cancel</button><button type="submit" class="btn pri">${e ? 'Save' : 'Add event'}</button>`, 'event');
}
function composeDlg() {
  return sheet('New message', `<div class="fld"><label for="f-to">To</label><select class="inp" id="f-to" name="to" required><option value="" disabled selected>Choose a teacher</option>${H.classes.map(c => `<option value="${c.k}">${esc(c.teacher)} — ${esc(c.name)}</option>`).join('')}<option value="adv">${esc(H.advisory.teacher)} — Advisory</option></select></div>
    <div class="fld"><label for="f-sub">Subject</label><input class="inp" id="f-sub" name="subject" placeholder="What is this about?" autocomplete="off" required></div>
    <div class="fld" style="margin:0"><label for="f-msg">Message</label><textarea class="inp" id="f-msg" name="body" placeholder="Write your message" required></textarea></div>`,
    `<button type="button" class="btn ghost" data-act="closedlg">Cancel</button><button type="submit" class="btn pri">${ic('send', 'sm')}Send</button>`, 'compose');
}
const tog = (k, on, label) => `<button class="tog ${on ? 'on' : ''}" role="switch" aria-checked="${on}" aria-label="${esc(label)}" data-act="tog" data-v="${k}"></button>`;
const themeCard = (v, label) => `<button class="theme-card" role="radio" aria-checked="${S.theme === v}" data-act="theme" data-v="${v}"><span class="tc-prev">${v === 'system' ? '<span class="tc-d"><span class="tc-side"><i class="d"></i><i class="w70"></i></span><span class="tc-main"><i class="w55"></i><i class="pl"></i></span></span><span class="tc-l"><span class="tc-side"><i class="d"></i><i class="w70"></i></span><span class="tc-main"><i class="w55"></i><i class="pl"></i></span></span>' : `<span class="${v === 'dark' ? 'tc-d' : 'tc-l'}"><span class="tc-side"><i class="d"></i><i class="w70"></i><i class="w55"></i><i class="w40"></i></span><span class="tc-main"><i class="w55"></i><i class="w85"></i><i class="w70"></i><i class="pl"></i></span></span>`}</span><span class="tc-lab">${label}${S.theme === v ? `<span class="tc-ck">${ic('check')}</span>` : ''}</span></button>`;
function settingsDlg() {
  const sec = S.settings.sec, p = person();
  const nav = [['account', 'Account', 'user'], ['appearance', 'Appearance', 'contrast'], ['notifications', 'Notifications', 'bell']];
  let pane = '';
  if (sec === 'account') pane = `<div class="sgroup"><div class="ident">${av(p.name, 's44')}<div class="k"><b>${esc(p.name)}</b><span>${esc(roleName(S.role))} · ${esc(H.school.name)}</span></div></div></div>
    <div class="sgroup"><div class="sgt">Details</div><div class="srow"><div class="k"><b>Name</b></div><span class="v">${esc(p.name)}</span></div><div class="srow"><div class="k"><b>Role</b></div><span class="v">${esc(p.title || p.line)}</span></div><div class="srow"><div class="k"><b>School</b></div><span class="v">${esc(H.school.name)}</span></div></div>
    <div class="sgroup"><div class="srow"><div class="k"><b>Sign out</b><span>Return to the sign-in screen.</span></div><button class="btn sm out" data-act="signout">Sign out</button></div></div>
    <p class="snote">This is a demo. Grades, messages, students and counts are sample data.</p>`;
  if (sec === 'appearance') pane = `<div class="sgroup"><div class="sgt">Theme</div><div class="tcards" role="radiogroup" aria-label="Theme">${themeCard('dark', 'Dark')}${themeCard('light', 'Light')}${themeCard('system', 'System')}</div></div>`;
  if (sec === 'notifications') pane = `<div class="sgroup">${NOTIF[S.role].map(([k, l, d]) => `<div class="srow"><div class="k"><b>${l}</b><span>${d}</span></div>${tog(k, S.notif[S.role + k] !== false, l)}</div>`).join('')}</div>`;
  const title = nav.find(n => n[0] === sec)[1];
  return `<div class="scrim" data-act="closedlg"></div><div class="settings" role="dialog" aria-modal="true" aria-label="Settings"><nav class="srail" aria-label="Settings sections"><div class="sr-title">Settings</div>${nav.map(([id, n, i]) => `<button class="nv" data-act="setsec" data-v="${id}" aria-current="${sec === id}">${ic(i)}<span class="lbl">${n}</span></button>`).join('')}</nav>
    <div class="spane"><div class="pinner"><h2>${title}</h2>${pane}</div></div><button class="icon-btn sclose" data-act="closedlg" aria-label="Close settings">${ic('x')}</button></div>`;
}
let lastFocus = null;
function renderLayer() {
  const el = $('#layer');
  el.innerHTML = S.settings ? settingsDlg() : S.dlg ? ({ announce: announceDlg, event: eventDlg, compose: composeDlg }[S.dlg.kind])() : '';
}
function openDlg(d) { lastFocus = document.activeElement; closeMenu(); S.dlg = d; renderLayer(); const f = $('#layer input, #layer textarea, #layer select'); (f || $('#layer .icon-btn'))?.focus({ preventScroll: true }); }
function openSettings() { lastFocus = document.activeElement; closeMenu(); S.settings = { sec: 'account' }; S.drawer = false; render(false); renderLayer(); $('#layer .srail .nv')?.focus({ preventScroll: true }); }
function closeDlg() { if (!S.dlg && !S.settings) return; S.dlg = null; S.settings = null; renderLayer(); if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true }); }
function closeMenu() { document.querySelectorAll('.menu').forEach(m => m.remove()); }
function roleMenu(anchor) {
  closeMenu();
  const m = document.createElement('div'); m.className = 'menu'; m.setAttribute('role', 'menu');
  m.innerHTML = `<div class="mh">Switch role</div>${ROLES.map(r => `<button class="mi" role="menuitemradio" aria-checked="${S.role === r}" data-act="role" data-v="${r}"><span class="mic">${ic(ROLE_ICON[r], 'sm')}</span><span class="ml">${esc(roleName(r))}</span>${S.role === r ? `<span class="mck">${ic('check', 'sm')}</span>` : ''}</button>`).join('')}<div class="msep"></div><button class="mi" role="menuitem" data-act="settings"><span class="mic">${ic('gear', 'sm')}</span><span class="ml">Settings</span></button><button class="mi" role="menuitem" data-act="signout"><span class="mic">${ic('out', 'sm')}</span><span class="ml">Sign out</span></button>`;
  document.body.appendChild(m);
  const r = anchor.getBoundingClientRect();
  m.style.left = Math.max(8, Math.min(r.left + 8, innerWidth - m.offsetWidth - 8)) + 'px';
  m.style.bottom = (innerHeight - r.top + 6) + 'px';
  m.querySelector('[aria-checked="true"]')?.focus();
}
function toast(msg) {
  const w = $('#toasts'), t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `${ic('check', 'sm')}<span>${esc(msg)}</span>`; w.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 220); }, 2600);
}

/* ---------- Render ---------- */
function render(fresh) {
  document.documentElement.dataset.theme = S.theme;
  const app = $('#app'), key = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.fk : null;
  const sy = scrollY, rows = $('.mrows'), rs = rows ? rows.scrollTop : 0, ms = $('.mscroll'), mss = ms ? ms.scrollTop : 0;
  app.innerHTML = S.screen === 'login' ? loginView() : appView(fresh);
  if (!fresh) { scrollTo(0, sy); const r2 = $('.mrows'); if (r2) r2.scrollTop = rs; const m2 = $('.mscroll'); if (m2) m2.scrollTop = mss; }
  if (key) $(`[data-fk="${key}"]`)?.focus({ preventScroll: true });
}
function go(sec) { S.sec = sec; S.drawer = false; S.reading = false; render(true); scrollTo(0, 0); }
function enter(role) { S.role = role; S.sec = NAV[role][0][0]; S.screen = 'app'; S.drawer = false; closeMenu(); render(true); scrollTo(0, 0); }

/* ---------- Actions ---------- */
function finish(id) {
  const m = S.miss.find(x => x.id === id); if (!m || m.status !== 'missing') return;
  m.status = 'sent'; const c = CLS[m.cls];
  if (m.cls === 'alg') S.queue.unshift({ id: uid('q'), who: H.people.Student.name, title: m.title, off: m.off, cls: 'alg', due: m.due, miss: m.id });
  render(false); toast(`Sent to ${c.teacher} for review`);
}
function accept(id) {
  const q = S.queue.find(x => x.id === id); if (!q) return;
  S.queue = S.queue.filter(x => x.id !== id);
  if (q.miss) { const m = S.miss.find(x => x.id === q.miss); if (m) m.status = 'accepted'; }
  render(false); toast('Marked as graded');
}
const actions = {
  nav: t => { closeMenu(); go(t.dataset.v); },
  drawer: () => { S.drawer = !S.drawer; render(false); },
  rolemenu: t => { if ($('.menu')) closeMenu(); else roleMenu(t); },
  role: t => { enter(t.dataset.v); },
  settings: () => openSettings(),
  signout: () => { closeDlg(); closeMenu(); S.screen = 'login'; S.pick = S.role; S.drawer = false; render(true); scrollTo(0, 0); },
  pickrole: t => { S.pick = t.dataset.v; render(false); },
  signin: () => enter(S.pick),
  annall: () => { S.annAll = !S.annAll; render(false); },
  finish: t => finish(t.dataset.id),
  accept: t => accept(t.dataset.id),
  sign: t => { const f = S.forms.find(x => x.id === t.dataset.id); if (f) { f.signed = true; render(false); toast('Form signed'); } },
  fudone: t => { const f = S.follow.find(x => x.id === t.dataset.id); if (f) { f.status = 'Done'; render(false); toast('Follow-up marked done'); } },
  folder: t => { S.folder = t.dataset.v; S.msg = null; S.reading = false; render(false); },
  openmsg: t => { S.msg = t.dataset.id; S.reading = true; const m = S.inbox.find(x => x.id === S.msg); if (m) m.unread = false; render(false); },
  mback: () => { S.reading = false; render(false); },
  compose: () => openDlg({ kind: 'compose' }),
  reply: t => { const m = S.inbox.find(x => x.id === t.dataset.id), v = ($('#reply').value || '').trim(); if (!v) { $('#reply').focus(); toast('Write a reply first'); return; }
    m.replies.push({ text: v, at: Date.now() }); S.sent.push({ id: uid('s'), to: m.from, cls: m.cls, subject: 'Re: ' + m.subject, at: Date.now(), preview: clipWords(v, 80), body: [v] }); S.draft[m.id] = ''; render(false); toast('Reply sent'); },
  pick: t => { const id = t.dataset.id;
    if (t.dataset.kind === 'r') S.req[t.dataset.subj] = id;
    else if (S.els.includes(id)) S.els = S.els.filter(x => x !== id);
    else if (S.els.length < 3) S.els.push(id); else { toast('Choose up to three electives'); return; }
    render(false); },
  sendreq: () => { S.reqSent = true; render(true); toast('Request sent to the counseling office'); },
  reqedit: () => { S.reqSent = false; render(true); },
  calprev: () => { S.calOff--; render(false); }, calnext: () => { S.calOff++; render(false); }, caltoday: () => { S.calOff = 0; render(false); },
  announce: () => openDlg({ kind: 'announce' }),
  evnew: () => openDlg({ kind: 'event' }), evedit: t => openDlg({ kind: 'event', id: t.dataset.id }),
  evdel: () => { S.events = S.events.filter(e => e.id !== S.dlg.id); closeDlg(); render(false); toast('Event deleted'); },
  closedlg: () => closeDlg(),
  setsec: t => { S.settings.sec = t.dataset.v; renderLayer(); $('#layer .srail .nv[aria-current="true"]')?.focus({ preventScroll: true }); },
  theme: t => { S.theme = t.dataset.v; lsSet('hc_theme', S.theme); document.documentElement.dataset.theme = S.theme; renderLayer(); $('#layer [aria-checked="true"]')?.focus({ preventScroll: true }); },
  tog: t => { const k = S.role + t.dataset.v; S.notif[k] = S.notif[k] === false; renderLayer(); $(`#layer [data-v="${t.dataset.v}"]`)?.focus({ preventScroll: true }); }
};
const forms = {
  announce: f => { const src = S.role === 'Teacher' ? 'Teacher' : S.role === 'Admin' ? 'School' : 'Henrico district';
    S.ann.unshift({ id: uid('a'), source: src, author: src === 'Teacher' ? person().name : src === 'School' ? 'Front office' : 'Henrico County Public Schools', title: f.title.value.trim(), body: f.body.value.trim(), at: Date.now() });
    closeDlg(); render(false); toast('Announcement posted'); },
  event: f => { const [y, m, d] = f.date.value.split('-').map(Number), obj = { title: f.title.value.trim(), d: new Date(y, m - 1, d), type: f.type.value };
    if (S.dlg.id) Object.assign(S.events.find(e => e.id === S.dlg.id), obj); else S.events.push({ id: uid('e'), ...obj });
    const wasNew = !S.dlg.id; S.calOff = (obj.d.getFullYear() - today().getFullYear()) * 12 + obj.d.getMonth() - today().getMonth();
    closeDlg(); render(false); toast(wasNew ? 'Event added' : 'Event saved'); },
  compose: f => { const k = f.to.value, c = k === 'adv' ? null : CLS[k], to = c ? c.teacher : H.advisory.teacher, v = f.body.value.trim();
    S.sent.push({ id: uid('s'), to, cls: c ? c.k : null, subject: f.subject.value.trim(), at: Date.now(), preview: clipWords(v, 80), body: [v] });
    S.folder = 'sent'; S.msg = S.sent[S.sent.length - 1].id; S.reading = false; closeDlg(); render(false); toast(`Sent to ${to}`); }
};

document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) { if (!e.target.closest('.menu')) closeMenu(); return; }
  if (t.disabled) return;
  const a = actions[t.dataset.act]; if (a) { if (t.dataset.act !== 'rolemenu' && !t.closest('.menu')) closeMenu(); a(t, e); }
});
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault();
  const bad = [...f.elements].find(x => x.required && !String(x.value).trim());
  if (bad) { bad.focus(); toast('Fill in every field'); return; }
  forms[f.dataset.form](f);
});
document.addEventListener('input', e => { if (e.target.id === 'reply') S.draft[S.msg] = e.target.value; });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('.menu')) closeMenu(); else if (S.dlg || S.settings) closeDlg(); else if (S.drawer) { S.drawer = false; render(false); } return; }
  if (e.key === 'Tab' && (S.dlg || S.settings)) {
    const dlg = $('#layer .sheet, #layer .settings'); if (!dlg) return;
    const f = [...dlg.querySelectorAll('button, input, select, textarea, [href]')].filter(x => !x.disabled && x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && $('.menu')) {
    const it = [...document.querySelectorAll('.menu .mi')], i = it.indexOf(document.activeElement);
    e.preventDefault(); it[(i + (e.key === 'ArrowDown' ? 1 : -1) + it.length) % it.length].focus();
  }
});
matchMedia('(min-width: 860px)').addEventListener('change', q => { if (q.matches && S.drawer) { S.drawer = false; render(false); } });

render(true);
})();
