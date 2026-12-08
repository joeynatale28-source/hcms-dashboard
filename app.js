/* Hungary Creek dashboard — UI-only demo (no backend, no real sign-in). */
(function () {
  'use strict';
  const H = window.HC;
  const app = document.getElementById('app'), layer = document.getElementById('layer');
  const ROLES = ['Student', 'Teacher', 'Counselor', 'Admin', 'Central Office', 'Parent'];
  const LOGIN_ROLES = [['Student', 'book'], ['Teacher', 'pencil'], ['Counselor', 'chat'], ['Admin/Principal', 'building'], ['Central Office', 'globe'], ['Parent', 'users']];
  const ROLE_CLS = { Student: 'r-student', Teacher: 'r-teacher', Counselor: 'r-counselor', Admin: 'r-admin', 'Central Office': 'r-central', Parent: 'r-parent' };
  const ROLE_COL = { Student: '#00408F', Teacher: '#047857', Counselor: '#0E7490', Admin: '#00408F', 'Central Office': '#006030', Parent: '#7C3AED' };
  const SRC = { 'Teacher': '#00408F', 'Henrico district': '#006030', 'School': '#0E7490' };
  const TYPE = { 'Event': '#00408F', 'Half day': '#D97706', 'Testing': '#7C3AED' };
  const AV = ['#2563EB', '#059669', '#7C3AED', '#DB2777', '#0891B2', '#D97706'];

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
  const uid = p => p + Math.random().toString(36).slice(2, 8);
  const clone = o => JSON.parse(JSON.stringify(o));

  const P = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    book: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>', calc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0012 3z"/>', flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 001.3 2.2h12.4a1.5 1.5 0 001.3-2.2L14 9V3M7.5 15h9"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>', palette: '<path d="M12 3a9 9 0 100 18c1.4 0 2-1 1.6-2-.5-1.3.3-2.5 1.7-2.5H18a3 3 0 003-3c0-5-4-10.5-9-10.5z"/><path d="M7.5 11h.01M10 7.5h.01M14.5 7.5h.01"/>',
    chat: '<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/>', dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
    chevL: '<path d="M15 6l-6 6 6 6"/>', chevR: '<path d="M9 6l6 6-6 6"/>', chevD: '<path d="M6 9l6 6 6-6"/>', alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5h.01"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M16 4.6a3.5 3.5 0 010 6.8M18 14.2a6.5 6.5 0 013.5 5.8"/>',
    building: '<path d="M4 21V9l8-5 8 5v12M9 21v-6h6v6"/>', bell: '<path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15zM10 21h4"/>', pencil: '<path d="M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19z"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', music: '<path d="M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z"/>',
    code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>', news: '<path d="M5 4h12v16H7a2 2 0 01-2-2zM17 8h3v10a2 2 0 01-2 2M8 8h6M8 12h6M8 16h4"/>', file: '<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h6M9 17h6"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>', flame: '<path d="M12 2c1 4 6 6 6 12a6 6 0 01-12 0c0-2.5 1-4 2.5-5.5C9 11 10 12 11 12c.5-4-1-6 1-10z"/>',
    gem: '<path d="M6 4h12l3 5-9 11L3 9zM3 9h18M9 4l3 5 3-5M12 9v11"/>', bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    cog: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>', plus: '<path d="M12 5v14M5 12h14"/>', inbox: '<path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5"/>', paw: '<circle cx="7" cy="11" r="2"/><circle cx="12" cy="7" r="2"/><circle cx="17" cy="11" r="2"/><path d="M12 12c-3 0-5.5 3-5.5 5 0 1.4 1.2 2 2.5 2s2-.5 3-.5 1.7.5 3 .5 2.5-.6 2.5-2c0-2-2.5-5-5.5-5z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', trophy: '<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3M12 14v4M8 21h8"/>'
  };
  const ic = (n, c) => `<svg class="ic ${c || ''}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || P.check}</svg>`;
  const MS = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" style="stroke:none"><rect x="2" y="2" width="9.5" height="9.5" fill="#F25022"/><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00"/><rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF"/><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900"/></svg>';
  const tile = (icon, c, solid, lg) => `<span class="tile-ic${solid ? ' solid' : ''}${lg ? ' lg' : ''}" style="--c:${c}">${ic(icon)}</span>`;
  const tag = (t, c, nd) => `<span class="tag${nd ? ' nd' : ''}" style="--c:${c}">${esc(t)}</span>`;
  const cnt = n => `<span class="pill n${n ? '' : ' z'}">${n}</span>`;
  const col = k => H.meta[k].color;

  /* ---------- state ---------- */
  let saved = {}; try { saved = JSON.parse(store('hc_school') || '{}'); } catch (e) {}
  const S = {
    onboarded: store('hc_onboarded') === '1', signedIn: false, role: 'Student', tab: 'today', tTab: 'overview', loginRole: 'Student',
    school: Object.assign(clone(H.school), saved), theme: store('hc_theme') || 'system', dayOv: 'auto', clock: 'live',
    missing: clone(H.missing), ann: clone(H.announcements), events: clone(H.events), subs: clone(H.submissions), reqs: clone(H.requests),
    inbox: clone(H.inbox), sent: clone(H.sent), done: {}, signed: {}, claimed: false, promo: true, calOff: 0, filter: 'all', folder: 'inbox', sel: 'i1',
    streak: H.player.streak, points: H.player.points, doneTotal: 18, accepted: {}, toastT: null, comp: null
  };
  S.school.colors = Object.assign({}, H.school.colors, S.school.colors);
  S.draft = clone({ name: S.school.name, mascot: S.school.mascot, motto: S.school.motto, colors: S.school.colors, logo: S.school.logo });
  const shortName = () => S.school.name.replace(/\s+(Middle|Elementary|High)?\s*School$/i, '') || S.school.name;

  /* ---------- time / classes ---------- */
  const now = () => { const d = new Date(); if (S.clock !== 'live') { d.setHours(0, 0, 0, 0); d.setMinutes(+S.clock); } return d; };
  const mins = d => d.getHours() * 60 + d.getMinutes();
  const fmtT = m => { const h = Math.floor(m / 60), mm = m % 60; return ((h + 11) % 12 + 1) + ':' + String(mm).padStart(2, '0') + ' ' + (h < 12 ? 'AM' : 'PM'); };
  const fmtR = b => fmtT(b.s) + '–' + fmtT(b.e);
  const addDays = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
  const fmtD = (d, o) => d.toLocaleDateString('en-US', o || { weekday: 'short', month: 'short', day: 'numeric' });
  const parseISO = s => { const p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  /* Sample rotation (real rotation calendar not provided): alternates each weekday, Mon Dec 7 2026 = Day 1. */
  function schoolDay(d) {
    if (S.dayOv !== 'auto') return +S.dayOv;
    const a = new Date(2026, 11, 7), x = new Date(d.getFullYear(), d.getMonth(), d.getDate()), days = Math.round((x - a) / H.DAY), dow = ((days % 7) + 7) % 7;
    if (dow > 4) return null;
    return ((Math.floor(days / 7) * 5 + dow) % 2 + 2) % 2 === 0 ? 1 : 2;
  }
  const allC = () => H.classes[1].map(c => Object.assign({ day: 1 }, c)).concat(H.classes[2].map(c => Object.assign({ day: 2 }, c)));
  const cK = k => allC().filter(c => c.key === k)[0];
  const per = c => c.slot + (c.day === 2 ? 4 : 0);
  const dueTxt = n => n < -1 ? Math.abs(n) + ' days overdue' : n === -1 ? '1 day overdue' : n === 0 ? 'Due today' : n === 1 ? 'Due tomorrow' : 'Due in ' + n + ' days';
  const ago = i => { const h = (Date.now() - new Date(i).getTime()) / 36e5; return h < 1 ? 'Just now' : h < 24 ? Math.floor(h) + 'h ago' : Math.floor(h / 24) + 'd ago'; };
  const band = p => p >= 90 ? 'ga' : p >= 80 ? 'gb' : 'gc';
  const PTS = { 'A+': 4, 'A': 4, 'A−': 3.7, 'B+': 3.3, 'B': 3 };
  const gpa = () => (allC().reduce((a, c) => a + (PTS[H.grades[c.key].letter] || 0), 0) / 8).toFixed(2);
  const openM = () => S.missing.filter(x => x.status !== 'sent' && x.status !== 'accepted');
  const unread = () => S.ann.filter(a => a.unread).length;
  const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('');
  const prio = n => n <= -3 ? 1 : n <= -1 ? 2 : 0;

  /* ---------- small components ---------- */
  const empty = (t, s, i) => `<div class="empty"><div class="bd">${ic(i || 'check')}</div><div class="t">${esc(t)}</div><div class="s">${esc(s)}</div></div>`;
  const chead = (icon, c, title, right) => `<div class="chead">${icon ? tile(icon, c) : ''}<h2 class="h2">${esc(title)}</h2>${right ? `<div style="display:flex;gap:8px;align-items:center">${right}</div>` : ''}</div>`;
  const sample = () => '<span class="pill" style="box-shadow:inset 0 0 0 1px var(--ghost);background:none">Sample data</span>';
  const pbar = (p, cls, style) => `<div class="pbar ${cls || ''}" style="--p:${Math.max(0, Math.min(1, p)).toFixed(3)};${style || ''}"><i></i></div>`;
  function banner(role, o) {
    return `<section class="banner ${ROLE_CLS[role] || 'r-settings'}"><div><div class="eyebrow">${esc(o.eyebrow)}</div><h1>${esc(o.title)}</h1><div class="sub">${esc(o.sub || '')}</div>${o.acts ? `<div class="acts">${o.acts}</div>` : ''}</div>` +
      `<div class="bstats">${(o.stats || []).map(s => `<div class="bstat"><div class="n">${s.i ? ic(s.i) : ''}${esc(s.n)}</div><div class="l">${esc(s.l)}</div></div>`).join('')}</div></section>`;
  }
  const logo = (c, noImg) => {
    c = c || S.school.colors;
    if (S.school.logo && !noImg) return `<img src="${esc(S.school.logo)}" alt="">`;
    return `<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14" fill="${esc(c.green)}"/><g fill="${esc(c.light)}"><ellipse cx="8" cy="12" rx="1.9" ry="2.4" transform="rotate(-20 8 12)"/><ellipse cx="12" cy="8.2" rx="1.9" ry="2.5"/><ellipse cx="16.4" cy="8.2" rx="1.9" ry="2.5"/><ellipse cx="20.2" cy="12" rx="1.9" ry="2.4" transform="rotate(20 20.2 12)"/><path d="M14 13.4c-3 0-5.7 3.2-5.7 5.5 0 1.6 1.3 2.3 2.8 2.3 1.2 0 1.8-.5 2.9-.5s1.7.5 2.9.5c1.5 0 2.8-.7 2.8-2.3 0-2.3-2.7-5.5-5.7-5.5z"/></g></svg>`;
  };
  const sel = (id, name, opts, cur) => `<div class="sel"><select class="input" id="${id}" name="${name}">${opts.map(o => `<option value="${esc(o[0])}"${String(cur) === String(o[0]) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>${ic('chevD')}</div>`;
  const sortedAnn = f => S.ann.filter(f || (() => true)).sort((a, b) => new Date(b.posted) - new Date(a.posted));
  const annIc = s => s === 'Teacher' ? 'pencil' : s === 'School' ? 'bell' : 'building';
  function annCard(a, quiet) {
    return `<article class="card acard" style="--c:${SRC[a.source]}" data-act="ann" data-id="${a.id}" tabindex="0" role="button"><div class="hd"><div style="display:flex;gap:10px;align-items:center">${tile(annIc(a.source), SRC[a.source])}${tag(a.source, SRC[a.source])}</div>${!quiet && a.unread ? '<span class="ud" title="Unread"></span>' : ''}</div><div><div class="h3">${esc(a.title)}</div><div class="rs clamp2" style="margin-top:2px">${esc(a.body)}</div></div><div class="tiny muted">${esc(a.author)} · ${ago(a.posted)}</div></article>`;
  }

  /* ---------- sheets / toast / celebration ---------- */
  function openSheet(color, html) {
    layer.innerHTML = `<div class="sheetbg" style="--sc:${color || '#00408F'}" data-act="sheet-bg"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div></div>`;
    document.body.style.overflow = 'hidden'; const f = layer.querySelector('input,textarea,select,button.btn'); if (f && f.tagName !== 'BUTTON') f.focus();
  }
  function closeLayer() { layer.innerHTML = ''; document.body.style.overflow = ''; }
  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = ic('check') + esc(msg); document.body.appendChild(t);
    clearTimeout(S.toastT); S.toastT = setTimeout(() => t.remove(), 2600); setTimeout(() => { if (document.querySelectorAll('.toast').length > 1) t.remove(); }, 0);
  }
  function celebrate(o) {
    const cols = ['#FDE047', '#F9A8D4', '#93C5FD', '#86EFAC', '#FDBA74', '#C4B5FD', '#FFFFFF'];
    let conf = ''; for (let i = 0; i < 44; i++) { const a = Math.random() * Math.PI * 2, r = 140 + Math.random() * 360; conf += `<i style="--c:${cols[i % cols.length]};--x:${Math.round(Math.cos(a) * r)}px;--y:${Math.round(Math.sin(a) * r * .8)}px;--r:${Math.round(Math.random() * 360)}deg;--d:${Math.round(Math.random() * 100)}ms"></i>`; }
    const badge = `<svg viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="46" fill="#fff"/><path d="M34 57l14 14 28-30" fill="none" stroke="${o.color || '#15803D'}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    layer.innerHTML = `<div class="party" style="--pc:${o.color || '#15803D'}" role="dialog" aria-modal="true" aria-label="${esc(o.title)}"><div class="confetti" aria-hidden="true">${conf}</div><div class="in">` +
      (o.streak ? `<div class="streakbig">${ic('flame')}<span>${o.streak[1]}</span></div>` : `<div class="badge">${badge}</div>`) +
      `<h2>${esc(o.title)}</h2><p>${esc(o.sub)}</p><div class="chips">${(o.chips || []).map((c, i) => `<span class="chip" style="animation-delay:${120 + i * 60}ms">${ic(c[0])}${esc(c[1])}</span>`).join('')}</div><button class="btn" data-act="close">${esc(o.btn || 'Continue')}</button></div></div>`;
    document.body.style.overflow = 'hidden'; layer.querySelector('button').focus();
  }

  /* ---------- header / nav ---------- */
  function renderBar() {
    document.getElementById('brand').innerHTML = logo() + `<span>${esc(shortName())}</span>`;
    document.getElementById('search').hidden = !S.signedIn;
    const r = document.getElementById('bar-right');
    if (!S.signedIn) { r.innerHTML = ''; return; }
    const d = now(), sd = schoolDay(d);
    r.innerHTML = `<span class="hide-sm">${esc(fmtD(d))}</span><span class="pill" style="background:var(--light);color:#0b2a52">${sd ? 'Day ' + sd : 'No school'}</span><span class="avatar" title="Joey">J</span>`;
  }
  const ROLE_IC = { Student: 'cap', Teacher: 'pencil', Counselor: 'chat', Admin: 'building', 'Central Office': 'globe', Parent: 'users' };
  const TAB_IC = { today: 'sun', classes: 'book', messages: 'mail', grades: 'chart', courses: 'cap', calendar: 'cal', overview: 'check' };
  function nav() {
    const roles = ROLES.map(r => `<button class="nv" style="--role:${ROLE_COL[r]}" data-act="role" data-v="${r}" aria-current="${S.role === r && S.tab !== 'settings'}"><span class="dot"></span>${r}</button>`).join('');
    const T = S.role === 'Student' ? [['today', 'Today'], ['classes', 'Classes'], ['messages', 'Messages'], ['grades', 'Grades'], ['courses', 'Course sign-up'], ['calendar', 'Calendar']] : S.role === 'Teacher' ? [['overview', 'Overview'], ['calendar', 'Calendar']] : null;
    let tabs = '';
    if (T && S.tab !== 'settings') { const cur = S.role === 'Student' ? S.tab : S.tTab; tabs = `<div class="sg tabsg"><div class="shd">${S.role}</div>${T.map(t => `<button class="nv" data-act="${S.role === 'Student' ? 'tab' : 'ttab'}" data-v="${t[0]}" aria-current="${cur === t[0]}">${ic(TAB_IC[t[0]])}${t[1]}</button>`).join('')}</div>`; }
    return `<aside class="side" aria-label="Navigation">${tabs}<div class="sg"><div class="shd">Switch view</div>${roles}</div><div class="sg end"><button class="nv" data-act="settings" aria-current="${S.tab === 'settings'}">${ic('cog')}Settings</button><div class="me"><span class="avatar">J</span><div><b>${esc(H.student)}</b><span>${esc(shortName())}</span></div></div></div></aside>`;
  }

  /* ---------- student: Today ---------- */
  function blockLabel(b, sd) {
    if (b.advisory) return { t: 'Advisory', s: `${H.advisory.t} · ${H.advisory.room}`, i: 'users', c: '#0891B2' };
    if (!b.slot) return { t: b.label, s: 'Doors open for students', i: 'clock', c: '#64748B' };
    const c = H.classes[sd][b.slot - 1]; return { t: c.name, s: `Period ${b.slot + (sd === 2 ? 4 : 0)} · ${c.t} · ${c.room}`, i: H.meta[c.key].icon, c: col(c.key), k: c.key };
  }
  function scheduleCard() {
    const d = now(), sd = schoolDay(d), m = mins(d);
    const head = `<div class="eyebrow">Today</div><div class="bigdate">${esc(fmtD(d, { weekday: 'long', month: 'long', day: 'numeric' }))}</div><div class="muted small" style="margin-top:4px">${sd ? `Day ${sd} · Periods ${sd === 1 ? '1–4' : '5–8'} · School hours ${H.school.hours}` : 'No school today'}</div>`;
    if (!sd) return `<section class="card" id="sched">${head}<div style="margin-top:12px">${empty('No school today', 'Enjoy the day. The next school day’s schedule will show here.', 'sun')}</div></section>`;
    const sec = (label, list) => list.length ? `<div class="tod">${label}</div>` + list.map(b => {
      const l = blockLabel(b, sd), cur = m >= b.s && m < b.e, past = m >= b.e, key = b.id + sd, checked = S.done[key] !== undefined ? S.done[key] : past, frac = cur ? (m - b.s) / (b.e - b.s) : 0, circ = 150.8;
      const icon = cur ? `<span class="ringwrap" style="--c:${l.c}"><svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle class="bg" cx="26" cy="26" r="24"/><circle class="fg" cx="26" cy="26" r="24" stroke-dasharray="${circ}" stroke-dashoffset="${(circ * (1 - frac)).toFixed(1)}" transform="rotate(-90 26 26)"/></svg>${tile(l.i, l.c, true)}</span>` : tile(l.i, l.c, false, true);
      return `<div class="blk${cur ? ' now' : ''}${checked ? ' done' : ''}" style="--c:${l.c}"${cur ? ' aria-current="true"' : ''}>${cur ? '<span class="nowtag">NOW</span>' : ''}${icon}<div class="tt"><div class="ti">${esc(l.t)}</div><div class="tm">${fmtR(b)} · ${esc(l.s)}</div>${b.note ? `<div class="tm">${esc(b.note)}</div>` : ''}</div><button class="check${checked ? ' on' : ''}" style="--c:${l.c}" data-act="blk" data-id="${key}" data-v="${checked ? 1 : 0}" aria-label="Mark ${esc(l.t)} ${checked ? 'not done' : 'done'}">${ic('check')}</button></div>`;
    }).join('') : '';
    const B = H.blocks;
    return `<section class="card" id="sched">${head}${sec('Anytime', [B[0]])}${sec('Morning', B.slice(1, 5))}${sec('Afternoon', B.slice(5))}</section>`;
  }
  function missRow(x, ro) {
    const c = cK(x.cls), cc = col(x.cls), p = prio(x.due), sent = x.status === 'sent' || x.status === 'accepted';
    return `<div class="row link${sent ? ' past' : ''}" data-act="miss" data-id="${x.id}" tabindex="0" role="button"><button class="check${sent ? ' on static' : ''}${ro ? ' static' : ''}" style="--c:${cc}" data-act="finish" data-id="${x.id}" aria-label="Mark ${esc(x.title)} finished">${ic('check')}</button>` +
      `<div class="grow"><div class="rt">${esc(x.title)}</div><div class="meta"><span class="m" style="color:${cc};font-weight:700"><span class="dotc" style="--c:${cc}"></span>${esc(c.name)}</span>` +
      (sent ? `<span class="m">${x.status === 'accepted' ? 'Accepted' : 'Sent to ' + esc(c.t) + ' for review'}</span>` : `<span class="m ${x.due < 0 ? 'red' : ''}">${ic('cal')}${esc(fmtD(addDays(x.due), { month: 'short', day: 'numeric' }))} · ${dueTxt(x.due)}</span>${p ? `<span class="m ${p === 1 ? 'red' : 'org'}">${ic('flag')}P${p}</span>` : ''}`) +
      `${x.tag ? `<span class="pill">${esc(x.tag)}</span>` : ''}${x.remind && !sent ? `<span class="m">${ic('bell')}${esc(x.remind)}</span>` : ''}</div></div></div>`;
  }
  function missingCard(ro) {
    const open = openM(), rest = S.missing.filter(x => !open.includes(x));
    return `<section class="card">${chead('alert', '#DC2626', 'Missing work', cnt(open.length))}${!open.length ? empty('All caught up', 'Everything is turned in. Nice work.') : ''}<div class="rows">${open.concat(rest).map(x => missRow(x, ro)).join('')}</div></section>`;
  }
  function dueCard() {
    const l = H.dueSoon.slice().sort((a, b) => a.due - b.due);
    return `<section class="card">${chead('cal', '#D97706', 'Due in the next 7 days', cnt(l.length))}<div class="rows">${l.map(x => { const cc = col(x.cls); return `<div class="row center">${tile(H.meta[x.cls].icon, cc)}<div class="grow"><div class="rt clamp1">${esc(x.title)}</div><div class="rs"><span style="color:${cc};font-weight:700">${esc(cK(x.cls).name)}</span></div></div><div style="text-align:right;flex:none"><div class="small" style="font-weight:700">${esc(fmtD(addDays(x.due)))}</div><div class="tiny muted">${dueTxt(x.due).replace('Due ', '')}</div></div></div>`; }).join('')}</div></section>`;
  }
  function weekCard() {
    const d = now(), dow = (d.getDay() + 6) % 7, days = ['M', 'T', 'W', 'T', 'F'];
    const dots = days.map((l, i) => `<div class="dlab"><div class="dd${i < dow ? ' on' : ''}${i === dow ? ' today' : ''}">${i < dow ? ic('check') : i === dow ? ic('bolt', 'f') : ''}</div>${l}</div>`).join('');
    return `<section class="card"><div class="chead">${tile('flame', '#EA580C')}<h2 class="h2">${S.streak}-day streak</h2>${sample()}</div><div class="daydots" style="justify-content:space-between;max-width:340px">${dots}</div>` +
      `<div class="lime" style="margin-top:16px"><div class="t">${S.claimed ? 'Perfect Week badge claimed. Keep it going!' : 'On time every day this week. Claim your Perfect Week badge.'}</div>${S.claimed ? '<button class="btn" disabled style="opacity:.6">Claimed</button>' : '<button class="btn" data-act="claim">Claim badge</button>'}</div></section>`;
  }
  function todayView() {
    const d = now(), sd = schoolDay(d), h = d.getHours(), m = mins(d), g = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    const open = openM(), total = S.missing.length, p = (total - open.length) / total;
    let cur = null; if (sd) H.blocks.forEach(b => { if (m >= b.s && m < b.e) cur = b; });
    const mc = open.length ? col(open[0].cls) : cur && blockLabel(cur, sd).k ? col(blockLabel(cur, sd).k) : '#00408F';
    const strip = [['paw', '#2563EB', 'Level ' + H.player.level], ['flame', '#EA580C', S.streak + ''], ['gem', '#0891B2', S.points.toLocaleString()], ['check', '#15803D', S.doneTotal + ' done']].map(s => `<span class="schip" style="--c:${s[1]}"><span class="d">${ic(s[0])}</span>${esc(s[2])}</span>`).join('');
    const nowTxt = cur ? ` You’re in ${blockLabel(cur, sd).t} right now.` : '';
    const jm = open.slice().sort((a, b) => (b.pct || 0) - (a.pct || 0))[0];
    const jump = jm ? `<section class="card"><div class="jump" style="--c:${col(jm.cls)}">${tile(H.meta[jm.cls].icon, col(jm.cls), true, true)}<div class="body"><div class="eyebrow">Jump back in</div><div class="h3 clamp2">${esc(jm.title)}</div>${pbar((jm.pct || 0) / 100, '', `--c:${col(jm.cls)}`)}<div class="tiny muted">${esc(cK(jm.cls).name)} · ${jm.pct || 0}% drafted</div></div><button class="btn primary sm" data-act="miss" data-id="${jm.id}">Continue</button></div></section>` : '';
    return `<main class="container"><div class="strip-stats" aria-label="Your stats">${strip}</div>` +
      banner('Student', { eyebrow: fmtD(d, { weekday: 'long', month: 'long', day: 'numeric' }) + ' · ' + (sd ? 'Day ' + sd : 'No school'), title: `${g}, ${H.student}`, sub: `${open.length ? `You have ${open.length} missing assignment${open.length > 1 ? 's' : ''} to turn in.` : 'Nothing is missing. You’re all caught up.'}${nowTxt}`,
        stats: [{ i: 'alert', n: open.length, l: 'Missing work' }, { i: 'flame', n: S.streak, l: 'Day streak' }, { i: 'bell', n: unread(), l: 'Announcements' }], acts: '<button class="btn white" data-act="goto" data-v="sched">See today’s schedule</button>' }) +
      (S.promo ? `<div class="promo" style="--c:#00408F" role="note">${tile('cap', '#00408F')}<div class="t">Course sign-up for next year is open. Pick your courses and send them to the counselors.</div><button class="btn sm primary" data-act="tab" data-v="courses">Sign up</button><button class="x" data-act="promo-x" aria-label="Dismiss">${ic('x')}</button></div>` : '') +
      `<div class="mission mt" style="--c:${mc}"><div class="eyebrow">Today’s mission</div><div class="t">${open.length ? `Turn in your ${open.length} missing assignment${open.length > 1 ? 's' : ''}` : 'Mission complete — great work!'}</div>${pbar(p)}<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><span class="small" style="font-weight:600">${total - open.length} of ${total} done</span>${open.length ? `<button class="btn white sm" data-act="miss" data-id="${open[0].id}">${open.length < total ? 'Continue' : 'Start'}</button>` : '<button class="btn white sm" data-act="goto" data-v="sched">Review schedule</button>'}</div></div>` +
      `<div class="cols l"><div class="col">${scheduleCard()}${weekCard()}</div><div class="col">${jump}${missingCard()}${dueCard()}</div></div>` +
      `<div class="mt"><div class="chead"><h2 class="h2">Announcements</h2>${unread() ? `<span class="pill n">${unread()} new</span>` : ''}${sample()}</div><div class="grid g2" style="margin-top:0">${sortedAnn().map(a => annCard(a)).join('')}</div></div></main>`;
  }

  /* ---------- student: Classes ---------- */
  const nextDueFor = k => H.dueSoon.filter(x => x.cls === k)[0];
  function classesView() {
    const tiles = allC().map(c => { const g = H.grades[c.key], b = band(g.pct), nd = nextDueFor(c.key), ms = openM().filter(x => x.cls === c.key)[0], u = H.unitProgress[c.key];
      return `<button class="subj" style="--c:${col(c.key)}" data-act="cls" data-v="${c.key}" aria-label="Open ${esc(c.name)}"><div class="flat">${ic(H.meta[c.key].icon)}<span class="per">Day ${c.day} · P${per(c)}</span></div><div class="bd"><div><div class="nm clamp1" title="${esc(c.name)}">${esc(c.name)}</div><div class="rs clamp1">${esc(c.t)} · ${esc(c.room)}</div></div><div class="row2"><span class="letter ${b}">${g.letter}</span><div class="dots" style="--c:${col(c.key)}" title="${u} of 6 units">${[1, 2, 3, 4, 5, 6].map(i => `<i class="${i <= u ? 'on' : ''}"></i>`).join('')}</div></div><div class="tiny muted clamp1" style="display:flex;gap:6px;align-items:center">${ic(ms ? 'alert' : 'cal')}${ms ? 'Missing: ' + esc(ms.title) : nd ? 'Due ' + esc(fmtD(addDays(nd.due), { month: 'short', day: 'numeric' })) + ': ' + esc(nd.title) : 'Nothing due soon'}</div></div></button>`; }).join('');
    return `<main class="container"><div class="strip-stats">${schipRow()}</div>${banner('Student', { eyebrow: 'Student', title: 'Your classes', sub: 'Eight classes plus advisory. Tap a class for grades, work and a quick message.', stats: [{ n: gpa(), l: 'Sample GPA', i: 'star' }, { n: 8, l: 'Classes', i: 'book' }] })}` +
      `<div class="grid g4">${tiles}</div><div class="grid"><div class="card flat" style="display:flex;gap:14px;align-items:center">${tile('users', '#0891B2', true, true)}<div><div class="h3">Advisory</div><div class="rs">${H.advisory.t} · ${H.advisory.room} · 8:35–9:05 AM every school day</div></div></div></div></main>`;
  }
  const schipRow = () => [['paw', '#2563EB', 'Level ' + H.player.level], ['flame', '#EA580C', S.streak + ''], ['gem', '#0891B2', S.points.toLocaleString()], ['check', '#15803D', S.doneTotal + ' done']].map(s => `<span class="schip" style="--c:${s[1]}"><span class="d">${ic(s[0])}</span>${esc(s[2])}</span>`).join('');
  function spark(k, w, hh, c) {
    const v = H.trends[k], lo = Math.min(...v) - 2, hi = Math.max(...v) + 2, pts = v.map((x, i) => `${(i * (w - 8) / (v.length - 1) + 4).toFixed(1)},${(hh - 4 - (x - lo) / (hi - lo) * (hh - 8)).toFixed(1)}`).join(' ');
    return `<svg viewBox="0 0 ${w} ${hh}" style="width:100%;height:${hh}px" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  function classSheet(k) {
    const c = cK(k), g = H.grades[k], cc = col(k), v = H.trends[k], delta = v[5] - v[0], u = H.unitProgress[k];
    const work = S.missing.filter(x => x.cls === k).map(x => ({ t: x.title, s: x.status === 'missing' ? dueTxt(x.due) : 'Sent for review', c: x.status === 'missing' ? '#DC2626' : '#15803D', l: x.status === 'missing' ? 'Missing' : 'Sent' })).concat(H.dueSoon.filter(x => x.cls === k).map(x => ({ t: x.title, s: dueTxt(x.due) + ' · ' + fmtD(addDays(x.due)), c: '#D97706', l: 'Upcoming' })));
    openSheet(cc, `<div class="sh">${tile(H.meta[k].icon, cc, true, true)}<div class="grow"><h2 class="h2">${esc(c.name)}</h2><div class="rs">${esc(c.full)} · ${esc(c.room)} · Day ${c.day}, Period ${per(c)}</div></div><button class="btn circ out" data-act="close" aria-label="Close">${ic('x')}</button></div>` +
      `<div class="grid g3" style="margin:0 0 16px;grid-template-columns:repeat(3,minmax(0,1fr))"><div class="stile" style="--c:${cc}"><div class="k">Grade</div><div class="v">${g.letter}</div></div><div class="stile" style="--c:${cc}"><div class="k">Percent</div><div class="v">${g.pct}%</div></div><div class="stile" style="--c:${cc}"><div class="k">Trend</div><div class="v">${delta >= 0 ? '+' : ''}${delta}</div></div></div>` +
      `<div class="eyebrow" style="margin-bottom:6px">Last 6 weeks · sample</div>${spark(k, 520, 90, cc)}<div class="statrow" style="margin:12px 0 18px"><span class="small" style="font-weight:700">Units</span><div class="dots" style="--c:${cc}">${[1, 2, 3, 4, 5, 6].map(i => `<i class="${i <= u ? 'on' : ''}"></i>`).join('')}</div><span class="tiny muted">${u} of 6</span></div>` +
      `<div class="rows" style="margin-bottom:18px">${work.length ? work.map(w => `<div class="row center"><div class="grow"><div class="rt">${esc(w.t)}</div><div class="rs">${esc(w.s)}</div></div>${tag(w.l, w.c)}</div>`).join('') : empty('Nothing due', 'No open work in this class.')}</div>` +
      `<button class="btn primary block" data-act="msg-to" data-v="${esc(c.t)}">${ic('send')}Message ${esc(c.t)}</button>`);
  }

  /* ---------- student: Messages (Letter three-column) ---------- */
  function messagesView() {
    const items = S.folder === 'inbox' ? S.inbox : S.sent, selM = items.filter(m => m.id === S.sel)[0], reading = !!selM;
    const clsOfT = t => allC().filter(c => c.t === t)[0], colT = (t, k) => k ? col(k) : '#0891B2';
    const list = items.length ? items.map(m => { const who = m.from || m.to, c = colT(who, m.cls); return `<button class="mrow${m.unread ? ' unread' : ''}" data-act="msg" data-id="${m.id}" aria-current="${S.sel === m.id}"><span class="avt" style="--c:${c}">${esc(initials(who.replace(/^M[rs]\.\s*/, '')))}</span><span style="flex:1;min-width:0"><span class="top"><span class="who">${esc(who)}</span><span class="tiny muted">${esc(m.when)}</span></span><span class="sub clamp1" style="display:block">${esc(m.subject)}</span><span class="pv clamp1" style="display:block">${esc(m.body)}</span></span>${m.unread ? '<span class="ud" style="margin-top:6px"></span>' : ''}</button>`; }).join('') : empty('Nothing here yet', 'Messages you send to teachers will show up here.', 'mail');
    const who = selM ? (selM.from || selM.to) : '', sc = selM ? colT(who, selM.cls) : '#00408F';
    const pane = selM ? `<button class="btn sm out backbtn" data-act="msg-back">${ic('chevL')}Back</button><div style="display:flex;gap:14px;align-items:center"><span class="avt" style="--c:${sc};width:48px;height:48px">${esc(initials(who.replace(/^M[rs]\.\s*/, '')))}</span><div style="flex:1;min-width:0"><h2 class="h2">${esc(selM.subject)}</h2><div class="small muted">${S.folder === 'inbox' ? 'From' : 'To'} ${esc(who)}${selM.cls ? ' · ' + esc(cK(selM.cls).name) : ''} · ${esc(selM.when)}</div></div>${selM.cls ? tag(cK(selM.cls).name, sc) : ''}</div><p style="line-height:1.65">${esc(selM.body)}</p>${S.folder === 'inbox' ? `<form class="form" data-form="reply" novalidate style="margin-top:8px"><div class="field"><label for="rp">Reply</label><textarea class="input" id="rp" name="body" placeholder="Write a quick reply…"></textarea><div class="err" role="alert"></div></div><div><button class="btn primary" type="submit">${ic('send')}Send reply</button></div></form>` : ''}` : empty('Select a message', 'Pick a message from the list to read it here.', 'mail');
    const nUn = S.inbox.filter(m => m.unread).length;
    return `<main class="container"><div class="strip-stats">${schipRow()}</div><div class="mail${reading ? ' reading' : ''}"><aside class="sidebar"><button class="btn primary sm block" data-act="compose" style="margin-bottom:10px">${ic('plus')}Compose</button><button class="nitem" data-act="folder" data-v="inbox" aria-current="${S.folder === 'inbox'}">${ic('inbox')}Inbox<span class="ct">${nUn || ''}</span></button><button class="nitem" data-act="folder" data-v="sent" aria-current="${S.folder === 'sent'}">${ic('send')}Sent<span class="ct">${S.sent.length}</span></button><div class="eyebrow" style="padding:14px 12px 4px;font-size:11px">Teachers</div>${allC().slice(0, 8).map(c => `<button class="nitem" data-act="msg-to" data-v="${esc(c.t)}"><span class="dotc" style="--c:${col(c.key)}"></span><span class="clamp1">${esc(c.t)}</span></button>`).join('')}</aside><section class="list" aria-label="Messages">${list}</section><section class="pane">${pane}</section></div></main>`;
  }
  function composeSheet(to) {
    const opts = [...new Map(allC().map(c => [c.t, [c.t, `${c.t} — ${c.name}`]])).values()].concat([[H.advisory.t, `${H.advisory.t} — Advisory`]]);
    openSheet('#00408F', `<div class="sh"><div class="grow"><h2 class="h2">New message</h2><div class="rs">Send a message to one of your teachers.</div></div><button class="btn circ out" data-act="close" aria-label="Close">${ic('x')}</button></div><form class="form" data-form="compose" novalidate><div class="field"><label for="m-to">To</label>${sel('m-to', 'to', opts, to || opts[0][0])}</div><div class="field"><label for="m-sub">Subject</label><input class="input" id="m-sub" name="subject" placeholder="What is this about?"></div><div class="field"><label for="m-body">Message</label><textarea class="input" id="m-body" name="body" placeholder="Hi! I had a question about…"></textarea><div class="err" role="alert"></div></div><button class="btn primary" type="submit">${ic('send')}Send message</button></form>`);
  }

  /* ---------- student: Grades ---------- */
  function gradeRows() {
    return `<div class="rows">${allC().map(c => { const g = H.grades[c.key], b = band(g.pct); return `<div class="row center link" data-act="cls" data-v="${c.key}" tabindex="0" role="button">${tile(H.meta[c.key].icon, col(c.key))}<div class="grow" style="display:grid;gap:7px"><div style="display:flex;justify-content:space-between;gap:8px"><span class="rt clamp1">${esc(c.name)}</span><span class="small muted">${g.pct}%</span></div>${pbar(g.pct / 100, b)}</div><span class="letter ${b}">${g.letter}</span></div>`; }).join('')}</div>`;
  }
  function gradesView() {
    const best = allC().slice().sort((a, b) => H.grades[b.key].pct - H.grades[a.key].pct)[0], abbr = { alg: 'Alg', eng: 'Eng', inv: 'Inv', sci: 'Sci', ss: 'SS', art: 'Art', span: 'Spa', pe: 'PE' };
    const hero = `<section class="dark"><div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:28px;align-items:end" class="herogrid"><div><div class="eyebrow">Current GPA · sample</div><div class="huge" style="margin:10px 0 14px">${gpa()}</div><div class="small" style="opacity:.8;margin-bottom:18px">Across all eight classes. These are sample grades — not real.</div><button class="btn mint" data-act="tab" data-v="classes">See class details</button></div><div class="bars" aria-label="Grade by class">${allC().map(c => { const g = H.grades[c.key]; return `<div class="b"><i style="--c:${col(c.key)};--h:${Math.round((g.pct - 60) / 40 * 100)}px"></i><span>${abbr[c.key]}</span></div>`; }).join('')}</div></div></section>`;
    const stiles = [['flame', '#EA580C', 'Day streak', S.streak], ['trophy', '#15803D', 'Top grade', H.grades[best.key].letter], ['check', '#2563EB', 'Assignments done', S.doneTotal], ['gem', '#0891B2', 'Points', S.points.toLocaleString()]].map(s => `<div class="stile" style="--c:${s[1]}">${tile(s[0], s[1], true)}<div class="v">${s[3]}</div><div class="k">${s[2]}</div></div>`).join('');
    const wk = H.weekDone, mx = Math.max(...wk), dn = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const drops = `<section class="dark deep"><div class="eyebrow">This week · sample</div><div style="display:flex;gap:24px;margin:14px 0 20px;flex-wrap:wrap">${[[wk.reduce((a, b) => a + b, 0), 'Assignments done'], ['93%', 'Average score'], ['92%', 'On time']].map(n => `<div><div class="dnum">${n[0]}</div><div class="dl">${n[1]}</div></div>`).join('')}</div><div class="bars" style="height:90px">${wk.map((v, i) => `<div class="b${i === 6 ? ' today' : ''}"><i style="--c:#fff;--h:${Math.max(6, Math.round(v / mx * 70))}px;${i === 6 ? '' : 'opacity:.55'}"></i><span>${dn[i]}</span></div>`).join('')}</div><div style="margin-top:20px"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:6px"><span>Next badge: 25 done</span><span>${S.doneTotal} / 25</span></div><div class="pbar" style="background:rgba(255,255,255,.25)"><i style="--c:#A3E635;--p:${(S.doneTotal / 25).toFixed(2)}"></i></div></div></section>`;
    return `<main class="container"><div class="strip-stats">${schipRow()}</div><div class="mt">${hero}</div><div class="cols"><div class="grid g2" style="margin:0">${stiles}</div>${drops}</div><section class="card mt">${chead('chart', '#15803D', 'All grades', sample())}${gradeRows()}<div class="chips" style="margin-top:16px">${tag('A: 90 and up', '#15803D')}${tag('B: 80–89', '#D97706')}${tag('C and below', '#DC2626')}</div></section></main>`;
  }

  /* ---------- student: Courses ---------- */
  function coursesView() {
    const card = (c, type) => { const used = c.cap - c.left, low = c.left <= 8, g = H.courseGroups.filter(x => x.id === c.group)[0]; return `<label class="opt"><input type="${type}" name="${c.group}" value="${esc(c.name)}"${c.group === 'english' || c.group === 'science' || c.group === 'social' ? ' checked' : ''}><span class="bx" style="--c:${c.color}"><span class="tk">${ic('check')}</span><span style="display:flex;gap:12px;align-items:center">${tile(c.icon, c.color, true, true)}<span style="min-width:0"><span class="h3" style="display:block;padding-right:28px">${esc(c.name)}</span><span class="small muted">${type === 'radio' ? g.label + ' · ' : ''}${c.credits} credit</span></span></span><span class="small muted">${esc(c.desc)}</span><span>${pbar(used / c.cap, '', `--c:${c.color}`)}<span class="tiny" style="display:block;margin-top:6px;font-weight:700;color:${low ? 'var(--bad)' : 'var(--muted)'}">${c.left} of ${c.cap} seats left${low ? ' · filling fast' : ''}</span></span></span></label>`; };
    const core = H.courses.filter(c => c.group !== 'electives'), el = H.courses.filter(c => c.group === 'electives');
    return `<main class="container">${banner('Student', { eyebrow: 'Student', title: 'Course sign-up', sub: 'Pick your courses for next year. Your choices go straight to the counselors.', stats: [{ n: '4 + 1–3', l: 'Core + electives', i: 'cap' }] })}<form class="stack mt" data-form="courses" novalidate style="gap:28px"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${sample()}<span class="small muted">Courses, credits and seat counts are sample information.</span></div>` +
      `<div><div class="h2" style="margin-bottom:12px">Core subjects <span class="small muted" style="font-weight:500">— one per subject</span></div><div class="optgrid">${core.map(c => card(c, 'radio')).join('')}<div class="card flat" style="display:grid;gap:10px;align-content:center">${tile('cap', '#006030', true, true)}<div class="h3">How sign-up works</div><div class="small muted">Choose one core course in each subject (math has two choices), then 1–3 electives. A counselor confirms your schedule.</div></div></div></div>` +
      `<div><div class="h2" style="margin-bottom:12px">Electives <span class="small muted" style="font-weight:500">— choose 1 to 3</span></div><div class="optgrid">${el.map(c => card(c, 'checkbox')).join('')}</div></div>` +
      `<div class="card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:space-between"><div><div class="h3">Ready to send?</div><div class="small muted">Counselors will review your picks.</div></div><div class="err" id="c-err" role="alert" style="flex:1 1 100%;order:3"></div><button class="btn grad" type="submit">${ic('send')}Send to counselors</button></div></form></main>`;
  }

  /* ---------- calendar ---------- */
  function streakDays() {
    const set = {}, d = new Date(); d.setHours(0, 0, 0, 0); let n = 0; while (n < S.streak) { d.setDate(d.getDate() - 1); if (d.getDay() !== 0 && d.getDay() !== 6) { set[iso(d)] = 1; n++; } } return set;
  }
  function calGrid(edit) {
    const base = new Date(); base.setHours(0, 0, 0, 0); base.setDate(1); base.setMonth(base.getMonth() + S.calOff);
    const y = base.getFullYear(), mo = base.getMonth(), todayIso = iso(new Date()), startDow = base.getDay(), dim = new Date(y, mo + 1, 0).getDate(), sd = edit ? {} : streakDays(), by = {};
    const put = (k, it) => (by[k] = by[k] || []).push(it);
    S.events.forEach(e => put(e.date, { t: e.title, c: TYPE[e.type], tt: e.type }));
    if (!edit) H.dueSoon.concat(openM()).forEach(x => put(iso(addDays(x.due)), { t: 'Due: ' + x.title, c: col(x.cls), tt: cK(x.cls).name }));
    let cells = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<div class="dow">${d}</div>`).join('');
    const total = Math.ceil((startDow + dim) / 7) * 7;
    for (let i = 0; i < total; i++) { const dt = new Date(y, mo, 1 - startDow + i), id = iso(dt), out = dt.getMonth() !== mo; cells += `<div class="d${out ? ' out' : ''}${id === todayIso ? ' today' : ''}${sd[id] ? ' streak' : ''}"><span class="n">${dt.getDate()}</span>${(by[id] || []).map(it => `<span class="ev" style="--c:${it.c}" title="${esc(it.tt + ': ' + it.t)}"><span>${esc(it.t)}</span></span>`).join('')}</div>`; }
    const list = S.events.filter(e => { const d = parseISO(e.date); return d.getFullYear() === y && d.getMonth() === mo; }).sort((a, b) => a.date < b.date ? -1 : 1);
    const legend = `<div class="chips" style="margin-top:16px">${Object.keys(TYPE).map(t => tag(t, TYPE[t])).join('')}${edit ? '' : allC().map(c => tag(c.name.split(/[ /&]/)[0] + ' due', col(c.key))).join('')}</div>`;
    const agenda = `<section class="card mt">${chead('cal', '#00408F', 'This month', cnt(list.length) + sample())}${list.length ? `<div class="rows${edit ? '' : ' agenda'}">${list.map(e => `<div class="row center">${tile('cal', TYPE[e.type])}<div class="grow"><div class="rt">${esc(e.title)}</div><div class="rs">${esc(fmtD(parseISO(e.date), { weekday: 'long', month: 'short', day: 'numeric' }))}</div></div>${tag(e.type, TYPE[e.type])}${edit ? `<button class="btn circ out sm" data-act="ev-edit" data-id="${e.id}" aria-label="Edit ${esc(e.title)}">${ic('pencil')}</button><button class="btn circ out sm" data-act="ev-del" data-id="${e.id}" aria-label="Delete ${esc(e.title)}">${ic('trash')}</button>` : ''}</div>`).join('')}</div>` : empty('No events this month', edit ? 'Tap + to add one.' : 'Events, half days and testing days will show up here.', 'cal')}</section>`;
    return `<section class="card mt"><div class="chead"><h2 class="h2">${esc(base.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }))}</h2><button class="btn circ out sm" data-act="cal-prev" aria-label="Previous month">${ic('chevL')}</button><button class="btn out sm" data-act="cal-today">Today</button><button class="btn circ out sm" data-act="cal-next" aria-label="Next month">${ic('chevR')}</button></div><div class="cal">${cells}</div>${legend}</section>${agenda}`;
  }
  function calendarView() {
    const d = now(), dow = (d.getDay() + 6) % 7;
    const dots = ['M', 'T', 'W', 'T', 'F'].map((l, i) => `<div class="dlab"><div class="dd${i < dow ? ' on' : ''}${i === dow ? ' today' : ''}">${i < dow ? ic('check') : i === dow ? ic('bolt', 'f') : ''}</div>${l}</div>`).join('');
    return `<main class="container"><section class="card mt" style="display:flex;gap:24px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div><div class="eyebrow">Attendance streak · sample</div><div class="bighead" style="margin-top:6px">You’re on a <b>${S.streak}</b>-day streak</div><div class="muted" style="margin-top:6px">Orange days below are the school days you’ve been on time.</div></div><div class="daydots">${dots}</div></section>${calGrid(false)}</main>`;
  }
  function eventSheet(id) {
    const e = S.events.filter(x => x.id === id)[0] || { title: '', date: iso(addDays(0)), type: 'Event' };
    openSheet('#7C3AED', `<div class="sh"><div class="grow"><h2 class="h2">${id ? 'Edit event' : 'Add an event'}</h2><div class="rs">Events, half days and testing days.</div></div><button class="btn circ out" data-act="close" aria-label="Close">${ic('x')}</button></div><form class="form" data-form="event" data-id="${id || ''}" novalidate><div class="field"><label for="ev-t">Title</label><input class="input" id="ev-t" name="title" value="${esc(e.title)}" placeholder="e.g. Science fair"></div><div class="field"><label for="ev-d">Date</label><input class="input" type="date" id="ev-d" name="date" value="${esc(e.date)}"></div><div class="field"><label for="ev-y">Type</label>${sel('ev-y', 'type', Object.keys(TYPE).map(t => [t, t]), e.type)}</div><div class="err" role="alert"></div><button class="btn primary" type="submit">${id ? 'Save event' : 'Add event'}</button></form>`);
  }

  /* ---------- sheets for work / announcements ---------- */
  function missSheet(id) {
    const x = S.missing.filter(m => m.id === id)[0]; if (!x) return; const c = cK(x.cls), cc = col(x.cls), sent = x.status === 'sent' || x.status === 'accepted';
    openSheet(cc, `<div class="sh">${tile(H.meta[x.cls].icon, cc, true, true)}<div class="grow"><div class="small" style="color:${cc};font-weight:800">${esc(c.name)}</div><h2 class="h2">${esc(x.title)}</h2></div><button class="btn circ out" data-act="close" aria-label="Close">${ic('x')}</button></div><div class="meta" style="margin:0 0 14px"><span class="m ${x.due < 0 ? 'red' : ''}">${ic('cal')}${esc(fmtD(addDays(x.due)))} · ${dueTxt(x.due)}</span>${prio(x.due) ? `<span class="m ${prio(x.due) === 1 ? 'red' : 'org'}">${ic('flag')}Priority ${prio(x.due)}</span>` : ''}<span class="pill">${esc(x.tag || '')}</span><span class="pill">${x.pts} pts</span></div><p style="line-height:1.6;margin-bottom:14px">${esc(x.note)}</p><div class="statrow" style="margin-bottom:16px"><span class="small" style="font-weight:700">Progress</span><div class="grow">${pbar((x.pct || 0) / 100, '', `--c:${cc}`)}</div><span class="small muted">${x.pct || 0}%</span></div><div class="small muted" style="margin-bottom:16px">Teacher: ${esc(c.full)} · ${esc(c.room)}${x.remind && !sent ? ' · Reminder ' + esc(x.remind.toLowerCase()) : ''}</div>` +
      (sent ? `<div class="tag" style="--c:#15803D">${x.status === 'accepted' ? 'Accepted' : 'Sent to ' + esc(c.t) + ' for review'}</div>` : `<button class="btn ok block" data-act="finish" data-id="${x.id}">${ic('check')}I finished this</button>`));
  }
  function annSheet(id) {
    const a = S.ann.filter(x => x.id === id)[0]; if (!a) return; a.unread = false; const c = SRC[a.source];
    openSheet(c, `<div class="sh">${tile(annIc(a.source), c, true, true)}<div class="grow">${tag(a.source, c)}<h2 class="h2" style="margin-top:6px">${esc(a.title)}</h2><div class="rs">${esc(a.author)} · ${ago(a.posted)}</div></div><button class="btn circ out" data-act="close" aria-label="Close">${ic('x')}</button></div><p style="line-height:1.65;margin-bottom:8px">${esc(a.body)}</p>`);
    render(false);
  }
  function announceSheet(src, who, ph) {
    openSheet(SRC[src], `<div class="sh"><div class="grow"><h2 class="h2">${src === 'Henrico district' ? 'District announcement' : src === 'School' ? 'School-wide announcement' : 'New announcement'}</h2><div class="rs">${src === 'Henrico district' ? 'Goes to every school.' : src === 'School' ? 'Posts to every student’s feed.' : 'Shows up in students’ feeds.'}</div></div><button class="btn circ out" data-act="close" aria-label="Close">${ic('x')}</button></div><form class="form" data-form="announce" data-src="${esc(src)}" data-who="${esc(who)}" novalidate><div class="field"><label for="an-t">Title</label><input class="input" id="an-t" name="title" placeholder="${esc(ph[0])}"></div><div class="field"><label for="an-b">Message</label><textarea class="input" id="an-b" name="body" placeholder="${esc(ph[1])}"></textarea><div class="err" role="alert"></div></div><button class="btn primary" type="submit">${ic('send')}Post announcement</button></form>`);
  }
  const PH = { Teacher: ['e.g. Quiz moved to Friday', 'What should students know?'], School: ['e.g. Picture day is Thursday', 'Write the announcement for students and families'], 'Henrico district': ['e.g. Winter weather update', 'Write the announcement for all schools'] };

  /* ---------- other roles ---------- */
  const stile = (i, c, v, k) => `<div class="stile" style="--c:${c}">${tile(i, c, true)}<div class="v">${v}</div><div class="k">${k}</div></div>`;
  function teacherView() {
    if (S.tTab === 'calendar') return `<main class="container">${banner('Teacher', { eyebrow: 'Teacher', title: 'School calendar', sub: 'Add and edit events, half days and testing days.', stats: [{ n: S.events.length, l: 'Events' }], acts: '<button class="btn white" data-act="ev-add">Add an event</button>' })}${calGrid(true)}</main><button class="fab" data-act="ev-add" aria-label="Add event">${ic('plus')}</button>`;
    const pend = S.subs.filter(s => !s.ok), alg = H.classes[1][0];
    const classes = H.teacherSections.map(s => { const b = H.blocks.filter(x => x.slot === s.slot)[0]; return `<div class="row center">${tile('calc', col('alg'), true, true)}<div class="grow"><div class="rt">${esc(alg.name)} · Period ${s.slot}</div><div class="rs">${fmtR(b)} · ${esc(alg.room)}</div></div><span class="pill">${s.students} students</span></div>`; }).join('');
    const q = S.subs.map(s => { const p = s.late >= 3 ? 1 : s.late >= 1 ? 2 : 0, cc = col(s.cls); return `<div class="row${s.ok ? ' past' : ''}"><button class="check${s.ok ? ' on static' : ''}" style="--c:${cc}" data-act="accept" data-id="${s.id}" aria-label="Accept ${esc(s.student)}’s work">${ic('check')}</button><div class="grow"><div class="rt">${esc(s.title)}</div><div class="meta"><span class="m"><span class="dotc" style="--c:${cc}"></span>${esc(s.student)}</span>${p ? `<span class="m ${p === 1 ? 'red' : 'org'}">${ic('flag')}P${p} · ${s.late} day${s.late > 1 ? 's' : ''} late</span>` : ''}${s.ok ? '<span class="m">Accepted</span>' : '<span class="pill">I finished this</span>'}</div></div>${s.ok ? '' : `<button class="btn sm primary" data-act="accept" data-id="${s.id}">Accept</button>`}</div>`; }).join('');
    return `<main class="container">${banner('Teacher', { eyebrow: 'Teacher · demo view', title: 'Your classes today', sub: 'Four sections, announcements and finished work to review.', stats: [{ n: H.teacherSections.reduce((a, s) => a + s.students, 0), l: 'Students', i: 'users' }, { n: pend.length, l: 'To review', i: 'check' }], acts: '<button class="btn white" data-act="announce" data-v="Teacher">New announcement</button>' })}<div class="cols"><section class="card">${chead('book', '#2563EB', 'Class list', sample())}<div class="rows">${classes}</div></section><section class="card">${chead('check', '#047857', 'Grading queue', cnt(pend.length))}${S.subs.length ? `<div class="rows">${q}</div>` : empty('Queue is clear', 'Work students mark as finished appears here.')}</section></div></main><button class="fab" data-act="announce" data-v="Teacher" aria-label="New announcement">${ic('plus')}</button>`;
  }
  const STAT = { 'new': ['New', '#00408F'], review: ['In review', '#D97706'], done: ['Reviewed', '#15803D'] };
  function counselorView() {
    const f = S.filter, list = S.reqs.filter(r => f === 'all' || r.status === f), n = s => S.reqs.filter(r => r.status === s).length;
    const rows = list.map((r, i) => `<div class="row center link" data-act="req" data-id="${r.id}" tabindex="0" role="button"><span class="avt" style="--c:${AV[S.reqs.indexOf(r) % 6]};width:48px;height:48px">${esc(initials(r.student))}</span><div class="grow"><div class="rt">${esc(r.student)} <span class="small muted" style="font-weight:500">· Grade ${r.grade}</span></div><div class="rs clamp1">${esc(r.reason)}</div><div class="tiny muted">${r.courses.length} courses · ${r.daysAgo === 0 ? 'Today' : r.daysAgo === 1 ? 'Yesterday' : r.daysAgo + ' days ago'}</div></div>${tag(STAT[r.status][0], STAT[r.status][1])}${ic('chevR')}</div>`).join('');
    return `<main class="container">${banner('Counselor', { eyebrow: 'Counselor', title: 'Course requests', sub: 'Review next-year course sign-ups sent by students.', stats: [{ n: n('new'), l: 'New', i: 'mail' }, { n: n('review'), l: 'In review', i: 'clock' }, { n: n('done'), l: 'Reviewed', i: 'check' }] })}<div class="chips mt">${[['all', 'All'], ['new', 'New'], ['review', 'In review'], ['done', 'Reviewed']].map(p => `<button class="fpill" data-act="filter" data-v="${p[0]}" aria-pressed="${f === p[0]}">${p[1]}</button>`).join('')}</div><section class="card mt">${chead('file', '#0E7490', 'Sign-up queue', cnt(list.length) + sample())}${list.length ? `<div class="rows">${rows}</div>` : empty('Nothing in this view', 'Try another filter.', 'file')}</section></main>`;
  }
  function reqSheet(id) {
    const r = S.reqs.filter(x => x.id === id)[0]; if (!r) return; const st = STAT[r.status];
    openSheet('#0E7490', `<div class="sh"><span class="avt" style="--c:#0E7490;width:48px;height:48px">${esc(initials(r.student))}</span><div class="grow"><h2 class="h2">${esc(r.student)}</h2><div class="rs">Grade ${r.grade} · ${esc(r.reason)}</div></div><button class="btn circ out" data-act="close" aria-label="Close">${ic('x')}</button></div><div style="margin-bottom:10px">${tag(st[0], st[1])}</div><div class="eyebrow" style="margin-bottom:8px">Requested courses</div><div class="chips" style="margin-bottom:20px">${r.courses.map(c => `<span class="pill">${esc(c)}</span>`).join('')}</div>${r.status === 'done' ? '' : `<button class="btn primary block" data-act="review" data-id="${r.id}">${r.status === 'new' ? 'Start review' : 'Mark reviewed'}</button>`}`);
  }
  function adminView() {
    const att = [['Mon', 96.1], ['Tue', 95.4], ['Wed', 96.8], ['Thu', 94.9], ['Fri', 93.7]], miss = allC().map((c, i) => [c, [14, 22, 9, 17, 12, 6, 11, 4][i]]), school = sortedAnn(a => a.source === 'School'), openR = S.reqs.filter(r => r.status !== 'done').length;
    return `<main class="container">${banner('Admin', { eyebrow: 'Admin / Principal', title: 'School overview', sub: `${H.school.name} · ${H.school.hours}. Announcements and a quick look at the numbers.`, acts: '<button class="btn white" data-act="announce" data-v="School">New announcement</button>' })}` +
      `<div class="grid g4">${stile('users', '#00408F', '842', 'Students')}${stile('pencil', '#047857', '58', 'Teachers')}${stile('check', '#15803D', '95.8%', 'Attendance today')}${stile('file', '#D97706', openR, 'Open course requests')}</div><div class="cols"><section class="card">${chead('chart', '#15803D', 'Attendance this week', sample())}<div class="bars" style="height:150px">${att.map(a => `<div class="b light"><b class="tiny">${a[1]}%</b><i style="--c:${a[1] >= 95 ? '#15803D' : '#D97706'};--h:${Math.round((a[1] - 90) / 8 * 100 + 10)}px"></i><span>${a[0]}</span></div>`).join('')}</div></section><section class="card">${chead('alert', '#DC2626', 'Missing work by class', sample())}${miss.map(x => `<div style="display:grid;grid-template-columns:minmax(0,170px) 1fr 28px;gap:12px;align-items:center;padding:5px 0;font-size:14px;font-weight:600"><span class="clamp1">${esc(x[0].name)}</span>${pbar(x[1] / 22, '', `--c:${col(x[0].key)}`)}<span>${x[1]}</span></div>`).join('')}</section></div>` +
      `<section class="card mt">${chead('bell', '#0E7490', 'School announcements', cnt(school.length))}<div class="grid g2" style="margin:0">${school.map(a => annCard(a, true)).join('')}</div></section></main><button class="fab" data-act="announce" data-v="School" aria-label="New announcement">${ic('plus')}</button>`;
  }
  function centralView() {
    const list = sortedAnn(a => a.source === 'Henrico district');
    return `<main class="container">${banner('Central Office', { eyebrow: 'Central Office', title: 'District announcements', sub: 'Send an announcement to every school in the district.', acts: '<button class="btn white" data-act="announce" data-v="Henrico district">New announcement</button>' })}` +
      `<div class="grid g4">${stile('building', '#006030', H.schools.length, 'Schools')}${stile('users', '#00408F', '5,210', 'Students')}${stile('check', '#15803D', '95.0%', 'Avg attendance')}${stile('bell', '#D97706', list.length, 'Announcements')}</div><div class="cols"><section class="card">${chead('bell', '#006030', 'Sent to all schools', cnt(list.length))}<div class="stack">${list.map(a => annCard(a, true)).join('')}</div></section><section class="card">${chead('building', '#00408F', 'Schools', sample())}<div class="rows">${H.schools.map((s, i) => `<div class="row center"><span class="avt" style="--c:${AV[i % 6]}">${esc(initials(s.name))}</span><div class="grow"><div class="rt clamp1">${esc(s.name)}</div><div class="rs">${s.type} school${s.you ? ' · this school' : ''}</div></div><div style="text-align:right"><div class="small" style="font-weight:700">${s.att}%</div><div class="tiny muted">attendance</div></div></div>`).join('')}</div><p class="tiny muted" style="margin-top:14px">School names other than Hungary Creek are fictional.</p></section></div></main><button class="fab" data-act="announce" data-v="Henrico district" aria-label="New announcement">${ic('plus')}</button>`;
  }
  function parentView() {
    const open = openM(), uns = S.missing.filter(f => !S.signed[f.id]).length;
    return `<main class="container">${banner('Parent', { eyebrow: 'Parent', title: 'Joey’s school life', sub: 'Missing work, grades, announcements and forms to sign.', stats: [{ n: open.length, l: 'Missing work', i: 'alert' }, { n: gpa(), l: 'Sample GPA', i: 'star' }, { n: uns, l: 'Forms to sign', i: 'file' }] })}<div class="cols"><div class="col">${missingCard(true)}<section class="card">${chead('file', '#D97706', 'Makeup forms to sign', cnt(uns))}${S.missing.length ? `<div class="rows">${S.missing.map(f => { const c = cK(f.cls); return `<div class="row center">${tile('file', col(f.cls))}<div class="grow"><div class="rt">Makeup plan — ${esc(c.name)}</div><div class="rs clamp1">${esc(f.title)}</div></div>${S.signed[f.id] ? tag('Signed', '#15803D') : `<button class="btn sm primary" data-act="sign" data-id="${f.id}">Sign form</button>`}</div>`; }).join('')}</div>` : empty('No forms', 'Nothing to sign right now.')}</section></div><div class="col"><section class="card">${chead('chart', '#15803D', 'Grades', tag('GPA ' + gpa(), '#15803D', true) + sample())}${gradeRows()}</section></div></div><section class="card mt">${chead('bell', '#00408F', 'Announcements')}<div class="grid g2" style="margin:0">${sortedAnn().slice(0, 4).map(a => annCard(a, true)).join('')}</div></section></main>`;
  }
  function settingsView() {
    const seg = (a, cur, o) => `<div class="seg">${o.map(x => `<button class="rolepill" data-act="${a}" data-v="${x[0]}" aria-current="${String(cur) === String(x[0])}">${x[1]}</button>`).join('')}</div>`;
    const co = [['live', 'Live clock']].concat(H.blocks.map(b => [String(b.s + 4), `${fmtT(b.s + 4)} — ${b.slot ? 'class block ' + b.slot : b.label}`])).concat([['1000', '4:40 PM — after school']]);
    return `<main class="container">${banner('Settings', { eyebrow: 'Settings', title: 'Settings', sub: 'Appearance, the day schedule and demo controls.' })}<div class="grid g2"><section class="card stack">${chead('sun', '#D97706', 'Appearance')}${seg('theme', S.theme, [['system', 'Match device'], ['light', 'Light'], ['dark', 'Dark']])}<p class="small muted">Follows your device by default. Your choice here overrides it.</p></section><section class="card stack">${chead('cal', '#7C3AED', 'Day schedule', sample())}${seg('dayov', S.dayOv, [['auto', 'Auto'], ['1', 'Day 1'], ['2', 'Day 2']])}<p class="small muted">Auto uses a sample rotation (the real calendar isn’t loaded). Day 1 = periods 1–4, Day 2 = periods 5–8.</p></section><section class="card stack">${chead('clock', '#15803D', 'Demo clock', sample())}<div class="field"><label for="clock">Pretend the time is</label><div class="sel"><select class="input" id="clock" data-clock>${co.map(o => `<option value="${o[0]}"${String(S.clock) === o[0] ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>${ic('chevD')}</div></div><div class="seg"><button class="btn sm out" data-act="demo-streak">Preview streak celebration</button></div></section><section class="card stack">${chead('building', '#00408F', 'School')}<p class="muted">${esc(S.school.name)}<br>${esc(H.school.address)}, ${esc(H.school.city)}</p><div class="seg"><button class="btn out" data-act="reset">Run school setup again</button><button class="btn out" data-act="signout">Sign out</button></div></section></div></main>`;
  }

  /* ---------- auth ---------- */
  function onboardView() {
    const d = S.draft, c = d.colors, sh = (d.name || '').replace(/\s+(Middle|Elementary|High)?\s*School$/i, '') || d.name, mark = d.logo ? `<img src="${esc(d.logo)}" alt="Logo preview">` : logo(c, true);
    const sw = (k, n) => `<label class="swatch"><span class="nm">${n}</span><span class="sw" style="background:${esc(c[k])}"><b>${esc(c[k].toUpperCase())}</b></span><input type="color" name="${k}" value="${esc(c[k])}" aria-label="${n} color"></label>`;
    return `<main class="container"><div class="auth"><div class="split"><div class="left"><div class="stack" style="gap:10px"><div class="eyebrow" style="color:rgba(255,255,255,.8)">Set up your school</div><h1>Make it yours in one minute.</h1><p style="opacity:.92">Pre-filled with Hungary Creek. Another school changes the name, colors and logo — the whole app follows.</p></div><div class="preview" aria-label="Live preview"><div class="pb" style="background:${esc(c.blue)};box-shadow:inset 0 -3px 0 ${esc(c.green)}">${mark}<span>${esc(sh)}</span></div><div class="bd"><div class="ln" style="width:70%"></div><div class="ln" style="width:45%"></div><div style="height:28px;width:120px;border-radius:999px;background:${esc(c.blue)}"></div></div></div></div>` +
      `<form class="right form" data-form="onboard" novalidate><div><h2 class="h2" style="font-size:24px">School details</h2><p class="small muted">You can change any of this later in Settings.</p></div><div class="field"><label for="o-n">School name</label><input class="input" id="o-n" name="name" value="${esc(d.name)}" placeholder="e.g. Hungary Creek Middle School"></div><div class="field"><label for="o-m">Mascot</label><input class="input" id="o-m" name="mascot" value="${esc(d.mascot)}" placeholder="e.g. Cougars"></div><div class="field"><label for="o-t">Motto</label><input class="input" id="o-t" name="motto" value="${esc(d.motto)}" placeholder="Your school motto"></div><div class="field"><span class="lbl">School colors</span><div class="swatches">${sw('blue', 'Primary')}${sw('green', 'Secondary')}${sw('light', 'Accent')}</div></div><div class="field"><span class="lbl">Logo</span><div class="logoup"><div class="bx">${mark}</div><div class="stack" style="gap:6px"><label class="btn sm out" for="o-l">${ic('file')}Upload logo</label><input class="sr" type="file" id="o-l" accept="image/*" data-logo><span class="small muted">PNG, JPG or SVG. Square works best.</span></div></div></div><button class="btn grad block" type="submit">Save and continue</button></form></div></div></main>`;
  }
  function loginView() {
    const s = S.school, sh = shortName(), rest = s.name.replace(sh, '').trim();
    return `<main class="container"><div class="auth"><div class="acard2"><div class="atop">${logo()}<h1>${esc(sh)}<small>${esc(rest || s.address)} · Glen Allen, VA</small></h1><p>${esc(s.mascot)} — ${esc(s.motto)}</p></div><div class="abody"><div class="stack" style="gap:10px"><div class="eyebrow">I am a…</div><div class="roles" role="radiogroup" aria-label="Role">${LOGIN_ROLES.map(r => `<button class="role" role="radio" aria-checked="${S.loginRole === r[0]}" data-act="login-role" data-v="${esc(r[0])}">${tile(r[1], '#00408F')}${esc(r[0])}</button>`).join('')}</div></div><button class="btn ms block" data-act="signin">${MS}Sign in with Microsoft</button><p class="small muted" style="text-align:center">Demo only — no real sign-in. This just continues into the app.</p></div></div></div></main>`;
  }

  /* ---------- render ---------- */
  function view() {
    if (!S.onboarded) return onboardView(); if (!S.signedIn) return loginView();
    let v;
    if (S.tab === 'settings') v = settingsView();
    else if (S.role === 'Student') v = ({ today: todayView, classes: classesView, messages: messagesView, grades: gradesView, courses: coursesView, calendar: calendarView })[S.tab]();
    else v = ({ Teacher: teacherView, Counselor: counselorView, Admin: adminView, 'Central Office': centralView, Parent: parentView })[S.role]();
    return `<div class="shell">${nav()}<div class="pg">${v}${foot()}</div></div>`;
  }
  const foot = () => `<footer class="foot"><div class="container"><b>${esc(S.school.name)}</b>${esc(H.school.address)}, ${esc(H.school.city)} · ${esc(S.school.mascot)} · ${H.school.hours} · Half-day dismissal ${H.school.halfDay}<br>${esc(S.school.motto)}</div></footer>`;
  let io = null;
  function render(animate) {
    const y = window.scrollY, r = document.documentElement.style;
    r.setProperty('--blue', S.school.colors.blue); r.setProperty('--green', S.school.colors.green); r.setProperty('--light', S.school.colors.light);
    if (S.theme === 'system') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', S.theme);
    app.innerHTML = view() + (S.onboarded && S.signedIn ? '' : foot()); renderBar();
    { const cur = app.querySelector('.side .nv[aria-current="true"]'); const sd = app.querySelector('.side'); if (cur && sd && sd.scrollWidth > sd.clientWidth && getComputedStyle(sd).flexDirection === 'row') sd.scrollLeft = Math.max(0, cur.offsetLeft - 16); }
    if (animate) {
      const els = app.querySelectorAll('.card,.subj,.stile,.mission,.lime,.promo,.dark,.banner'); if (io) io.disconnect();
      if ('IntersectionObserver' in window) { io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); els.forEach(el => { el.classList.add('pop'); io.observe(el); }); }
      window.scrollTo(0, 0);
    } else window.scrollTo(0, y);
  }

  /* ---------- actions ---------- */
  const go = (role, tab) => { S.role = role; S.tab = tab || (role === 'Student' ? 'today' : 'x'); S.tTab = 'overview'; render(true); };
  function finish(id) {
    const m = S.missing.filter(x => x.id === id)[0]; if (!m || m.status === 'sent' || m.status === 'accepted') return;
    const c = cK(m.cls); m.status = 'sent'; S.subs.unshift({ id: uid('s'), mid: id, student: H.student, cls: m.cls, title: m.title, late: Math.max(0, -m.due - 1) });
    S.points += 10; S.doneTotal++; const all = openM().length === 0, from = S.streak; if (all) S.streak++;
    closeLayer(); render(false);
    celebrate(all ? { color: '#EA580C', streak: [from, S.streak], title: 'Streak grows!', sub: `All missing work is turned in. Day ${S.streak} in a row.`, chips: [['gem', '+10 points'], ['check', 'Sent to ' + c.t]], btn: 'Keep going' } : { color: col(m.cls), title: 'Nice work!', sub: `“${m.title}” was sent to ${c.t} for review.`, chips: [['gem', '+10 points'], ['check', S.doneTotal + ' done'], ['flame', S.streak + '-day streak']], btn: 'Continue' });
  }
  function fromForm(f) { const o = {}; new FormData(f).forEach((v, k) => { o[k] = o[k] === undefined ? v : [].concat(o[k], v); }); return o; }
  function syncDraft() { const f = document.querySelector('[data-form="onboard"]'); if (!f) return; const o = fromForm(f); Object.assign(S.draft, { name: o.name, mascot: o.mascot, motto: o.motto, colors: { blue: o.blue, green: o.green, light: o.light } }); }

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el) return; const a = el.dataset.act, v = el.dataset.v, id = el.dataset.id;
    if (a === 'sheet-bg') { if (e.target === el) closeLayer(); return; }
    if (el.matches('.check') && el.closest('[data-act="miss"]') && e.target.closest('.check')) e.stopPropagation();
    switch (a) {
      case 'close': closeLayer(); break;
      case 'login-role': S.loginRole = v; render(false); break;
      case 'signin': S.signedIn = true; S.role = v ? v : (S.loginRole === 'Admin/Principal' ? 'Admin' : S.loginRole); S.tab = 'today'; S.tTab = 'overview'; render(true); break;
      case 'role': go(v, 'today'); break;
      case 'tab': S.tab = v; render(true); break;
      case 'ttab': S.tTab = v; render(true); break;
      case 'settings': S.tab = 'settings'; render(true); break;
      case 'goto': { const t = document.getElementById(v); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); break; }
      case 'promo-x': S.promo = false; render(false); break;
      case 'theme': S.theme = v; store('hc_theme', v); render(false); break;
      case 'dayov': S.dayOv = v; render(false); break;
      case 'reset': store('hc_onboarded', null); S.onboarded = false; S.signedIn = false; S.draft = clone({ name: S.school.name, mascot: S.school.mascot, motto: S.school.motto, colors: S.school.colors, logo: S.school.logo }); render(true); break;
      case 'signout': S.signedIn = false; render(true); break;
      case 'demo-streak': celebrate({ color: '#EA580C', streak: [S.streak, S.streak + 1], title: 'Streak milestone!', sub: 'A preview of the streak celebration.', chips: [['gem', '+25 points'], ['flame', (S.streak + 1) + '-day streak']] }); break;
      case 'claim': S.claimed = true; S.points += 25; render(false); celebrate({ color: '#4D7C0F', title: 'Perfect Week!', sub: 'On time every day this week. That badge is yours.', chips: [['gem', '+25 points'], ['trophy', 'Perfect Week badge']], btn: 'Awesome' }); break;
      case 'blk': S.done[id] = v !== '1'; render(false); break;
      case 'miss': missSheet(id); break;
      case 'finish': e.stopPropagation(); finish(id); break;
      case 'cls': classSheet(v); break;
      case 'ann': annSheet(id); break;
      case 'msg-to': closeLayer(); S.role = 'Student'; S.tab = 'messages'; render(true); composeSheet(v); break;
      case 'compose': composeSheet(); break;
      case 'folder': S.folder = v; S.sel = (v === 'inbox' ? S.inbox : S.sent)[0] ? (v === 'inbox' ? S.inbox : S.sent)[0].id : null; render(false); break;
      case 'msg': { S.sel = id; const m = S.inbox.filter(x => x.id === id)[0]; if (m) m.unread = false; render(false); break; }
      case 'msg-back': S.sel = null; render(false); break;
      case 'cal-prev': S.calOff--; render(false); break; case 'cal-next': S.calOff++; render(false); break; case 'cal-today': S.calOff = 0; render(false); break;
      case 'ev-add': eventSheet(''); break; case 'ev-edit': eventSheet(id); break;
      case 'ev-del': S.events = S.events.filter(x => x.id !== id); render(false); toast('Event deleted'); break;
      case 'announce': announceSheet(v, v === 'Teacher' ? 'Teacher (demo)' : v === 'School' ? 'Front office' : 'Henrico County Public Schools', PH[v]); break;
      case 'accept': { const s = S.subs.filter(x => x.id === id)[0]; if (!s || s.ok) break; s.ok = true; if (s.mid) S.missing.forEach(x => { if (x.id === s.mid) x.status = 'accepted'; }); render(false); toast('Accepted — ' + s.student + '’s work is complete'); break; }
      case 'filter': S.filter = v; render(false); break;
      case 'req': reqSheet(id); break;
      case 'review': { const r = S.reqs.filter(x => x.id === id)[0]; r.status = r.status === 'new' ? 'review' : 'done'; closeLayer(); render(false); toast(r.status === 'review' ? 'Review started' : 'Marked reviewed'); break; }
      case 'sign': S.signed[id] = true; render(false); toast('Form signed'); break;
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && layer.innerHTML) closeLayer();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button][data-act]')) { e.preventDefault(); e.target.click(); }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('[data-clock]')) { S.clock = t.value; render(false); }
    else if (t.matches('[data-logo]')) { const f = t.files && t.files[0]; if (!f) return; syncDraft(); const rd = new FileReader(); rd.onload = () => { S.draft.logo = rd.result; render(false); }; rd.readAsDataURL(f); }
    else if (t.closest('[data-form="onboard"]') && t.type === 'color') { syncDraft(); render(false); }
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault(); const k = f.dataset.form, o = fromForm(f), err = f.querySelector('.err'), E = m => { if (err) err.textContent = m; };
    if (k === 'onboard') {
      syncDraft(); if (!S.draft.name.trim()) S.draft.name = H.school.name;
      S.school = Object.assign({}, S.school, { name: S.draft.name.trim(), mascot: S.draft.mascot.trim(), motto: S.draft.motto.trim(), colors: S.draft.colors, logo: S.draft.logo });
      store('hc_onboarded', '1'); store('hc_school', JSON.stringify({ name: S.school.name, mascot: S.school.mascot, motto: S.school.motto, colors: S.school.colors, logo: S.school.logo })); S.onboarded = true; render(true);
    } else if (k === 'compose') {
      if (!String(o.body || '').trim()) return E('Type a message first.');
      const c = allC().filter(x => x.t === o.to)[0]; S.sent.unshift({ id: uid('x'), to: o.to, cls: c ? c.key : null, subject: (o.subject || '').trim() || 'No subject', body: o.body.trim(), when: 'Just now' }); S.folder = 'sent'; S.sel = S.sent[0].id; closeLayer(); S.tab = 'messages'; render(false); toast('Message sent to ' + o.to);
    } else if (k === 'reply') {
      if (!String(o.body || '').trim()) return E('Type a reply first.');
      const m = S.inbox.filter(x => x.id === S.sel)[0]; S.sent.unshift({ id: uid('x'), to: m.from, cls: m.cls, subject: 'Re: ' + m.subject, body: o.body.trim(), when: 'Just now' }); render(false); toast('Reply sent to ' + m.from);
    } else if (k === 'courses') {
      const miss = ['english', 'math', 'science', 'social'].filter(x => !o[x]), el = [].concat(o.electives || []);
      if (miss.length) return E('Pick one course in each core subject.'); if (el.length < 1 || el.length > 3) return E('Pick between 1 and 3 electives.');
      S.reqs.unshift({ id: uid('r'), student: H.student, grade: 7, reason: 'Course selection for next year', daysAgo: 0, courses: [o.english, o.math, o.science, o.social].concat(el), status: 'new' }); S.points += 20;
      celebrate({ color: '#0E7490', title: 'Sent to the counselors!', sub: 'Your course choices are on their way. You’ll hear back soon.', chips: [['gem', '+20 points'], ['cap', (4 + el.length) + ' courses']], btn: 'Done' });
    } else if (k === 'announce') {
      if (!String(o.title || '').trim() || !String(o.body || '').trim()) return E('Add a title and a message.');
      S.ann.push({ id: uid('a'), source: f.dataset.src, author: f.dataset.who, title: o.title.trim(), body: o.body.trim(), posted: new Date().toISOString(), unread: true }); closeLayer(); render(false); toast('Posted — it’s now at the top of the feed');
    } else if (k === 'event') {
      if (!String(o.title || '').trim() || !o.date) return E('Add a title and a date.');
      if (f.dataset.id) S.events.forEach(x => { if (x.id === f.dataset.id) Object.assign(x, { title: o.title.trim(), date: o.date, type: o.type }); }); else S.events.push({ id: uid('e'), date: o.date, title: o.title.trim(), type: o.type });
      closeLayer(); render(false); toast('Event saved');
    }
  });

  /* search */
  const q = document.getElementById('q'), sr = document.getElementById('sr');
  q.addEventListener('input', () => {
    const t = q.value.toLowerCase().trim(); if (t.length < 2) { sr.hidden = true; return; }
    const m = s => String(s).toLowerCase().includes(t), out = [];
    const cl = allC().filter(c => m(c.name) || m(c.t) || m(c.full)), wk = S.missing.concat(H.dueSoon).filter(x => m(x.title)), an = S.ann.filter(a => m(a.title) || m(a.body));
    if (cl.length) out.push('<div class="h">Classes</div>' + cl.map(c => `<button data-act="s-cls" data-v="${c.key}">${tile(H.meta[c.key].icon, col(c.key))}<span>${esc(c.name)}<br><span class="tiny muted">${esc(c.t)} · ${esc(c.room)}</span></span></button>`).join(''));
    if (wk.length) out.push('<div class="h">Work</div>' + wk.map(x => `<button data-act="s-work" data-id="${x.id}">${tile(H.meta[x.cls].icon, col(x.cls))}<span>${esc(x.title)}</span></button>`).join(''));
    if (an.length) out.push('<div class="h">Announcements</div>' + an.map(a => `<button data-act="s-ann" data-id="${a.id}">${tile(annIc(a.source), SRC[a.source])}<span>${esc(a.title)}</span></button>`).join(''));
    sr.innerHTML = out.join('') || '<div class="h">No matches</div>'; sr.hidden = false;
  });
  sr.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act; sr.hidden = true; q.value = ''; S.role = 'Student'; if (a === 's-cls') classSheet(b.dataset.v); else if (a === 's-work') { if (S.missing.some(x => x.id === b.dataset.id)) missSheet(b.dataset.id); else { S.tab = 'calendar'; render(true); } } else if (a === 's-ann') annSheet(b.dataset.id); });
  document.addEventListener('click', e => { if (!e.target.closest('#search')) sr.hidden = true; });

  setInterval(() => { if (S.signedIn && S.role === 'Student' && S.tab === 'today' && S.clock === 'live' && !document.hidden && !layer.innerHTML) render(false); }, 30000);
  render(true);
})();
