/* Hungary Creek dashboard — UI-only demo (no backend, no real sign-in). */
(function () {
  'use strict';
  const H = window.HC;
  const app = document.getElementById('app'), layer = document.getElementById('layer'), top = document.getElementById('top');
  const ROLES = ['Student', 'Teacher', 'Counselor', 'Admin', 'Central Office', 'Parent'];
  const LOGIN_ROLES = [['Student', 'book'], ['Teacher', 'pencil'], ['Counselor', 'chat'], ['Admin/Principal', 'building'], ['Central Office', 'globe'], ['Parent', 'users']];
  const SRC = { 'Teacher': '#6B9AF0', 'Henrico district': '#4DBDB3', 'School': '#B79AEA' };
  const TYPE = { 'Event': '#00408F', 'Half day': '#D97706', 'Testing': '#7C3AED' };
  const AV = ['#2563EB', '#059669', '#7C3AED', '#DB2777', '#0891B2', '#D97706'];
  const GREY = '#8E8B84';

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

  /* ---------- small components ---------- */
  const tile = (icon, c) => `<span class="tile" style="--c:${c}">${ic(icon)}</span>`;
  const tag = (t, c) => `<span class="tag" style="--c:${c}">${esc(t)}</span>`;
  const col = k => H.meta[k].color;
  const ph = (title, sub, act) => `<div class="ph"><div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>${act || ''}</div>`;
  const card = (title, body, o) => { o = o || {}; return `<section class="card"><div class="ch"><h2>${esc(title)}</h2>${o.count != null ? `<span class="cnt">${o.count}</span>` : ''}${o.right || ''}</div>${body}</section>`; };
  const empty = (icon, t, s, btn) => `<div class="empty"><div class="bx">${ic(icon)}</div><div class="t">${esc(t)}</div><div class="s">${esc(s)}</div>${btn || ''}</div>`;
  const sel = (id, name, opts, cur) => `<div class="sel"><select class="input" id="${id}" name="${name}">${opts.map(o => `<option value="${esc(o[0])}"${String(cur) === String(o[0]) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>${ic('chevD')}</div>`;
  const pbar = (p, cls, c) => `<div class="bar ${cls || ''}" style="--p:${Math.max(0, Math.min(1, p)).toFixed(3)};${c ? '--c:' + c : ''}"><i></i></div>`;
  const logo = (c, noImg) => {
    c = c || S.school.colors;
    if (S.school.logo && !noImg) return `<img src="${esc(S.school.logo)}" alt="">`;
    return `<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14" fill="${esc(c.green)}"/><g fill="${esc(c.light)}"><ellipse cx="8" cy="12" rx="1.9" ry="2.4" transform="rotate(-20 8 12)"/><ellipse cx="12" cy="8.2" rx="1.9" ry="2.5"/><ellipse cx="16.4" cy="8.2" rx="1.9" ry="2.5"/><ellipse cx="20.2" cy="12" rx="1.9" ry="2.4" transform="rotate(20 20.2 12)"/><path d="M14 13.4c-3 0-5.7 3.2-5.7 5.5 0 1.6 1.3 2.3 2.8 2.3 1.2 0 1.8-.5 2.9-.5s1.7.5 2.9.5c1.5 0 2.8-.7 2.8-2.3 0-2.3-2.7-5.5-5.7-5.5z"/></g></svg>`;
  };

  /* ---------- state ---------- */
  let saved = {}; try { saved = JSON.parse(store('hc_school') || '{}'); } catch (e) {}
  const S = {
    onboarded: store('hc_onboarded') === '1', signedIn: false, role: 'Student', tab: 'today', tTab: 'overview', loginRole: 'Student',
    school: Object.assign(clone(H.school), saved), theme: store('hc_theme') || 'dark', menu: false,
    missing: clone(H.missing), ann: clone(H.announcements), events: clone(H.events), subs: clone(H.submissions), reqs: clone(H.requests),
    inbox: clone(H.inbox), sent: clone(H.sent), signed: {}, calOff: 0, filter: 'all', folder: 'inbox', sel: 'i1', reading: false, annAll: false,
    pick: { english: null, math: null, science: null, social: null, el: [] }, reqSent: false, notif: { ann: true, msg: true, due: true }, toastT: null
  };
  S.school.colors = Object.assign({}, H.school.colors, S.school.colors);
  const draftOf = () => clone({ name: S.school.name, mascot: S.school.mascot, motto: S.school.motto, colors: S.school.colors, logo: S.school.logo });
  S.draft = draftOf();
  const shortName = () => S.school.name.replace(/\s+(Middle|Elementary|High)?\s*School$/i, '') || S.school.name;

  /* ---------- time / classes ---------- */
  const now = () => new Date();
  const mins = d => d.getHours() * 60 + d.getMinutes();
  const fmtT = m => { const h = Math.floor(m / 60), mm = m % 60; return ((h + 11) % 12 + 1) + ':' + String(mm).padStart(2, '0') + ' ' + (h < 12 ? 'AM' : 'PM'); };
  const fmtRng = (s, e) => { const a = fmtT(s), b = fmtT(e); return a.slice(-2) === b.slice(-2) ? a.slice(0, -3) + '–' + b : a + '–' + b; };
  const addDays = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
  const fmtD = (d, o) => d.toLocaleDateString('en-US', o || { weekday: 'short', month: 'short', day: 'numeric' });
  const parseISO = s => { const p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  /* Sample rotation (the real rotation calendar is not loaded): alternates each weekday, Mon Dec 7 2026 = Day 1. */
  function schoolDay(d) {
    const a = new Date(2026, 11, 7), x = new Date(d.getFullYear(), d.getMonth(), d.getDate()), days = Math.round((x - a) / H.DAY), dow = ((days % 7) + 7) % 7;
    if (dow > 4) return null;
    return ((Math.floor(days / 7) * 5 + dow) % 2 + 2) % 2 === 0 ? 1 : 2;
  }
  const allC = () => H.classes[1].map(c => Object.assign({ day: 1 }, c)).concat(H.classes[2].map(c => Object.assign({ day: 2 }, c)));
  const cK = k => allC().filter(c => c.key === k)[0];
  const blockOf = c => H.blocks.filter(b => b.slot === c.slot)[0];
  const dueTxt = n => n < -1 ? Math.abs(n) + ' days overdue' : n === -1 ? '1 day overdue' : n === 0 ? 'Due today' : n === 1 ? 'Due tomorrow' : 'Due in ' + n + ' days';
  const ago = i => { const h = (Date.now() - new Date(i).getTime()) / 36e5; return h < 1 ? 'Just now' : h < 24 ? Math.floor(h) + 'h ago' : Math.floor(h / 24) + 'd ago'; };
  const band = p => p >= 90 ? 'ga' : p >= 80 ? 'gb' : 'gc';
  const PTS = { 'A+': 4, 'A': 4, 'A−': 3.7, 'B+': 3.3, 'B': 3 };
  const gpa = () => (allC().reduce((a, c) => a + (PTS[H.grades[c.key].letter] || 0), 0) / 8).toFixed(2);
  const openM = () => S.missing.filter(x => x.status !== 'sent' && x.status !== 'accepted');
  const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('');
  const sortedAnn = f => S.ann.filter(f || (() => true)).sort((a, b) => new Date(b.posted) - new Date(a.posted));
  const teachers = () => allC().map(c => [c.t, c.t + ' — ' + c.name]).concat([[H.advisory.t, H.advisory.t + ' — Advisory']]);

  /* ---------- dialog / toast ---------- */
  function openDlg(html) { layer.innerHTML = `<div class="scrim" data-act="scrim"><div class="dlg" role="dialog" aria-modal="true">${html}</div></div>`; const f = layer.querySelector('input:not([type=hidden]),textarea,select'); if (f) f.focus(); }
  function closeDlg() { layer.innerHTML = ''; }
  const dh = (title, sub, icon) => `<div class="dh">${icon || ''}<div class="grow"><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div><button class="iconbtn" data-act="close" aria-label="Close">${ic('x')}</button></div>`;
  function toast(msg) {
    document.querySelectorAll('.toast').forEach(t => t.remove());
    const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = ic('check') + esc(msg); document.body.appendChild(t);
    clearTimeout(S.toastT); S.toastT = setTimeout(() => t.remove(), 2600);
  }

  /* ---------- header + section tabs ---------- */
  function renderTop() {
    let right = '';
    if (S.signedIn) right = `<div class="rolewrap"><button class="rolebtn" data-act="rolemenu" aria-haspopup="true" aria-expanded="${S.menu}">${esc(S.role)}${ic('chevD')}</button>${S.menu ? `<div class="menu" role="menu">${ROLES.map(r => `<button role="menuitem" data-act="role" data-v="${r}" aria-current="${r === S.role}">${r}${r === S.role ? ic('check') : ''}</button>`).join('')}</div>` : ''}</div><button class="iconbtn" data-act="settings" aria-label="Settings">${ic('cog')}</button>`;
    top.innerHTML = `<div class="brand">${logo()}<span>${esc(shortName())}</span></div><div class="sp"></div>${right}`;
  }
  function tabbar() {
    const T = S.role === 'Student' ? [['today', 'Today'], ['classes', 'Classes'], ['messages', 'Messages'], ['grades', 'Grades'], ['courses', 'Course sign-up'], ['calendar', 'Calendar']] : S.role === 'Teacher' ? [['overview', 'Overview'], ['calendar', 'Calendar']] : null;
    if (!T) return '';
    const cur = S.role === 'Student' ? S.tab : S.tTab;
    return `<div class="tabbar"><div class="wrap"><nav class="tabs" aria-label="Sections">${T.map(t => `<button class="tab" data-act="${S.role === 'Student' ? 'tab' : 'ttab'}" data-v="${t[0]}" aria-current="${cur === t[0]}">${t[1]}</button>`).join('')}</nav></div></div>`;
  }

  const SEC = { Student: [['today', 'Today', 'sun'], ['classes', 'Classes', 'book'], ['messages', 'Messages', 'mail'], ['grades', 'Grades', 'chart'], ['courses', 'Course sign-up', 'cap'], ['calendar', 'Calendar', 'cal']], Teacher: [['overview', 'Overview', 'check'], ['calendar', 'Calendar', 'cal']], Counselor: [['x', 'Course requests', 'inbox']], Admin: [['x', 'School overview', 'chart']], 'Central Office': [['x', 'District overview', 'building']], Parent: [['x', 'School life', 'users']] };
  function meCard() {
    const who = { Student: [H.studentFull, shortName()], Parent: [H.studentFull, 'Parent view'], Teacher: ['Abir Abielmona', 'Algebra I'], Admin: ['Dr. Elizabeth P. Terrier', 'Principal'] }[S.role] || [S.role, shortName()];
    return `<div class="me"><span class="av">${esc(initials(who[0]))}</span><div><b>${esc(who[0])}</b><span class="s">${esc(who[1])}</span></div></div>`;
  }
  function sidebar() {
    const cur = S.role === 'Student' ? S.tab : S.role === 'Teacher' ? S.tTab : 'x', act = S.role === 'Student' ? 'tab' : 'ttab';
    return `<aside class="side" aria-label="Navigation"><div class="sh">${esc(S.role)}</div>${SEC[S.role].map(t => `<button class="nv" ${SEC[S.role].length > 1 ? `data-act="${act}" data-v="${t[0]}"` : ''} aria-current="${cur === t[0]}">${ic(t[2])}${t[1]}</button>`).join('')}${meCard()}</aside>`;
  }

  /* ---------- shared lists ---------- */
  function annList(list, limit) {
    const shown = S.annAll || !limit ? list : list.slice(0, limit);
    if (!list.length) return empty('bell', 'No announcements yet', 'New announcements from teachers and the district will show up here.');
    return `<div class="rows">${shown.map(a => `<article class="row top2"><div class="grow"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:4px">${tag(a.source, SRC[a.source])}<span class="sub">${esc(a.author)} · ${ago(a.posted)}</span></div><div class="t">${esc(a.title)}</div><div class="s" style="font-size:14px;line-height:1.55">${esc(a.body)}</div></div></article>`).join('')}</div>` +
      (limit && list.length > limit ? `<div style="padding-top:12px"><button class="btn out" data-act="ann-all">${S.annAll ? 'Show fewer' : 'Show all ' + list.length}</button></div>` : '');
  }
  function gradeRows() {
    return `<div class="rows">${allC().map(c => { const g = H.grades[c.key], b = band(g.pct); return `<div class="grow8"><div class="nm">${tile(H.meta[c.key].icon, col(c.key))}<div class="grow"><div class="t">${esc(c.name)}</div><div class="s">${esc(c.t)}</div></div></div><div class="grade">${esc(g.letter)}</div>${pbar(g.pct / 100, b)}<div class="pc">${g.pct}%</div></div>`; }).join('')}</div>`;
  }

  /* ---------- student: Today ---------- */
  function blockInfo(b, sd) {
    if (b.advisory) return { t: 'Advisory', s: `${H.advisory.t} · ${H.advisory.room}`, c: GREY };
    if (!b.slot) return { t: b.label, s: 'Doors open for students', c: GREY };
    const c = H.classes[sd][b.slot - 1];
    return { t: c.name, s: `Period ${b.slot + (sd === 2 ? 4 : 0)} · ${c.t} · ${c.room}${b.note ? '<br>' + esc(b.note) : ''}`, c: col(c.key), raw: true };
  }
  function scheduleCard() {
    const d = now(), sd = schoolDay(d), m = mins(d);
    if (!sd) return card('Today’s schedule', empty('cal', 'No school today', 'Classes pick up again on the next school day.'));
    let html = '', placed = false;
    const line = `<div class="nowline">Now · ${fmtT(m)}</div>`;
    H.blocks.forEach(b => {
      const cur = m >= b.s && m < b.e;
      if (!placed && (cur || m < b.s)) { html += line; placed = true; }
      const i = blockInfo(b, sd);
      html += `<div class="blk${cur ? ' now' : ''}${m >= b.e ? ' past' : ''}"><span class="tm">${fmtRng(b.s, b.e)}</span><span class="bar3" style="--c:${i.c}"></span><div class="grow"><div class="t">${esc(i.t)}</div><div class="s">${i.raw ? i.s : esc(i.s)}</div></div></div>`;
    });
    if (!placed) html += line;
    return card('Today’s schedule', `<div>${html}</div>`);
  }
  function missRow(m, parent) {
    const c = cK(m.cls), sent = m.status === 'sent';
    const act = parent ? '' : sent ? '' : `<button class="btn out" data-act="finish" data-id="${m.id}">I finished this</button>`;
    const sub = sent ? `${ic('check')} Sent to ${esc(c.t)} for review` : `<span class="od">${dueTxt(m.due)}</span> · ${esc(c.name)} · ${esc(fmtD(addDays(m.due)))}`;
    return `<div class="row top2${parent ? '' : ' link'}" ${parent ? '' : `data-act="miss" data-id="${m.id}" role="button" tabindex="0"`} style="flex-wrap:wrap"><span class="dot" style="--c:${col(m.cls)}"></span><div class="grow"><div class="t">${esc(m.title)}</div><div class="s">${sub}</div></div>${act}</div>`;
  }
  function missingCard(parent) {
    const list = S.missing.filter(x => x.status !== 'accepted'), n = openM().length;
    return card('Missing work', list.length ? `<div class="rows">${list.map(m => missRow(m, parent)).join('')}</div>` : empty('check', 'All caught up', 'There is no missing work right now.'), { count: n });
  }
  function dueCard() {
    const list = H.dueSoon.slice().sort((a, b) => a.due - b.due);
    return card('Due in the next 7 days', `<div class="rows">${list.map(x => `<div class="row top2"><span class="dot" style="--c:${col(x.cls)}"></span><div class="grow"><div class="t">${esc(x.title)}</div><div class="s">${esc(cK(x.cls).name)} · ${esc(fmtD(addDays(x.due)))}</div></div><span class="sub">${x.due === 1 ? 'Tomorrow' : 'In ' + x.due + ' days'}</span></div>`).join('')}</div>`, { count: list.length });
  }
  function todayView() {
    const d = now(), sd = schoolDay(d), h = d.getHours(), g = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    return ph(`${g}, ${H.student}`, `${fmtD(d, { weekday: 'long', month: 'long', day: 'numeric' })} · ${sd ? 'Day ' + sd : 'No school today'}`) +
      `<div class="g2"><div class="col">${scheduleCard()}${dueCard()}</div><div class="col">${missingCard()}${card('Announcements', annList(sortedAnn(), 4), { count: S.ann.length })}</div></div>`;
  }

  /* ---------- student: Classes ---------- */
  function nextDue(k) {
    const m = openM().filter(x => x.cls === k)[0]; if (m) return `<span class="od">Missing</span> · ${esc(m.title)} (${dueTxt(m.due).toLowerCase()})`;
    const x = H.dueSoon.filter(y => y.cls === k)[0]; if (x) return `Next due · ${esc(x.title)} · ${esc(fmtD(addDays(x.due)))}`;
    return 'Nothing due this week.';
  }
  function classesView() {
    const cards = allC().map(c => { const g = H.grades[c.key]; return `<button class="cls" style="--c:${col(c.key)}" data-act="cls" data-v="${c.key}"><div class="hd">${tile(H.meta[c.key].icon, col(c.key))}<div class="grow"><div class="nm">${esc(c.name)}</div><div class="s">${esc(c.t)} · ${esc(c.room)}</div></div></div><div class="gr"><span class="grade" style="min-width:0">${esc(g.letter)}</span>${pbar(g.pct / 100, band(g.pct))}<b>${g.pct}%</b></div><div class="nx">${nextDue(c.key)}</div></button>`; }).join('');
    const adv = `<button class="cls" style="--c:${GREY}" data-act="cls" data-v="adv"><div class="hd">${tile('users', GREY)}<div class="grow"><div class="nm">Advisory</div><div class="s">${esc(H.advisory.t)} · ${esc(H.advisory.room)}</div></div></div><div class="nx">Every school day · 8:35–9:05 AM</div></button>`;
    return ph('Classes', 'Your eight classes and advisory. Tap a class for details.') + `<div class="g3">${cards}${adv}</div>`;
  }
  function classDlg(k) {
    if (k === 'adv') return openDlg(dh('Advisory', `${H.advisory.full} · ${H.advisory.room}`, tile('users', GREY)) + `<div class="sub" style="font-size:14px">Every school day, 8:35–9:05 AM.</div><div class="acts"><button class="btn" data-act="msg-to" data-v="${esc(H.advisory.t)}">Message ${esc(H.advisory.t)}</button><button class="btn pri" data-act="close">Done</button></div>`);
    const c = cK(k), g = H.grades[k], b = blockOf(c), items = openM().filter(x => x.cls === k).map(x => ({ t: x.title, s: dueTxt(x.due), od: 1 })).concat(H.dueSoon.filter(x => x.cls === k).map(x => ({ t: x.title, s: fmtD(addDays(x.due)) })));
    openDlg(dh(c.name, `${c.full} · ${c.room}`, tile(H.meta[k].icon, col(k))) +
      `<div class="sub" style="font-size:14px">Day ${c.day}, Period ${c.slot + (c.day === 2 ? 4 : 0)} · ${fmtRng(b.s, b.e)}</div>` +
      `<div><div style="display:flex;justify-content:space-between;margin-bottom:6px"><span class="t">Grade ${esc(g.letter)}</span><span class="sub">${g.pct}%</span></div>${pbar(g.pct / 100, band(g.pct))}</div>` +
      (items.length ? `<div class="rows">${items.map(i => `<div class="row"><div class="grow"><div class="t">${esc(i.t)}</div><div class="s${i.od ? ' od' : ''}">${esc(i.s)}</div></div></div>`).join('')}</div>` : `<div class="sub">Nothing due this week.</div>`) +
      `<div class="acts"><button class="btn" data-act="msg-to" data-v="${esc(c.t)}">Message ${esc(c.t)}</button><button class="btn pri" data-act="close">Done</button></div>`);
  }

  /* ---------- student: Messages ---------- */
  const firstSentence = t => { const m = t.match(/^.*?[.!?](?=\s|$)/); return m ? m[0] : t; };
  function messagesView() {
    const box = S.folder === 'inbox' ? S.inbox : S.sent, m = box.filter(x => x.id === S.sel)[0] || null, unreadN = S.inbox.filter(x => x.unread).length;
    const rows = box.map(x => { const who = x.from || x.to, c = x.cls ? col(x.cls) : GREY; return `<button class="mrow${x.unread ? ' un' : ''}" data-act="open-msg" data-id="${x.id}" aria-current="${m && m.id === x.id && S.reading}"><span class="av" style="--c:${c}">${esc(initials(who.replace(/^(Ms|Mr)\.\s*/, '')))}</span><div class="grow"><div class="top3"><span class="who">${esc(who)}${x.unread ? '<span class="ud" title="Unread"></span>' : ''}</span><span class="when">${esc(x.when)}</span></div><div class="subj">${esc(x.subject)}</div><div class="pv">${esc(firstSentence(x.body))}</div></div></button>`; }).join('');
    const pane = m ? `<div class="pane"><button class="btn out back" data-act="back-msg">${ic('chevL')}Back</button><div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px">${m.cls ? tag(cK(m.cls).name, col(m.cls)) : ''}<span class="sub">${S.folder === 'inbox' ? 'From ' + esc(m.from) : 'To ' + esc(m.to)} · ${esc(m.when)}</span></div><h2>${esc(m.subject)}</h2></div><div class="body">${esc(m.body)}</div>${S.folder === 'inbox' ? `<form class="form" data-form="reply"><div class="field"><label for="rp">Reply to ${esc(m.from)}</label><textarea class="input" id="rp" name="body" placeholder="Write a reply…" required></textarea></div><div><button class="btn pri lg" type="submit">${ic('send')}Send reply</button></div></form>` : ''}</div>` : `<div class="pane">${empty('mail', 'Select a message', 'Choose a message from the list to read it.')}</div>`;
    return ph('Messages', `${S.inbox.length} in your inbox · ${unreadN} unread`, `<button class="btn pri lg" data-act="compose">${ic('plus')}New message</button>`) +
      `<div class="mail" data-show="${S.reading ? 'pane' : 'list'}"><div class="list"><div class="lh"><div class="seg"><button data-act="folder" data-v="inbox" aria-current="${S.folder === 'inbox'}">Inbox</button><button data-act="folder" data-v="sent" aria-current="${S.folder === 'sent'}">Sent</button></div></div>${rows || empty('mail', 'Nothing here yet', 'Messages you send will show up here.')}</div>${pane}</div>`;
  }
  function composeDlg(to) {
    openDlg(dh('New message', 'Send a message to one of your teachers.') + `<form class="form" data-form="compose"><div class="field"><label for="c-to">To</label>${sel('c-to', 'to', teachers(), to || H.classes[1][0].t)}</div><div class="field"><label for="c-s">Subject</label><input class="input" id="c-s" name="subject" placeholder="e.g. Question about tonight’s homework" required></div><div class="field"><label for="c-b">Message</label><textarea class="input" id="c-b" name="body" placeholder="Write your message…" required></textarea></div><div class="acts"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">${ic('send')}Send</button></div></form>`);
  }

  /* ---------- student: Grades ---------- */
  function gradesView() {
    return ph('Grades', `Current GPA ${gpa()} · eight classes`) + card('All classes', gradeRows());
  }

  /* ---------- student: Course sign-up ---------- */
  const CORE = ['english', 'math', 'science', 'social'], GLBL = { english: 'English', math: 'Math', science: 'Science', social: 'Social studies' };
  function pickReady() { return CORE.every(g => S.pick[g]) && S.pick.el.length >= 1 && S.pick.el.length <= 3; }
  function courseOpt(c, type) {
    const low = c.left <= 8, on = type === 'radio' ? S.pick[c.group] === c.id : S.pick.el.indexOf(c.id) > -1;
    return `<label class="opt"><input type="${type}" name="${c.group}" value="${c.id}" data-pick="${c.group}"${on ? ' checked' : ''}><div class="bx" style="--c:${c.color}"><div style="display:flex;gap:12px;align-items:center">${tile(c.icon, c.color)}<div class="grow"><div class="t">${esc(c.name)}</div><div class="s">${type === 'radio' ? esc(GLBL[c.group]) + ' · ' : ''}${c.credits} credit</div></div><span class="tk">${ic('check')}</span></div><div class="desc">${esc(c.desc)}</div><div><div class="seats">${c.left} of ${c.cap} seats left</div>${pbar(c.left / c.cap, '', low ? 'var(--amber)' : 'var(--muted)')}</div></div></label>`;
  }
  function coursesView() {
    const core = H.courses.filter(c => c.group !== 'electives'), el = H.courses.filter(c => c.group === 'electives');
    const how = `<div class="card how"><div class="ch"><h2>How it works</h2></div><div class="rows">${['Choose one course in each required subject.', 'Choose one to three electives.', 'Send your request. A counselor confirms your schedule.'].map((t, i) => `<div class="row top2"><span class="cnt">${i + 1}</span><div class="s" style="font-size:14px;margin:0;color:var(--text)">${t}</div></div>`).join('')}</div></div>`;
    const act = S.reqSent ? `<button class="btn lg" disabled>${ic('check')}Request sent</button>` : `<button class="btn pri lg" data-act="send-req"${pickReady() ? '' : ' disabled'}>Send request</button>`;
    return ph('Course sign-up', S.reqSent ? 'Your request is with the counselors.' : 'Pick your courses for next year.', act) +
      `<div class="gl" style="margin-top:0">Required courses <small>one per subject</small></div><div class="opts g3x">${core.map(c => courseOpt(c, 'radio')).join('')}${how}</div><div class="gl">Electives <small>choose 1 to 3 · ${S.pick.el.length} chosen</small></div><div class="opts g3x">${el.map(c => courseOpt(c, 'checkbox')).join('')}</div>`;
  }

  /* ---------- calendar ---------- */
  function calCard(edit) {
    const base = new Date(); base.setHours(0, 0, 0, 0); base.setDate(1); base.setMonth(base.getMonth() + S.calOff);
    const y = base.getFullYear(), mo = base.getMonth(), first = new Date(y, mo, 1), start = new Date(y, mo, 1 - first.getDay()), last = new Date(y, mo + 1, 0);
    const weeks = Math.ceil((first.getDay() + last.getDate()) / 7), today = iso(new Date()), byDay = {};
    S.events.forEach(e => { (byDay[e.date] = byDay[e.date] || []).push(e); });
    let cells = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(x => `<div class="dow">${x}</div>`).join('');
    for (let i = 0; i < weeks * 7; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i); const k = iso(d), ev = byDay[k] || [];
      cells += `<div class="d${d.getMonth() !== mo ? ' out' : ''}${k === today ? ' today' : ''}"><span class="n" ${k === today ? 'aria-label="Today"' : ''}>${d.getDate()}</span>${ev.map(e => edit ? `<button class="ev" style="--c:${TYPE[e.type]}" data-act="ev" data-id="${e.id}">${esc(e.title)}</button>` : `<div class="ev" style="--c:${TYPE[e.type]}">${esc(e.title)}</div>`).join('')}<div class="evdots">${ev.map(e => `<i style="--c:${TYPE[e.type]}"></i>`).join('')}</div></div>`;
    }
    const inMonth = S.events.filter(e => { const d = parseISO(e.date); return d.getFullYear() === y && d.getMonth() === mo; }).sort((a, b) => a.date.localeCompare(b.date));
    const legend = `<div class="legend">${Object.keys(TYPE).map(t => `<span style="--c:${TYPE[t]}"><i></i>${t}</span>`).join('')}</div>`;
    const list = inMonth.length ? `<div class="rows">${inMonth.map(e => `<div class="row"><div style="width:96px;flex:none" class="sub">${esc(fmtD(parseISO(e.date)))}</div><div class="grow t">${esc(e.title)}</div>${tag(e.type, TYPE[e.type])}</div>`).join('')}</div>` : empty('cal', 'No events this month', edit ? 'Add one and it shows for every student.' : 'Check back later for new school events.', edit ? `<button class="btn" data-act="add-ev">Add event</button>` : '');
    return `<section class="card"><div class="calnav"><h2>${base.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h2>${legend}<button class="iconbtn" data-act="cal" data-v="-1" aria-label="Previous month">${ic('chevL')}</button><button class="btn out" data-act="cal" data-v="0">Today</button><button class="iconbtn" data-act="cal" data-v="1" aria-label="Next month">${ic('chevR')}</button></div><div class="cal">${cells}</div></section><div style="height:16px"></div>${card('This month', list, { count: inMonth.length })}`;
  }
  const calendarView = () => ph('Calendar', 'School events, half days and testing.') + calCard(false);
  function eventDlg(id) {
    const e = S.events.filter(x => x.id === id)[0] || { title: '', date: iso(new Date()), type: 'Event' };
    openDlg(dh(id ? 'Edit event' : 'Add event', 'Students see this on their calendar.') + `<form class="form" data-form="event" data-id="${id || ''}"><div class="field"><label for="e-t">Title</label><input class="input" id="e-t" name="title" value="${esc(e.title)}" placeholder="e.g. Spring concert" required></div><div class="field"><label for="e-d">Date</label><input class="input" id="e-d" type="date" name="date" value="${esc(e.date)}" required></div><div class="field"><label for="e-y">Type</label>${sel('e-y', 'type', Object.keys(TYPE).map(t => [t, t]), e.type)}</div><div class="acts">${id ? `<button class="btn" type="button" data-act="ev-del" data-id="${id}">Delete</button>` : ''}<button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">${id ? 'Save' : 'Add event'}</button></div></form>`);
  }

  /* ---------- teacher ---------- */
  function teacherView() {
    if (S.tTab === 'calendar') return ph('Calendar', 'School events, half days and testing.', `<button class="btn pri lg" data-act="add-ev">${ic('plus')}Add event</button>`) + calCard(true);
    const d = now(), sd = schoolDay(d), a = H.classes[1][0];
    const act = `<button class="btn pri lg" data-act="announce" data-v="Teacher">${ic('plus')}New announcement</button>`;
    const secs = sd ? H.blocks.filter(b => b.slot).map((b, i) => `<div class="row"><span class="dot" style="--c:${col('alg')}"></span><div class="grow"><div class="t">Algebra I · Period ${b.slot + (sd === 2 ? 4 : 0)}</div><div class="s">${fmtRng(b.s, b.e)} · ${esc(a.room)}</div></div><span class="sub">${H.teacherSections[sd][i]} students</span></div>`).join('') : '';
    const q = S.subs.filter(s => !s.accepted);
    const queue = q.length ? `<div class="rows">${q.map(s => `<div class="row top2" style="flex-wrap:wrap"><span class="av" style="--c:${AV[s.student.length % 6]}">${esc(initials(s.student))}</span><div class="grow"><div class="t">${esc(s.title)}</div><div class="s">${esc(s.student)} · <span class="od">${dueTxt(s.due).replace('overdue', 'late')}</span> · ${esc(fmtD(addDays(s.due)))}</div></div><button class="btn out" data-act="accept" data-id="${s.id}">Accept</button></div>`).join('')}</div>` : empty('check', 'Nothing to grade', 'Finished work from students shows up here for one-tap review.');
    return ph('Your classes today', `${a.full} · Algebra I · ${sd ? 'Day ' + sd : 'No school today'}`, act) +
      `<div class="g2">${card('Class list', sd ? `<div class="rows">${secs}</div>` : empty('cal', 'No classes today', 'Your sections return on the next school day.'))}${card('Grading queue', queue, { count: q.length })}</div>`;
  }
  function announceDlg(source) {
    const lbl = { Teacher: 'your students', School: 'the whole school', 'Henrico district': 'every school in the district' }[source];
    openDlg(dh('New announcement', `Visible to ${lbl}.`) + `<form class="form" data-form="announce" data-v="${esc(source)}"><div class="field"><label for="n-t">Title</label><input class="input" id="n-t" name="title" placeholder="e.g. Field trip permission slips" required></div><div class="field"><label for="n-b">Message</label><textarea class="input" id="n-b" name="body" placeholder="Write what families and students need to know…" required></textarea></div><div class="acts"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Post announcement</button></div></form>`);
  }

  /* ---------- counselor ---------- */
  const ST = { new: ['New', '#6B9AF0'], review: ['In review', '#D97706'], done: ['Reviewed', '#22A559'] };
  function counselorView() {
    const list = S.reqs.filter(r => S.filter === 'all' || r.status === S.filter), n = k => S.reqs.filter(r => r.status === k).length;
    const rows = list.length ? `<div class="rows">${list.map(r => `<div class="row link" data-act="req" data-id="${r.id}" role="button" tabindex="0"><span class="av" style="--c:${AV[r.student.length % 6]}">${esc(initials(r.student))}</span><div class="grow"><div class="t">${esc(r.student)} · Grade ${r.grade}</div><div class="s">${esc(r.reason)} · ${r.daysAgo === 0 ? 'Today' : r.daysAgo === 1 ? 'Yesterday' : r.daysAgo + ' days ago'}</div></div>${tag(ST[r.status][0], ST[r.status][1])}${ic('chevR')}</div>`).join('')}</div>` : empty('inbox', 'No requests here', 'Nothing matches this filter right now.', '<button class="btn" data-act="filter" data-v="all">Show all requests</button>');
    const chips = [['all', 'All ' + S.reqs.length], ['new', 'New ' + n('new')], ['review', 'In review ' + n('review')], ['done', 'Reviewed ' + n('done')]];
    return ph('Course requests', 'Next-year course sign-ups from students.') +
      `<div class="g2"><div><div class="chips">${chips.map(c => `<button class="chip" data-act="filter" data-v="${c[0]}" aria-current="${S.filter === c[0]}">${c[1]}</button>`).join('')}</div>${card('Sign-up queue', rows, { count: list.length })}</div><div class="col">${card('Meetings today', `<div class="rows">${H.meetings.map(m => `<div class="row"><div style="width:72px;flex:none" class="sub">${esc(m.time)}</div><div class="grow"><div class="t">${esc(m.who)}</div><div class="s">${esc(m.what)}</div></div></div>`).join('')}</div>`, { count: H.meetings.length })}${card('Referrals', `<div class="rows">${H.referrals.map(r => `<div class="row"><div class="grow"><div class="t">${esc(r.who)}</div><div class="s">${esc(r.what)} · from ${esc(r.from)}</div></div>${tag(r.status, r.status === 'Open' ? '#D97706' : '#6B9AF0')}</div>`).join('')}</div>`, { count: H.referrals.length })}</div></div>`;
  }
  function reqDlg(id) {
    const r = S.reqs.filter(x => x.id === id)[0]; if (!r) return;
    openDlg(dh(r.student, `Grade ${r.grade} · ${r.reason}`) + `<div><div class="lbl2" style="margin-bottom:6px">Requested courses</div><div class="rows">${r.courses.map(c => `<div class="row"><div class="t">${esc(c)}</div></div>`).join('')}</div></div><div class="acts"><button class="btn" data-act="req-set" data-id="${id}" data-v="review">Mark in review</button><button class="btn pri" data-act="req-set" data-id="${id}" data-v="done">Mark reviewed</button></div>`);
  }

  /* ---------- admin / central ---------- */
  function lastDays(n) { const out = []; const d = addDays(0); while (out.length < n) { if (d.getDay() !== 0 && d.getDay() !== 6) out.unshift(new Date(d)); d.setDate(d.getDate() - 1); } return out; }
  const ATT = [94.9, 95.6, 96.1, 95.4, 95.8];
  function adminView() {
    const days = lastDays(5), todayIso = iso(new Date()), school = sortedAnn(a => a.source === 'School'), att = ATT[4];
    const bars = days.map((d, i) => { const v = ATT[i], h = (v - 90) / 10 * 100; return `<div class="c${iso(d) === todayIso ? ' today' : ''}"><i style="height:${h}%"></i><em style="bottom:calc(${h}% + 4px)">${v}%</em><u>${fmtD(d, { weekday: 'short', month: 'short', day: 'numeric' })}</u></div>`; }).join('');
    const chart = `<div class="chartwrap"><div class="chart"><div class="gl2" style="top:0"><span>100%</span></div><div class="gl2" style="top:50%"><span>95%</span></div><div class="gl2" style="top:100%"><span>90%</span></div><div class="cols">${bars}</div></div></div>`;
    return ph('School overview', `${H.school.name} · Principal Dr. Elizabeth P. Terrier`, `<button class="btn pri lg" data-act="announce" data-v="School">${ic('plus')}New announcement</button>`) +
      `<div class="col">${card('This week', `<div class="stats"><div><b>842</b><span>Students</span></div><div><b>${att}%</b><span>Attendance today</span></div><div><b>95</b><span>Missing assignments</span></div><div><b>${school.length}</b><span>School announcements</span></div></div>`)}<div class="g2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">${card('Attendance, last 5 school days', chart)}${card('Recent announcements', annList(school), { count: school.length })}</div></div>`;
  }
  function centralView() {
    const tot = H.schools.reduce((a, s) => a + s.students, 0), avg = (H.schools.reduce((a, s) => a + s.att, 0) / H.schools.length).toFixed(1), list = sortedAnn(a => a.source === 'Henrico district');
    return ph('District overview', 'Henrico County Public Schools', `<button class="btn pri lg" data-act="announce" data-v="Henrico district">${ic('plus')}New announcement</button>`) +
      `<div class="col">${card('This week', `<div class="stats three"><div><b>${H.schools.length}</b><span>Schools</span></div><div><b>${tot.toLocaleString()}</b><span>Students</span></div><div><b>${avg}%</b><span>Average attendance today</span></div></div>`)}<div class="g2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">${card('Schools', `<div class="rows">${H.schools.map((s, i) => `<div class="row"><span class="av" style="--c:${AV[i % 6]}">${esc(initials(s.name))}</span><div class="grow"><div class="t">${esc(s.name)}</div><div class="s">${s.students.toLocaleString()} students</div></div><div style="text-align:right"><div class="t">${s.att}%</div><div class="s">attendance</div></div></div>`).join('')}</div>`, { count: H.schools.length })}${card('District announcements', annList(list), { count: list.length })}</div></div>`;
  }

  /* ---------- parent ---------- */
  function parentView() {
    const forms = H.missing.map(m => `<div class="row"><span class="tile" style="--c:${col(m.cls)}">${ic('file')}</span><div class="grow"><div class="t">Makeup plan — ${esc(cK(m.cls).name)}</div><div class="s">${esc(m.title)}</div></div>${S.signed[m.id] ? tag('Signed', '#22A559') : `<button class="btn out" data-act="sign" data-id="${m.id}">Sign form</button>`}</div>`).join('');
    const pending = H.missing.filter(m => !S.signed[m.id]).length;
    return ph(`${H.studentFull}’s school life`, 'Grade 7 · Hungary Creek Middle School') +
      `<div class="g2"><div class="col">${card('Grades', gradeRows())}</div><div class="col">${missingCard(true)}${card('Makeup forms to sign', `<div class="rows">${forms}</div>`, { count: pending })}</div></div><div style="height:16px"></div>${card('Announcements', annList(sortedAnn(), 4), { count: S.ann.length })}`;
  }

  /* ---------- settings ---------- */
  function settingsDlg() {
    const sw = (a, cur, o) => `<div class="seg">${o.map(x => `<button data-act="${a}" data-v="${x[0]}" aria-current="${cur === x[0]}">${x[1]}</button>`).join('')}</div>`;
    const tg = (k, t, s) => `<div class="setrow"><div><div class="t">${t}</div><div class="s">${s}</div></div><button class="tog" role="switch" aria-checked="${S.notif[k]}" aria-label="${t}" data-act="notif" data-v="${k}"></button></div>`;
    openDlg(dh('Settings') + `<div class="sect">Appearance</div><div class="setrow"><div><div class="t">Theme</div><div class="s">System follows your device.</div></div>${sw('theme', S.theme, [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']])}</div>` +
      `<div class="sect">Notifications</div>${tg('ann', 'Announcements', 'Teachers, the school and the district.')}${tg('msg', 'Messages', 'New messages from teachers.')}${tg('due', 'Due dates', 'A reminder the day before work is due.')}` +
      `<div class="sect">Account</div><div class="setrow"><div><div class="t">${esc(H.studentFull)}</div><div class="s">${esc(S.role)} · ${esc(S.school.name)}</div></div><button class="btn out" data-act="signout">Sign out</button></div><div class="setrow"><div><div class="t">School setup</div><div class="s">Name, colors and logo.</div></div><button class="btn out" data-act="reset">Edit</button></div>` +
      `<p class="sub" style="padding-top:4px">This is a demo. Grades, messages, students and counts are sample data.</p>`);
  }

  /* ---------- onboarding / login ---------- */
  function onboardView() {
    const d = S.draft, c = d.colors, sh = (d.name || '').replace(/\s+(Middle|Elementary|High)?\s*School$/i, '') || d.name, mark = d.logo ? `<img src="${esc(d.logo)}" alt="Logo preview">` : logo(c, true);
    const sw = (k, n) => `<label class="swatch"><span>${n}</span><span class="sw" style="background:${esc(c[k])}"><b>${esc(c[k].toUpperCase())}</b></span><input type="color" name="${k}" value="${esc(c[k])}" aria-label="${n} color"></label>`;
    return `<main class="authmain"><div class="split"><div class="left"><div><div class="lbl2">Set up your school</div><h1 style="margin-top:6px">Make it yours in one minute.</h1><p>Pre-filled with Hungary Creek. Another school changes the name, colors and logo, and the whole app follows.</p></div><div class="preview" aria-label="Live preview"><div class="pb">${mark}<span>${esc(sh)}</span></div><div class="bd"><div class="ln" style="width:70%"></div><div class="ln" style="width:45%"></div></div></div></div>` +
      `<form class="right form" data-form="onboard" novalidate><div><h2 style="font-size:20px;font-weight:650;letter-spacing:-.02em">School details</h2><p class="sub">You can change any of this later in Settings.</p></div><div class="field"><label for="o-n">School name</label><input class="input" id="o-n" name="name" value="${esc(d.name)}" placeholder="e.g. Hungary Creek Middle School"></div><div class="field"><label for="o-m">Mascot</label><input class="input" id="o-m" name="mascot" value="${esc(d.mascot)}" placeholder="e.g. Cougars"></div><div class="field"><label for="o-t">Motto</label><input class="input" id="o-t" name="motto" value="${esc(d.motto)}" placeholder="Your school motto"></div><div class="field"><span class="lbl">School colors</span><div class="swatches">${sw('blue', 'Primary')}${sw('green', 'Secondary')}${sw('light', 'Accent')}</div></div><div class="field"><span class="lbl">Logo</span><div class="logoup"><div class="bx">${mark}</div><div style="display:grid;gap:6px"><label class="btn out" for="o-l" style="width:max-content">${ic('file')}Upload logo</label><input class="sr" type="file" id="o-l" accept="image/*" data-logo><span class="sub">PNG, JPG or SVG. Square works best.</span></div></div></div><button class="btn pri lg blk" type="submit">Save and continue</button></form></div></main>`;
  }
  function loginView() {
    const s = S.school, sh = shortName(), rest = s.name.replace(sh, '').trim();
    return `<main class="authmain"><div class="acard"><div class="logo">${logo()}</div><h1>${esc(sh)}${rest ? ' ' + esc(rest) : ''}<small>${esc(s.mascot)} · ${esc(H.school.city)}</small></h1><div style="display:grid;gap:10px"><div class="lbl2">I am a…</div><div class="roles" role="radiogroup" aria-label="Role">${LOGIN_ROLES.map(r => `<button class="role" role="radio" aria-checked="${S.loginRole === r[0]}" data-act="login-role" data-v="${esc(r[0])}">${ic(r[1])}${esc(r[0])}</button>`).join('')}</div></div><button class="btn ms blk" data-act="signin">${MS}Sign in with Microsoft</button><p class="sub" style="text-align:center">Demo only. No real sign-in; this just continues into the app.</p></div></main>`;
  }

  /* ---------- render ---------- */
  const foot = () => `<footer class="foot"><div class="wrap"><b>${esc(S.school.name)}</b>${esc(H.school.address)}, ${esc(H.school.city)} · ${esc(S.school.mascot)} · ${H.school.hours} · Half-day dismissal ${H.school.halfDay}<br>${esc(S.school.motto)}</div></footer>`;
  function view() {
    if (!S.onboarded) return onboardView() + foot();
    if (!S.signedIn) return loginView() + foot();
    const v = S.role === 'Student' ? ({ today: todayView, classes: classesView, messages: messagesView, grades: gradesView, courses: coursesView, calendar: calendarView })[S.tab]() : ({ Teacher: teacherView, Counselor: counselorView, Admin: adminView, 'Central Office': centralView, Parent: parentView })[S.role]();
    return `<div class="shell">${sidebar()}<div class="pg">${tabbar()}<main class="view"><div class="wrap">${v}</div></main>${foot()}</div></div>`;
  }
  function render(reset) {
    const y = window.scrollY;
    document.documentElement.setAttribute('data-theme', S.theme);
    renderTop(); app.innerHTML = view();
    if (!reset) { const mv = app.querySelector('main.view'); if (mv) mv.style.animation = 'none'; }
    window.scrollTo(0, reset ? 0 : y);
  }

  /* ---------- actions ---------- */
  const go = (role, tab) => { S.role = role; S.tab = tab || 'today'; S.tTab = 'overview'; S.menu = false; S.annAll = false; S.reading = false; render(true); };
  function finish(id) {
    const m = S.missing.filter(x => x.id === id)[0]; if (!m || m.status === 'sent' || m.status === 'accepted') return;
    m.status = 'sent'; S.subs.unshift({ id: uid('s'), mid: id, student: H.studentFull, cls: m.cls, title: m.title, due: m.due });
    closeDlg(); render(false); toast(`Sent to ${cK(m.cls).t} for review`);
  }
  function missDlg(id) {
    const x = S.missing.filter(m => m.id === id)[0]; if (!x) return; const c = cK(x.cls), sent = x.status === 'sent';
    openDlg(dh(x.title, `${c.name} · ${c.t} · ${c.room}`, tile(H.meta[x.cls].icon, col(x.cls))) + `<div class="sub" style="font-size:14px"><span class="od">${dueTxt(x.due)}</span> · ${esc(fmtD(addDays(x.due)))} · ${x.pts} points</div><div style="font-size:15px;line-height:1.65">${esc(x.note)}</div>` +
      (sent ? `<div class="acts"><span class="sub">Sent to ${esc(c.t)} for review.</span><button class="btn pri" data-act="close">Done</button></div>` : `<div class="acts"><button class="btn" data-act="close">Close</button><button class="btn pri" data-act="finish" data-id="${id}">I finished this</button></div>`));
  }

  document.addEventListener('click', e => {
    if (S.menu && !e.target.closest('.rolewrap')) { S.menu = false; renderTop(); }
    const t = e.target.closest('[data-act]'); if (!t) return; const a = t.dataset.act, v = t.dataset.v, id = t.dataset.id;
    if (a === 'scrim') { if (e.target === t) closeDlg(); return; }
    switch (a) {
      case 'close': closeDlg(); break;
      case 'rolemenu': S.menu = !S.menu; renderTop(); break;
      case 'role': go(v); break;
      case 'tab': S.tab = v; S.reading = false; render(true); break;
      case 'ttab': S.tTab = v; render(true); break;
      case 'settings': S.menu = false; renderTop(); settingsDlg(); break;
      case 'theme': S.theme = v; store('hc_theme', v); render(false); settingsDlg(); break;
      case 'notif': S.notif[v] = !S.notif[v]; t.setAttribute('aria-checked', S.notif[v]); break;
      case 'signout': closeDlg(); S.signedIn = false; render(true); break;
      case 'reset': closeDlg(); store('hc_onboarded', null); S.onboarded = false; S.signedIn = false; S.draft = draftOf(); render(true); break;
      case 'login-role': S.loginRole = v; render(false); break;
      case 'signin': S.signedIn = true; S.role = S.loginRole === 'Admin/Principal' ? 'Admin' : S.loginRole; S.tab = 'today'; S.tTab = 'overview'; render(true); break;
      case 'ann-all': S.annAll = !S.annAll; render(false); break;
      case 'miss': missDlg(id); break;
      case 'finish': finish(id); break;
      case 'cls': classDlg(v); break;
      case 'compose': composeDlg(); break;
      case 'msg-to': closeDlg(); S.role = 'Student'; S.tab = 'messages'; render(true); composeDlg(v); break;
      case 'folder': S.folder = v; S.reading = false; S.sel = (v === 'inbox' ? S.inbox : S.sent)[0] ? (v === 'inbox' ? S.inbox : S.sent)[0].id : null; render(false); break;
      case 'open-msg': { S.sel = id; S.reading = true; const m = S.inbox.filter(x => x.id === id)[0]; if (m) m.unread = false; render(false); break; }
      case 'back-msg': S.reading = false; render(false); break;
      case 'cal': S.calOff = v === '0' ? 0 : S.calOff + +v; render(false); break;
      case 'add-ev': eventDlg(''); break;
      case 'ev': eventDlg(id); break;
      case 'ev-del': S.events = S.events.filter(x => x.id !== id); closeDlg(); render(false); toast('Event deleted'); break;
      case 'announce': announceDlg(v); break;
      case 'accept': { const s = S.subs.filter(x => x.id === id)[0]; if (!s) break; s.accepted = true; const m = S.missing.filter(x => x.id === s.mid)[0]; if (m) m.status = 'accepted'; render(false); toast(`Accepted ${s.student}’s work`); break; }
      case 'filter': S.filter = v; render(false); break;
      case 'req': reqDlg(id); break;
      case 'req-set': { const r = S.reqs.filter(x => x.id === id)[0]; if (r) r.status = v; closeDlg(); render(false); toast(v === 'done' ? 'Marked reviewed' : 'Marked in review'); break; }
      case 'sign': openDlg(dh('Sign makeup form', `${S.missing.filter(m => m.id === id)[0].title}`) + `<form class="form" data-form="sign" data-id="${id}"><div class="field"><label for="sg">Parent or guardian name</label><input class="input" id="sg" name="name" placeholder="Type your full name" required></div><div class="acts"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Sign form</button></div></form>`); break;
      case 'send-req': {
        if (!pickReady()) break; const names = ids => ids.map(i => H.courses.filter(c => c.id === i)[0].name);
        S.reqs.unshift({ id: uid('r'), student: H.studentFull, grade: 7, reason: 'Course selection for next year', daysAgo: 0, courses: names(CORE.map(g => S.pick[g]).concat(S.pick.el)), status: 'new' }); S.reqSent = true; render(false); toast('Request sent to the counselors'); break; }
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (layer.innerHTML) closeDlg(); else if (S.menu) { S.menu = false; renderTop(); } }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.link[role="button"]')) { e.preventDefault(); e.target.click(); }
  });
  function syncDraft() { const f = app.querySelector('form[data-form="onboard"]'); if (!f) return; const g = n => f.elements[n] && f.elements[n].value; S.draft.name = g('name'); S.draft.mascot = g('mascot'); S.draft.motto = g('motto'); ['blue', 'green', 'light'].forEach(k => { if (g(k)) S.draft.colors[k] = g(k); }); }
  document.addEventListener('input', e => { if (e.target.closest('form[data-form="onboard"]') && !e.target.matches('[data-logo]')) { syncDraft(); const f = e.target.closest('form'); f.parentElement.querySelectorAll('.sw').forEach(() => {}); } });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('[data-pick]')) { const g = t.dataset.pick; if (t.type === 'radio') S.pick[g] = t.value; else { const i = S.pick.el.indexOf(t.value); if (t.checked && i < 0) { if (S.pick.el.length >= 3) { t.checked = false; toast('Choose up to 3 electives'); return; } S.pick.el.push(t.value); } else if (!t.checked && i > -1) S.pick.el.splice(i, 1); } render(false); }
    else if (t.matches('[data-logo]')) { const f = t.files && t.files[0]; if (!f) return; syncDraft(); const rd = new FileReader(); rd.onload = () => { S.draft.logo = rd.result; render(false); }; rd.readAsDataURL(f); }
    else if (t.closest('form[data-form="onboard"]') && t.type === 'color') { syncDraft(); render(false); }
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); const k = f.dataset.form, v = n => (f.elements[n] ? f.elements[n].value.trim() : '');
    if (k === 'onboard') {
      syncDraft(); if (!S.draft.name.trim()) S.draft.name = H.school.name;
      S.school = Object.assign({}, S.school, { name: S.draft.name.trim(), mascot: S.draft.mascot.trim() || H.school.mascot, motto: S.draft.motto.trim() || H.school.motto, colors: S.draft.colors, logo: S.draft.logo });
      store('hc_onboarded', '1'); store('hc_school', JSON.stringify({ name: S.school.name, mascot: S.school.mascot, motto: S.school.motto, colors: S.school.colors, logo: S.school.logo })); S.onboarded = true; render(true);
    } else if (k === 'reply') { const m = S.inbox.filter(x => x.id === S.sel)[0]; if (!m || !v('body')) return; S.sent.unshift({ id: uid('x'), to: m.from, cls: m.cls, subject: 'Re: ' + m.subject, body: v('body'), when: 'Just now' }); render(false); toast('Reply sent'); }
    else if (k === 'compose') { const t = teachers().filter(x => x[0] === v('to'))[0], c = allC().filter(x => x.t === v('to'))[0]; S.sent.unshift({ id: uid('x'), to: v('to'), cls: c ? c.key : null, subject: v('subject'), body: v('body'), when: 'Just now' }); closeDlg(); S.folder = 'sent'; S.sel = S.sent[0].id; S.reading = false; render(false); toast('Message sent to ' + v('to')); }
    else if (k === 'event') { const id = f.dataset.id; if (!v('title') || !v('date')) return; if (id) { const ev = S.events.filter(x => x.id === id)[0]; ev.title = v('title'); ev.date = v('date'); ev.type = v('type'); } else S.events.push({ id: uid('e'), title: v('title'), date: v('date'), type: v('type') }); closeDlg(); render(false); toast(id ? 'Event saved' : 'Event added'); }
    else if (k === 'announce') { const src = f.dataset.v; if (!v('title') || !v('body')) return; S.ann.unshift({ id: uid('a'), source: src, author: src === 'Teacher' ? 'Ms. Abielmona' : src === 'School' ? 'Front office' : 'Henrico County Public Schools', title: v('title'), body: v('body'), posted: new Date().toISOString() }); closeDlg(); render(false); toast('Announcement posted'); }
    else if (k === 'sign') { S.signed[f.dataset.id] = true; closeDlg(); render(false); toast('Form signed'); }
  });

  render(true);
})();
