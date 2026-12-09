'use strict';
window.addEventListener('error', ev => { const r = document.getElementById('root'); if (r && !r.children.length) r.innerHTML = '<p style="padding:32px;font:14px system-ui;color:#ABABAB">The dashboard could not start: ' + String(ev.message).replace(/</g, '&lt;') + '</p>'; });
(() => {
  const $root = document.getElementById('root');
  const $modal = document.getElementById('modal');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- icons ---------- */
  const IC = {
    today: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    grades: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    signup: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    cal: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    mega: '<path d="M3 11v3a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
    building: '<path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M9 9h.01M15 9h.01M9 13h.01M15 13h.01"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    chevL: '<path d="M15 18l-6-6 6-6"/>', chevR: '<path d="M9 18l6-6-6-6"/>', chevD: '<path d="M6 9l6 6 6-6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    brush: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3A9 9 0 0 0 12 3z"/><path d="M7.5 11h.01M10 7.5h.01M14.5 7.5h.01"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.7 7L3 20.5l1.5-5.3A8 8 0 1 1 21 12z"/>',
    heart: '<path d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20z"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    form: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'
  };
  const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
  const PAW = '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="6.5" cy="10.5" rx="2" ry="2.7"/><ellipse cx="10.5" cy="6.8" rx="2" ry="2.7"/><ellipse cx="14.5" cy="6.8" rx="2" ry="2.7"/><ellipse cx="18" cy="10.5" rx="2" ry="2.7"/><path d="M12.2 11c-3 0-5.7 3.3-5.7 5.6 0 1.8 1.3 2.4 2.6 2.4 1.2 0 2-.6 3.1-.6s1.9.6 3.1.6c1.3 0 2.6-.6 2.6-2.4 0-2.3-2.7-5.6-5.7-5.6z"/></svg>';
  const logo = () => `<span class="logo">${PAW}</span>`;

  /* ---------- persisted state ---------- */
  const KEY = 'hcms.dash.v2';
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { stored = {}; }
  const P = Object.assign({
    theme: 'dark', density: 'comfortable', font: 'medium', role: null,
    status: {}, accepted: {}, msg: {}, added: [], forms: {}, ann: [], events: null, fu: {}, signup: null,
    notif: { messages: true, missing: true, announcements: true, digest: false }, priv: { receipts: true, usage: false }
  }, stored);
  if (!D.ROLES[P.role]) P.role = null;
  if (!['dark', 'light', 'system'].includes(P.theme)) P.theme = 'dark';
  if (!['comfortable', 'compact'].includes(P.density)) P.density = 'comfortable';
  if (!['small', 'medium', 'large'].includes(P.font)) P.font = 'medium';
  ['status', 'accepted', 'msg', 'forms', 'fu'].forEach(k => { if (!P[k] || typeof P[k] !== 'object') P[k] = {}; });
  ['added', 'ann'].forEach(k => { if (!Array.isArray(P[k])) P[k] = []; });
  if (P.events && !Array.isArray(P.events)) P.events = null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* ignore */ } };

  const S = { view: null, fresh: true, ui: { selRole: 'student', gradeOpen: {}, drafts: {}, msgFilter: 'all', msgQ: '', msgSel: null, reading: false, calQ: '', calSearch: false, cal: null, signup: null } };

  /* ---------- helpers ---------- */
  const MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MOS = MO.map(m => m.slice(0, 3));
  const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const WDS = WD.map(w => w.slice(0, 3));
  const fmtDate = iso => { const d = D.parse(iso); return `${WDS[d.getDay()]}, ${MOS[d.getMonth()]} ${d.getDate()}`; };
  const fmtLong = d => `${WD[d.getDay()]}, ${MO[d.getMonth()]} ${d.getDate()}`;
  const nw = s => `<span class="nw">${esc(s)}</span>`;
  const clock = d => { let h = d.getHours(); const m = String(d.getMinutes()).padStart(2, '0'); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${m} ${ap}`; };
  const minStr = m => { let h = Math.floor(m / 60); const mm = String(m % 60).padStart(2, '0'); h = h % 12 || 12; return `${h}:${mm}`; };
  const minAp = m => (m >= 720 ? 'PM' : 'AM');
  const range = (s, e) => (minAp(s) === minAp(e) ? `${minStr(s)}–${minStr(e)} ${minAp(e)}` : `${minStr(s)} ${minAp(s)}–${minStr(e)} ${minAp(e)}`);
  const dayDiff = d => Math.round((D.today - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
  const stamp = d => { const n = dayDiff(d); if (n <= 0) return clock(d); if (n === 1) return 'Yesterday'; if (n < 7) return WDS[d.getDay()]; return `${MOS[d.getMonth()]} ${d.getDate()}`; };
  const stampLong = d => { const n = dayDiff(d); if (n <= 0) return `Today, ${clock(d)}`; if (n === 1) return `Yesterday, ${clock(d)}`; return `${WDS[d.getDay()]}, ${MOS[d.getMonth()]} ${d.getDate()}`; };
  const initials = n => { let w = n.replace(/^(Dr|Ms|Mr|Mrs)\.\s+/, '').split(/\s+/).filter(x => !/^[A-Z]\.$/.test(x)); if (w.length < 2) w = n.split(/\s+/); return w.map(x => x[0]).slice(0, 2).join('').toUpperCase(); };
  const HUES = ['#6B9AF0', '#4DBDB3', '#E0A526', '#C98BD9', '#7FB77E', '#E58AA8'];
  const hue = n => HUES[[...n].reduce((s, ch) => s + ch.charCodeAt(0), 0) % HUES.length];
  const avatar = (n, sm) => `<span class="avatar${sm ? ' sm' : ''}" style="--c:${hue(n)}">${esc(initials(n))}</span>`;
  const dot = c => `<span class="dot" style="background:${c}"></span>`;
  const clsLabel = c => `<span class="clsname">${dot(c.color)}${esc(c.name)}</span>`;
  const TAGC = { Teacher: 'var(--tag-teacher)', Henrico: 'var(--tag-henrico)', School: 'var(--tag-school)' };
  const tag = t => `<span class="tag" style="--c:${TAGC[t] || TAGC.School}"><span class="dot"></span>${esc(t)}</span>`;
  const pluralize = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const letter = p => (p >= 90 ? 'A' : p >= 80 ? 'B' : 'C');
  const role = () => D.ROLES[P.role];

  /* ---------- derived data ---------- */
  const assignments = () => D.ASSIGNMENTS.map(a => Object.assign({}, a, { status: P.status[a.id] || a.status }));
  const missing = () => assignments().filter(a => a.status === 'missing').sort((a, b) => a.due.localeCompare(b.due));
  const submitted = () => assignments().filter(a => a.status === 'submitted');
  const dueSoon = () => { const lim = D.iso(D.addDays(D.today, 7)), t = D.iso(D.today); return assignments().filter(a => a.status === 'todo' && a.due >= t && a.due <= lim).sort((a, b) => a.due.localeCompare(b.due)); };
  const gpa = () => (D.CLASSES.reduce((s, c) => s + { A: 4, B: 3, C: 2 }[letter(c.pct)], 0) / D.CLASSES.length).toFixed(2);
  const queue = () => {
    const base = D.QUEUE.filter(q => !P.accepted[q.id]).map(q => Object.assign({}, q));
    const joey = submitted().filter(a => a.cls === 'alg').map(a => ({ id: a.id, student: 'Joey Natale', title: a.title, due: a.due, cls: a.cls, joey: true }));
    return joey.concat(base);
  };
  const daysLate = iso => Math.max(1, Math.round((D.today - D.parse(iso)) / 864e5));
  const events = () => P.events || D.EVENTS;
  const anns = () => D.ANNOUNCEMENTS.map(a => Object.assign({}, a)).concat(P.ann.map(a => Object.assign({}, a, { at: new Date(a.at) }))).sort((a, b) => b.at - a.at);
  const msgs = () => {
    const all = D.MESSAGES.concat(P.added.map(m => Object.assign({}, m, { thread: m.thread.map(t => Object.assign({}, t, { at: new Date(t.at) })) })));
    return all.map(m => {
      const st = P.msg[m.id] || {};
      const extra = (st.extra || []).map(t => ({ who: 'me', at: new Date(t.at), text: t.text }));
      return Object.assign({}, m, { unread: st.unread !== undefined ? st.unread : m.unread, flagged: st.flagged !== undefined ? st.flagged : m.flagged, thread: m.thread.concat(extra) });
    }).sort((a, b) => b.thread[b.thread.length - 1].at - a.thread[a.thread.length - 1].at);
  };
  const firstSentence = t => { const s = t.replace(/\s+/g, ' ').trim(); const m = s.match(/^.*?[.!?](\s|$)/); return m ? m[0].trim() : s; };
  const periodOf = (slot, day) => (day === 2 ? slot + 4 : slot);

  /* ---------- navigation model ---------- */
  function navItems() {
    const r = P.role;
    if (r === 'student') return [
      { id: 'today', label: 'Today', icon: 'today', n: missing().length, blue: true },
      { id: 'classes', label: 'Classes', icon: 'book', n: D.CLASSES.length + 1 },
      { id: 'messages', label: 'Messages', icon: 'mail', n: msgs().filter(m => m.unread).length, blue: true },
      { id: 'grades', label: 'Grades', icon: 'grades' },
      { id: 'signup', label: 'Course sign-up', icon: 'signup' },
      { id: 'calendar', label: 'Calendar', icon: 'cal' }];
    if (r === 'parent') return [
      { id: 'today', label: 'Overview', icon: 'today', n: missing().length, blue: true },
      { id: 'grades', label: 'Grades', icon: 'grades' },
      { id: 'calendar', label: 'Calendar', icon: 'cal' }];
    if (r === 'teacher') return [
      { id: 'today', label: 'Today', icon: 'today' },
      { id: 'grading', label: 'Grading queue', icon: 'check', n: queue().length, blue: true },
      { id: 'announce', label: 'Announcements', icon: 'mega' },
      { id: 'calendar', label: 'Calendar', icon: 'cal' }];
    if (r === 'counselor') return [
      { id: 'today', label: 'Today', icon: 'today' },
      { id: 'followups', label: 'Follow-ups', icon: 'check', n: D.COUNSELOR.followups.filter(f => (P.fu[f.id] || f.status) !== 'Done').length, blue: true }];
    if (r === 'admin') return [
      { id: 'today', label: 'Overview', icon: 'building' },
      { id: 'announce', label: 'Announcements', icon: 'mega' }];
    return [
      { id: 'today', label: 'District', icon: 'building' },
      { id: 'announce', label: 'Announcements', icon: 'mega' }];
  }
  const hasClasses = () => ['student', 'parent', 'teacher'].includes(P.role);
  const classNav = () => (P.role === 'teacher' ? [D.cls('alg')] : D.CLASSES);

  /* ---------- shell ---------- */
  function sidebar() {
    const r = role();
    const items = navItems().map(i => `<button class="navrow${S.view === i.id ? ' on' : ''}" data-act="nav" data-view="${i.id}">${icon(i.icon)}<span class="lbl">${esc(i.label)}</span>${i.n ? `<span class="cnt${i.blue ? ' blue' : ''}">${i.n}</span>` : ''}</button>`).join('');
    const target = P.role === 'student' ? 'classes' : P.role === 'parent' ? 'grades' : 'today';
    const classes = hasClasses() ? `<div class="sb-label">${P.role === 'parent' ? 'Joey’s classes' : 'My classes'}</div>${classNav().map(c => `<button class="navrow" data-act="nav" data-view="${target}">${dot(c.color)}<span class="lbl">${esc(c.name)}</span></button>`).join('')}` : '';
    return `<aside class="sidebar" aria-label="Main">
      <div class="brand">${logo()}<b>Hungary Creek</b></div>
      <nav>${items}</nav>${classes}
      <div class="sb-label">School</div>
      <button class="navrow" data-act="bell">${icon('clock')}<span class="lbl">Bell schedule</span></button>
      <button class="navrow" data-act="schoolinfo">${icon('info')}<span class="lbl">School information</span></button>
      <div class="sb-fill"></div>
      <div class="person">${avatar(r.person, true)}<div class="who"><b>${esc(r.person)}</b><span>${esc(r.label)}</span></div>
        <button class="ibtn" data-act="settings" aria-label="Settings">${icon('gear')}</button></div>
    </aside>`;
  }

  function render() {
    document.body.classList.toggle('is-login', !P.role);
    const prev = { main: $root.querySelector('.main'), items: $root.querySelector('.m-items'), read: $root.querySelector('.m-read') };
    const sc = { main: prev.main ? prev.main.scrollTop : 0, items: prev.items ? prev.items.scrollTop : 0, read: prev.read ? prev.read.scrollTop : 0, view: S.lastView };
    const ae = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.in : null;
    const caret = ae ? document.activeElement.selectionStart : 0;
    if (!P.role) { $root.innerHTML = loginHtml(); return; }
    const views = VIEWS[P.role];
    if (!views[S.view]) S.view = Object.keys(views)[0];
    const open = $root.querySelector('.app.open') ? ' open' : '';
    const viewHtml = views[S.view]();
    $root.innerHTML = `<div class="app${open}">${sidebar()}<div class="scrim" data-act="menu"></div>
      <button class="ibtn menu-btn" data-act="menu" aria-label="Menu">${icon('menu')}</button>
      <main class="main"><div class="view${S.fresh ? '' : ' still'}">${viewHtml}</div></main></div>`;
    const keep = S.lastView === S.view && !S.fresh;
    const m = $root.querySelector('.main'); if (m && keep) m.scrollTop = sc.main;
    const mi = $root.querySelector('.m-items'); if (mi && keep) mi.scrollTop = sc.items;
    const mr = $root.querySelector('.m-read'); if (mr && keep) mr.scrollTop = sc.read;
    const vw = $root.querySelector('.view'); if (vw) setTimeout(() => vw.classList.add('still'), 350);
    S.lastView = S.view; S.fresh = false;
    if (ae) { const el = $root.querySelector(`[data-in="${ae}"]`); if (el) { el.focus(); try { el.setSelectionRange(caret, caret); } catch (e) { /* ignore */ } } }
  }
  function go(view) { S.view = view; S.fresh = true; render(); const m = $root.querySelector('.main'); if (m) m.scrollTop = 0; }

  /* ---------- login ---------- */
  function loginHtml() {
    const roles = Object.keys(D.ROLES).map(k => `<button class="role${S.ui.selRole === k ? ' on' : ''}" data-act="pickRole" data-role="${k}"><b>${D.ROLES[k].label}</b><span>${esc(D.ROLES[k].person)}</span></button>`).join('');
    return `<div class="login"><div class="card">
      <div class="brand">${logo()}<b>Hungary Creek</b></div>
      <h1>Sign in</h1><p class="lead">Choose how you use the school dashboard.</p>
      <div class="roles">${roles}</div>
      <button class="btn primary lg block" data-act="signin">Sign in with Microsoft</button>
      <p class="or"><a data-act="signin">or continue with a demo account</a></p>
      </div><p class="foot">${esc(D.SCHOOL.name)} · ${esc(D.SCHOOL.address)}<br>${esc(D.SCHOOL.motto)}</p></div>`;
  }

  /* ---------- shared view pieces ---------- */
  const section = (title, sub, body) => `<section class="blk"><div class="sec-h"><h2>${title}</h2>${sub ? `<span class="sub">${sub}</span>` : ''}</div>${body}</section>`;
  const col = inner => `<div class="col">${inner}</div>`;
  const pageHead = (t, sub) => `<div class="page-h"><h1>${t}</h1>${sub ? `<p class="page-sub">${sub}</p>` : ''}</div>`;
  const rowHtml = (o) => `<div class="row${o.cls ? ' ' + o.cls : ''}">${o.ico}<div><div class="r-top"><span class="r-title">${o.title}</span>${o.right ? `<span class="r-time">${o.right}</span>` : ''}</div>${o.sub ? `<div class="r-sub">${o.sub}</div>` : ''}${o.body ? `<div class="r-body">${o.body}</div>` : ''}${o.act ? `<div class="r-act">${o.act}</div>` : ''}</div>${o.extra || ''}</div>`;
  const clsIco = c => `<span class="ico" style="--c:${c.color}">${icon(c.icon)}</span>`;
  const dayLine = now => { const d = D.schoolDay(now); return `${fmtLong(now)} · ${d ? `Day ${d} — periods ${d === 1 ? '1–4' : '5–8'} meet today` : 'No school today'}`; };
  const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };

  function annList(list, empty) {
    if (!list.length) return `<div class="empty">${empty}</div>`;
    return list.map(a => rowHtml({ ico: avatar(a.author), title: esc(a.title), right: esc(stampLong(a.at)), sub: `${tag(a.tag)} <span style="margin-left:6px">${esc(a.author)}</span>`, body: esc(a.body) })).join('');
  }
  const annFor = who => anns().filter(a => (who === 'student' ? ['everyone', 'students'] : ['everyone', 'students', 'parents']).includes(a.aud));

  function missingRows(canFinish) {
    const m = missing(), sub = submitted();
    if (!m.length && !sub.length) return '<div class="empty">Nothing is missing.</div>';
    const rows = m.map(a => { const c = D.cls(a.cls); return rowHtml({ ico: clsIco(c), title: esc(a.title), right: `Due ${nw(fmtDate(a.due))}`, sub: clsLabel(c), act: canFinish ? `<button class="btn sec sm" data-act="finish" data-id="${a.id}">I finished this</button>` : `<span class="pill red">Missing</span>` }); });
    sub.forEach(a => { const c = D.cls(a.cls); rows.push(rowHtml({ ico: clsIco(c), title: esc(a.title), right: `Due ${nw(fmtDate(a.due))}`, sub: clsLabel(c), act: `<span class="pill blue">Waiting for ${esc(c.teacher)}</span>` })); });
    return rows.join('');
  }

  /* ---------- student: today ---------- */
  function scheduleRows(now) {
    const day = D.schoolDay(now);
    if (!day) return '<div class="empty">There are no classes today.</div>';
    const nowMin = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
    const inHours = nowMin >= D.SCHOOL_START && nowMin < D.SCHOOL_END;
    return D.BELL.map(b => {
      let title, sub = '', ico;
      if (b.slot) { const p = periodOf(b.slot, day), c = D.CLASSES.find(x => x.slot === p); title = `Period ${p} · ${esc(c.name)}`; sub = `${esc(c.teacher)} · ${esc(c.room)}`; ico = clsIco(c); if (b.note) sub += `<br>${esc(b.note)}`; }
      else if (b.key === 'adv') { title = 'Advisory'; sub = `${esc(D.ADVISORY.teacher)} · ${esc(D.ADVISORY.room)}`; ico = clsIco(D.ADVISORY); }
      else { title = esc(b.label); sub = 'Doors open for students'; ico = `<span class="ico">${icon('clock')}</span>`; }
      const cur = inHours && nowMin >= b.s && nowMin < b.e, past = inHours && nowMin >= b.e;
      const line = cur ? `<div class="nowline" style="top:${(((nowMin - b.s) / (b.e - b.s)) * 100).toFixed(1)}%"></div>` : '';
      return rowHtml({ ico, title, right: nw(range(b.s, b.e)), sub, cls: cur ? 'now' : past ? 'past' : '', extra: line });
    }).join('');
  }
  function vStudentToday() {
    const now = new Date(), m = missing().length;
    return col(`${pageHead(`${greet()}, Joey`, esc(dayLine(now)))}
      ${section('Today’s schedule', esc(D.SCHOOL.hours), scheduleRows(now))}
      ${section('Missing work', m ? `${m} missing` : '', missingRows(true))}
      ${section('Due soon', 'Next 7 days', dueSoon().length ? dueSoon().map(a => { const c = D.cls(a.cls); return rowHtml({ ico: clsIco(c), title: esc(a.title), right: nw(fmtDate(a.due)), sub: clsLabel(c) }); }).join('') : '<div class="empty">Nothing is due in the next 7 days.</div>')}
      ${section('Announcements', 'Newest first', annList(annFor('student'), 'No announcements.'))}`);
  }

  /* ---------- student: classes ---------- */
  const gradeBar = pct => { const l = letter(pct); return `<div class="gline ${l}"><span class="gl">${l}</span><span class="bar"><i style="width:${pct}%"></i></span><span class="gp">${pct}%</span></div>`; };
  function vClasses() {
    const next = id => assignments().filter(a => a.cls === id && a.status === 'todo').sort((a, b) => a.due.localeCompare(b.due))[0];
    const cards = D.CLASSES.map(c => { const n = next(c.id);
      return `<article class="card ccard"><div class="ccard-h"><span class="ico" style="--c:${c.color}">${icon(c.icon)}</span><div><h3>${esc(c.name)}</h3><span class="clsname">${dot(c.color)}${esc(c.teacher)}</span></div></div>
        <div class="meta">${esc(c.room)} · Period ${c.slot}</div>${gradeBar(c.pct)}
        <div class="foot">${n ? `Next due: ${esc(n.title)} · ${nw(fmtDate(n.due))}` : 'Nothing due right now.'}</div></article>`; });
    const a = D.ADVISORY;
    cards.push(`<article class="card ccard"><div class="ccard-h"><span class="ico" style="--c:${a.color}">${icon(a.icon)}</span><div><h3>Advisory</h3><span class="clsname">${dot(a.color)}${esc(a.teacher)}</span></div></div>
      <div class="meta">${esc(a.room)} · Meets every school day, ${esc(range(515, 545))}</div>
      <div class="gline"><span class="pill">Not graded</span></div>
      <div class="foot">Your advisor is ${esc(a.teacher)}. Advisory is the place to check in, plan your week and ask for help.</div></article>`);
    return col(`${pageHead('Classes', `${D.CLASSES.length} classes and advisory`)}<div class="blk"><div class="cards">${cards.join('')}</div></div>`);
  }

  /* ---------- grades (student + parent) ---------- */
  function vGrades() {
    const parent = P.role === 'parent', miss = missing().length, all = assignments();
    const rows = D.CLASSES.map(c => {
      const l = letter(c.pct), open = S.ui.gradeOpen[c.id], list = all.filter(a => a.cls === c.id).sort((a, b) => b.due.localeCompare(a.due));
      const items = list.map(a => `<div class="a-row"><span class="t">${esc(a.title)}</span><span class="sec2 nw">${a.status === 'graded' ? (a.score != null ? a.score + '%' : 'Graded') : a.status === 'missing' ? '<span class="pill red">Missing</span>' : a.status === 'submitted' ? '<span class="pill blue">Waiting for review</span>' : `Due ${esc(fmtDate(a.due))}`}</span></div>`).join('');
      return `<div class="g-row${open ? ' open' : ''}"><button class="g-head ${l}" data-act="gopen" data-id="${c.id}" aria-expanded="${!!open}">
        <span class="nm"><span class="clsname">${dot(c.color)}${esc(c.name)}</span><small>${esc(c.teacher)}</small></span>
        <span class="gl">${l}</span><span class="bar"><i style="width:${c.pct}%"></i></span><span class="gp">${c.pct}%</span><span class="chev">${icon('chevD')}</span></button>
        <div class="g-list">${items}</div></div>`;
    }).join('');
    return col(`${pageHead(parent ? 'Joey’s grades' : 'Grades', `GPA ${gpa()}${miss ? ` · <a data-act="nav" data-view="today">${miss} missing</a>` : ''}`)}
      <div class="blk">${rows}</div>`);
  }

  /* ---------- messages ---------- */
  function vMessages() {
    const all = msgs(), unread = all.filter(m => m.unread).length, q = S.ui.msgQ.trim().toLowerCase();
    let list = all.filter(m => S.ui.msgFilter === 'all' || (S.ui.msgFilter === 'unread' ? m.unread : m.flagged));
    if (q) list = list.filter(m => (m.from + ' ' + m.subject + ' ' + m.thread.map(t => t.text).join(' ')).toLowerCase().includes(q));
    if (!S.ui.msgSel && window.innerWidth > 900 && list.length) { S.ui.msgSel = list[0].id; setRead(list[0].id, false); }
    const sel = all.find(m => m.id === S.ui.msgSel);
    const rows = list.map(m => { const last = m.thread[m.thread.length - 1], c = m.cls ? D.cls(m.cls) : null;
      return `<button class="mrow${m.unread ? ' unread' : ''}${m.id === S.ui.msgSel ? ' on' : ''}" data-act="msgOpen" data-id="${m.id}">
        ${avatar(m.from)}<span class="nm">${esc(m.from)}${m.unread ? '<i class="udot"></i>' : ''}</span><span class="tm">${esc(stamp(last.at))}</span>
        <span class="sj">${esc(m.subject)}</span><span class="pv">${esc(firstSentence(last.text))}</span>
        <span class="pl">${tag(m.tag)}${c ? `<span class="pill">${dot(c.color)}&nbsp;${esc(c.name)}</span>` : ''}</span>
        <span class="st${m.flagged ? ' on' : ''}">${icon('star')}</span></button>`; }).join('') || '<div class="empty" style="border:0;padding:24px 8px">No messages here.</div>';
    const seg = ['all', 'unread', 'flagged'].map(f => `<button class="${S.ui.msgFilter === f ? 'on' : ''}" data-act="msgFilter" data-f="${f}">${f[0].toUpperCase() + f.slice(1)}</button>`).join('');
    let read = '<div class="m-empty">Select a message to read it.</div>';
    if (sel) {
      const c = sel.cls ? D.cls(sel.cls) : null;
      const thread = sel.thread.map(t => `<div class="msg${t.who === 'me' ? ' me' : ''}"><div class="meta">${t.who === 'me' ? 'You' : esc(sel.from)} · ${esc(stampLong(t.at))}</div>${t.text.split(/\n\n+/).map(p => `<p>${esc(p)}</p>`).join('')}</div>`).join('');
      read = `<div class="m-inner"><div class="hd"><h1>${esc(sel.subject)}</h1><button class="ibtn" data-act="msgStar" data-id="${sel.id}" aria-label="Flag">${icon('star')}</button></div>
        <div class="who">${avatar(sel.from)}<div class="n"><b>${esc(sel.from)}</b><span>${c ? esc(c.name) : esc(sel.tag === 'Henrico' ? 'District' : 'School')}</span></div>${tag(sel.tag)}</div>
        ${thread}
        <div class="reply"><textarea data-keep="draft" data-id="${sel.id}" placeholder="Write a reply" aria-label="Reply">${esc(S.ui.drafts[sel.id] || '')}</textarea><div class="acts"><button class="btn primary" data-act="sendReply" data-id="${sel.id}">Send reply</button></div></div></div>`;
    }
    return `<div class="msgs${S.ui.reading ? ' reading' : ''}" style="height:100%"><section class="m-list"><div class="m-head"><div class="t"><div><h1>Inbox</h1><small>${unread} unread</small></div><button class="btn primary" data-act="compose">Compose</button></div>
      <div class="search">${icon('search')}<input type="search" data-in="msgQ" placeholder="Search messages" value="${esc(S.ui.msgQ)}" aria-label="Search messages"></div><div class="seg">${seg}</div></div>
      <div class="m-items">${rows}</div></section>
      <section class="m-read">${S.ui.reading ? `<button class="ibtn m-back" data-act="msgBack" aria-label="Back">${icon('chevL')}</button>` : ''}${read}</section></div>`;
  }
  function setRead(id, doRender) { const st = P.msg[id] || (P.msg[id] = {}); if (st.unread !== false) { st.unread = false; save(); } if (doRender) render(); }

  /* ---------- calendar ---------- */
  function vCalendar() {
    const edit = P.role === 'teacher', now = new Date();
    if (!S.ui.cal) S.ui.cal = { y: now.getFullYear(), m: now.getMonth() };
    const { y, m } = S.ui.cal, q = S.ui.calQ.trim().toLowerCase();
    const evs = events().filter(e => !q || e.title.toLowerCase().includes(q));
    const first = new Date(y, m, 1), start = D.addDays(first, -first.getDay()), last = new Date(y, m + 1, 0);
    const weeks = Math.ceil((first.getDay() + last.getDate()) / 7), todayIso = D.iso(D.today);
    let body = '';
    for (let w = 0; w < weeks; w++) {
      body += '<tr>';
      for (let d = 0; d < 7; d++) {
        const dt = D.addDays(start, w * 7 + d), iso = D.iso(dt), out = dt.getMonth() !== m, list = evs.filter(e => e.date === iso);
        body += `<td class="${out ? 'out' : ''}${edit ? ' edit' : ''}" ${edit ? `data-act="newEvent" data-date="${iso}"` : ''}><span class="dn${iso === todayIso ? ' today' : ''}">${dt.getDate()}</span>
          ${list.map(e => `<button class="chip" style="--c:${D.EVENT_TYPES[e.type].color}" data-act="openEvent" data-id="${e.id}">${esc(e.title)}${e.time ? `<small>${esc(e.time)}</small>` : ''}</button>`).join('')}
          ${list.length ? `<div class="cdots">${list.map(e => `<i class="dot" style="background:${D.EVENT_TYPES[e.type].color}"></i>`).join('')}</div>` : ''}</td>`;
      }
      body += '</tr>';
    }
    const monthEv = evs.filter(e => { const d = D.parse(e.date); return d.getFullYear() === y && d.getMonth() === m; }).sort((a, b) => a.date.localeCompare(b.date));
    const rows = monthEv.map(e => { const t = D.EVENT_TYPES[e.type]; return `<div class="ev-row"><span class="d">${esc(fmtDate(e.date))}</span><span class="tt"><button data-act="openEvent" data-id="${e.id}" style="font-weight:600;text-align:left">${esc(e.title)}</button><span class="tag" style="--c:${t.color}"><span class="dot"></span>${esc(t.label)}</span></span><span class="sec2 tm nw">${esc(e.time || 'All day')}</span></div>`; }).join('');
    return `<div class="cal"><div class="toolbar"><button class="ibtn" data-act="calPrev" aria-label="Previous month">${icon('chevL')}</button><button class="ibtn" data-act="calNext" aria-label="Next month">${icon('chevR')}</button>
      <h1>${MO[m]} ${y}</h1><button class="btn sec sm" data-act="calToday">Back to today</button><span class="sp"></span>
      ${S.ui.calSearch ? `<div class="qsearch"><input type="search" data-in="calQ" placeholder="Search events" value="${esc(S.ui.calQ)}" aria-label="Search events"></div>` : ''}
      ${edit ? '<button class="btn primary sm" data-act="newEvent">New event</button>' : ''}
      <button class="ibtn" data-act="calSearch" aria-label="Search events">${icon('search')}</button><button class="ibtn" data-act="bellSettings" aria-label="Notifications">${icon('bell')}</button><button class="ibtn" data-act="settings" aria-label="Settings">${icon('gear')}</button></div>
      <table class="mgrid"><thead><tr>${WD.map(w => `<th>${w.slice(0, 3)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>
      <div class="cal-list"><div class="sec-h"><h2>Events in ${MO[m]}</h2></div>${rows || '<div class="empty">No events this month.</div>'}</div></div>`;
  }
  function eventDialog(id, date) {
    const e = id ? events().find(x => x.id === id) : null, edit = P.role === 'teacher';
    if (!edit) { const t = D.EVENT_TYPES[e.type]; return `<div class="dialog"><h2>${esc(e.title)}</h2><dl class="kv"><dt>Date</dt><dd>${esc(fmtDate(e.date))}</dd><dt>Time</dt><dd>${esc(e.time || 'All day')}</dd><dt>Type</dt><dd><span class="tag" style="--c:${t.color}"><span class="dot"></span>${esc(t.label)}</span></dd></dl><div class="acts"><button class="btn sec" data-act="close">Close</button></div></div>`; }
    return `<form class="dialog" data-form="event" data-id="${e ? e.id : ''}"><h2>${e ? 'Edit event' : 'New event'}</h2>
      <label class="field"><span>Title</span><input type="text" name="title" required placeholder="e.g. Unit 5 review session" value="${esc(e ? e.title : '')}"></label>
      <label class="field"><span>Date</span><input type="date" name="date" required value="${esc(e ? e.date : date || D.iso(D.today))}"></label>
      <label class="field"><span>Type</span><select name="type">${Object.keys(D.EVENT_TYPES).map(k => `<option value="${k}"${e && e.type === k ? ' selected' : ''}>${D.EVENT_TYPES[k].label}</option>`).join('')}</select></label>
      <label class="field"><span>Time (optional)</span><input type="text" name="time" placeholder="e.g. 6:30 pm" value="${esc(e ? e.time : '')}"></label>
      <div class="acts">${e ? '<button type="button" class="btn sec l" data-act="delEvent" data-id="' + e.id + '">Delete</button>' : ''}<button type="button" class="btn sec" data-act="close">Cancel</button><button class="btn primary" type="submit">Save</button></div></form>`;
  }

  /* ---------- course sign-up ---------- */
  function vSignup() {
    if (!S.ui.signup) S.ui.signup = P.signup ? { math: P.signup.math, el: P.signup.el.slice() } : { math: 'math8', el: [] };
    const su = S.ui.signup, C = D.COURSES;
    const seats = c => { const low = c.seats <= 4; return `<div class="seats"><span class="bar${low ? ' low' : ''}"><i style="width:${(c.seats / c.cap * 100).toFixed(0)}%"></i></span><span>${c.seats} of ${c.cap} seats left</span>${low ? '<span class="pill amber">Few seats left</span>' : ''}</div>`; };
    const card = (c, kind, on) => `<button class="cc${kind === 'el' ? ' sq' : ''}${on ? ' on' : ''}" data-act="${kind === 'el' ? 'signupEl' : 'signupMath'}" data-id="${c.id}" role="${kind === 'el' ? 'checkbox' : 'radio'}" aria-checked="${on}"><span class="rad"></span><span class="b"><b>${esc(c.name)}</b> <span class="sec2" style="font-size:.8125rem">· ${c.credits} ${c.credits === 1 ? 'credit' : 'credits'}</span><p>${esc(c.desc)}</p>${seats(c)}</span></button>`;
    const sent = P.signup;
    return col(`${pageHead('Course sign-up', 'Choose your courses for next year.')}
      ${section('Required course', 'Choose one', `<div class="cards one">${C.required.map(c => card(c, 'math', su.math === c.id)).join('')}</div>`)}
      ${section('Electives', `Choose up to 2 · ${su.el.length} chosen`, `<div class="cards">${C.electives.map(c => card(c, 'el', su.el.includes(c.id))).join('')}</div>`)}
      <div class="blk">${sent ? `<div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap"><span>Request sent to ${esc(D.ROLES.counselor.person)}. You will see an update in Messages.</span><button class="btn sec sm" data-act="signupEdit">Change request</button></div>` : `<button class="btn primary lg" data-act="sendRequest">Send request</button>`}</div>
      ${section('How it works', '', `<div class="steps"><div><div class="n">1</div><b>Choose</b><p>Pick one required course and up to two electives.</p></div><div><div class="n">2</div><b>Send</b><p>Your request goes to your counselor for review.</p></div><div><div class="n">3</div><b>Confirm</b><p>You will hear back about your schedule before the new year.</p></div></div>`)}`);
  }

  /* ---------- parent ---------- */
  function vParentToday() {
    const now = new Date(), forms = D.FORMS.filter(f => { const a = D.ASSIGNMENTS.find(x => x.id === f.item); return (P.status[a.id] || a.status) !== 'graded'; });
    const frow = forms.map(f => { const c = D.cls(f.cls), signed = P.forms[f.id];
      return rowHtml({ ico: `<span class="ico">${icon('form')}</span>`, title: esc(f.title), right: signed ? 'Signed' : 'Needs signature', sub: clsLabel(c), act: signed ? `<span class="pill green">Signed ${esc(fmtDate(signed))}</span>` : `<button class="btn sec sm" data-act="signForm" data-id="${f.id}">Sign form</button>` }); }).join('');
    return col(`${pageHead('Joey’s school life', esc(dayLine(now)))}
      ${section('Missing work', missing().length ? `${missing().length} missing` : '', missingRows(false))}
      ${section('Makeup forms', 'To sign', frow || '<div class="empty">No forms to sign.</div>')}
      ${section('Announcements', 'Newest first', annList(annFor('parent'), 'No announcements.'))}`);
  }

  /* ---------- teacher ---------- */
  function vTeacherToday() {
    const now = new Date(), day = D.schoolDay(now), nowMin = now.getHours() * 60 + now.getMinutes();
    let rows = '<div class="empty">There are no classes today.</div>';
    if (day) rows = D.TEACHER_DAY[day].map(t => { const b = D.BELL.find(x => x.slot === t.slot), p = periodOf(t.slot, day), cur = nowMin >= b.s && nowMin < b.e;
      return rowHtml({ ico: `<span class="ico">${icon(t.n ? 'calc' : 'clock')}</span>`, title: `Period ${p} · ${esc(t.name)}`, right: nw(range(b.s, b.e)), sub: `${esc(t.room)}${t.n ? ` · ${pluralize(t.n, 'student')}` : ''}`, cls: cur ? 'now' : '' }); }).join('');
    const lim = D.iso(D.addDays(D.today, 14)), t0 = D.iso(D.today), up = events().filter(e => e.date >= t0 && e.date <= lim).sort((a, b) => a.date.localeCompare(b.date));
    return col(`${pageHead(`${greet()}, Mr. Abielmona`, esc(dayLine(now)))}
      ${section('Your classes today', esc(D.SCHOOL.hours), rows)}
      ${section('Coming up', 'Next 14 days', up.length ? up.map(e => { const t = D.EVENT_TYPES[e.type]; return rowHtml({ ico: `<span class="ico">${icon('cal')}</span>`, title: esc(e.title), right: nw(fmtDate(e.date)), sub: `<span class="tag" style="--c:${t.color}"><span class="dot"></span>${esc(t.label)}</span>${e.time ? ' <span style="margin-left:6px">' + esc(e.time) + '</span>' : ''}` }); }).join('') : '<div class="empty">Nothing scheduled.</div>')}`);
  }
  function vGrading() {
    const q = queue();
    const rows = q.map(i => rowHtml({ ico: avatar(i.student), title: esc(i.title), right: `<span class="pill amber">${pluralize(daysLate(i.due), 'day')} late</span>`, sub: `${esc(i.student)} · ${esc(D.cls(i.cls).name)} · Due ${nw(fmtDate(i.due))}`, act: `<button class="btn primary sm" data-act="accept" data-id="${i.id}">Accept — mark as graded</button>` })).join('');
    return col(`${pageHead('Grading queue', q.length ? `${pluralize(q.length, 'late submission')} waiting for you` : 'Everything is graded.')}<div class="blk">${rows || '<div class="empty">The queue is empty.</div>'}</div>`);
  }
  function vTeacherAnnounce() {
    const mine = anns().filter(a => a.author === 'Abir Abielmona');
    return col(`${pageHead('Announcements', 'Post a note for your students and their families.')}
      <section class="blk"><div class="card">
        <label class="field"><span>Title</span><input type="text" id="annT" placeholder="e.g. Unit 4 test moved to Friday"></label>
        <label class="field"><span>Audience</span><select id="annA"><option value="students">All Algebra I students and families</option></select></label>
        <label class="field"><span>Message</span><textarea id="annM" placeholder="Write a short note for your students and their families"></textarea></label>
        <div style="display:flex;justify-content:flex-end"><button class="btn primary" data-act="teacherPost">Post announcement</button></div></div></section>
      ${section('Your announcements', 'Newest first', annList(mine, 'You have not posted yet.'))}`);
  }

  /* ---------- counselor ---------- */
  function vCounselorToday() {
    const now = new Date(), C = D.COUNSELOR;
    return col(`${pageHead(`${greet()}, Ms. Carter`, esc(fmtLong(now)))}
      ${section('Today’s meetings', pluralize(C.meetings.length, 'meeting'), C.meetings.map(m => rowHtml({ ico: avatar(m.student), title: esc(m.student), right: nw(m.time), sub: esc(m.topic) })).join(''))}
      ${section('Open referrals', pluralize(C.referrals.length, 'referral'), C.referrals.map(r => rowHtml({ ico: avatar(r.student), title: esc(r.student), right: nw(fmtDate(r.date)), sub: `${esc(r.reason)} · from ${esc(r.from)}` })).join(''))}`);
  }
  function vFollowups() {
    const rows = D.COUNSELOR.followups.map(f => { const s = P.fu[f.id] || f.status, cls = s === 'Done' ? 'green' : s === 'Scheduled' ? 'blue' : 'amber';
      return `<tr><td><b>${esc(f.student)}</b></td><td>${f.grade}</td><td>${esc(f.reason)}</td><td class="nw">${esc(fmtDate(f.date))}</td><td><button class="pill ${cls}" data-act="fuCycle" data-id="${f.id}" aria-label="Change status">${s}</button></td></tr>`; }).join('');
    return col(`${pageHead('Follow-ups', 'Select a status to move it along.')}<div class="blk tbl-wrap"><table class="tbl stack"><thead><tr><th>Student</th><th>Grade</th><th>Reason</th><th>Date</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>`);
  }

  /* ---------- admin + central ---------- */
  const att = D.ATTENDANCE, attNow = att[att.length - 1];
  function chartHtml() {
    const lo = 90, hi = 100, y = v => ((hi - v) / (hi - lo)) * 100;
    const grid = [90, 92, 94, 96, 98, 100].map(v => `<div class="gl-line" style="top:${y(v)}%"><span>${v}%</span></div>`).join('');
    const xs = att.map((v, i) => (i + 0.5) / att.length * 100);
    const pts = att.map((v, i) => `${xs[i]},${y(v)}`).join(' ');
    return `<div class="chart" role="img" aria-label="Daily attendance, last 10 school days">${grid}<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon class="area" points="${xs[0]},100 ${pts} ${xs[xs.length - 1]},100"/><polyline points="${pts}"/></svg>${att.map((v, i) => `<i class="pt" style="left:${xs[i]}%;top:${y(v)}%" title="${v}%"></i>`).join('')}</div>
      <div class="chart-x">${D.attDates.map(d => { const x = D.parse(d); return `<span>${x.getMonth() + 1}/${x.getDate()}</span>`; }).join('')}</div>
      <p class="chart-cap">Daily attendance, last 10 school days. Scale runs from 90% to 100%.</p>`;
  }
  function vAdminToday() {
    const enrol = D.HC_ENROLMENT || D.SCHOOLS[0].enrol, absent = Math.round(enrol * (1 - attNow / 100));
    const lastDay = D.parse(D.attDates[D.attDates.length - 1]);
    const stats = `<div class="stats"><div class="stat"><div class="v">${enrol}</div><div class="k">Students enrolled</div></div><div class="stat"><div class="v">${attNow.toFixed(1)}%</div><div class="k">Attendance, ${MOS[lastDay.getMonth()]} ${lastDay.getDate()}</div></div><div class="stat"><div class="v">${absent}</div><div class="k">Students absent</div></div>`;
    return col(`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap">${pageHead(`${greet()}, Dr. Terrier`, esc(`${D.SCHOOL.name} · ${D.SCHOOL.mascot}`))}<button class="btn primary" data-act="newAnn">New announcement</button></div>
      ${stats}</div>
      ${section('Attendance', 'Last 10 school days', chartHtml())}
      ${section('Recent announcements', 'Newest first', annList(anns().slice(0, 3), 'No announcements.'))}`);
  }
  function vAnnounceAdmin() {
    const central = P.role === 'central', list = central ? anns().filter(a => a.tag === 'Henrico') : anns();
    return col(`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap">${pageHead('Announcements', central ? 'District announcements' : 'Everything posted to the school')}<button class="btn primary" data-act="newAnn">New announcement</button></div>
      <div class="blk">${annList(list, 'No announcements.')}</div>`);
  }
  function vCentral() {
    const S_ = D.SCHOOLS, tot = S_.reduce((s, x) => s + x.enrol, 0), w = S_.reduce((s, x) => s + x.enrol * x.att, 0) / tot;
    const rows = S_.map(s => `<tr><td><b>${esc(s.name)}</b></td><td>${esc(s.level)}</td><td class="num">${s.enrol.toLocaleString('en-US')}</td><td class="num">${s.att.toFixed(1)}%</td></tr>`).join('');
    return col(`${pageHead(`${greet()}, Dr. Reyes`, 'District overview')}
      <div class="stats"><div class="stat"><div class="v">${S_.length}</div><div class="k">Schools</div></div><div class="stat"><div class="v">${tot.toLocaleString('en-US')}</div><div class="k">Students enrolled</div></div><div class="stat"><div class="v">${w.toFixed(1)}%</div><div class="k">Attendance, weighted by enrolment</div></div></div>
      ${section('Schools', 'Enrolment and attendance', `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>School</th><th>Level</th><th class="num">Enrolment</th><th class="num">Attendance</th></tr></thead><tbody>${rows}</tbody></table></div>`)}`);
  }

  const VIEWS = {
    student: { today: vStudentToday, classes: vClasses, messages: vMessages, grades: vGrades, signup: vSignup, calendar: vCalendar },
    parent: { today: vParentToday, grades: vGrades, calendar: vCalendar },
    teacher: { today: vTeacherToday, grading: vGrading, announce: vTeacherAnnounce, calendar: vCalendar },
    counselor: { today: vCounselorToday, followups: vFollowups },
    admin: { today: vAdminToday, announce: vAnnounceAdmin },
    central: { today: vCentral, announce: vAnnounceAdmin }
  };

  /* ---------- modal + settings ---------- */
  const openModal = html => { $modal.innerHTML = html; $modal.hidden = false; const f = $modal.querySelector('input,textarea,select,button'); if (f && !f.closest('.settings')) f.focus(); };
  const closeModal = () => { $modal.hidden = true; $modal.innerHTML = ''; S.draft = null; };

  function settingsHtml() {
    const d = S.draft, r = role();
    const tabs = [['General', 'info'], ['Appearance', 'brush'], ['Notifications', 'bell'], ['Privacy', 'lock'], ['Account', 'users']];
    const group = (title, inner) => `<div class="set-group">${title ? `<div class="set-group-title">${title}</div>` : ''}${inner}</div>`;
    const kv = (k, v) => `<div class="set-row"><div class="k"><b>${esc(k)}</b></div><div class="v">${esc(v)}</div></div>`;
    const opt = (key, val, title, sub) => `<button type="button" class="set-row opt" role="radio" aria-checked="${d[key] === val}" data-act="draft" data-k="${key}" data-v="${val}"><span class="k"><b>${title}</b>${sub ? `<span>${sub}</span>` : ''}</span><span class="ck">${d[key] === val ? icon('check') : ''}</span></button>`;
    const sw = (grp, key, title, sub) => `<div class="set-row"><div class="k"><b>${title}</b><span>${sub}</span></div><button type="button" class="switch" role="switch" aria-checked="${d[grp][key]}" data-act="drawSwitch" data-g="${grp}" data-k="${key}" aria-label="${title}"></button></div>`;
    let h = '', sub = '', body = '';
    if (S.tab === 'General') {
      h = 'General'; sub = 'Your school and how the day is organised.';
      body = group('School', kv('School', D.SCHOOL.name) + kv('Address', D.SCHOOL.address) + kv('Principal', D.SCHOOL.principal) + kv('Mascot', D.SCHOOL.mascot))
        + group('Day', kv('School hours', D.SCHOOL.hours) + kv('Half-day dismissal', D.SCHOOL.halfDay) + kv('Schedule', 'Day 1 = periods 1–4, Day 2 = periods 5–8'))
        + `<p class="note">The names, grades and messages in this app are sample data.</p>`;
    }
    if (S.tab === 'Appearance') {
      h = 'Appearance'; sub = 'Choose how the dashboard looks on this device.';
      body = group('Theme', opt('theme', 'dark', 'Dark', 'Easy on the eyes. This is the default.') + opt('theme', 'light', 'Light', 'Warm paper tones.') + opt('theme', 'system', 'System', 'Match your device.'))
        + group('Density', opt('density', 'comfortable', 'Comfortable', 'More space between rows.') + opt('density', 'compact', 'Compact', 'Fit more on screen.'))
        + group('Font size', opt('font', 'small', 'Small', '') + opt('font', 'medium', 'Medium', '') + opt('font', 'large', 'Large', ''));
    }
    if (S.tab === 'Notifications') {
      h = 'Notifications'; sub = 'Choose what is worth interrupting you for.';
      body = group('', sw('notif', 'messages', 'New messages', 'When a teacher or the district writes to you.') + sw('notif', 'missing', 'Missing work', 'A reminder when something is past due.') + sw('notif', 'announcements', 'Announcements', 'School and district announcements.') + sw('notif', 'digest', 'Daily summary', 'One short email each morning.'));
    }
    if (S.tab === 'Privacy') {
      h = 'Privacy'; sub = 'Control what others can see about your activity.';
      body = group('', sw('priv', 'receipts', 'Read receipts', 'Let senders see when you opened a message.') + sw('priv', 'usage', 'Usage reports', 'Include this account in anonymous usage counts.'));
    }
    if (S.tab === 'Account') {
      const extra = { student: [['Grade', '7'], ['Advisory', `${D.ADVISORY.teacher}, ${D.ADVISORY.room}`]], parent: [['Student', 'Joey Natale, grade 7']], teacher: [['Class', 'Algebra I, Rm 2808']], counselor: [['Office', 'Student services']], admin: [['School', D.SCHOOL.name]], central: [['Office', 'District Central Office']] }[P.role];
      h = 'Account'; sub = 'The account you are signed in with.';
      body = group('', `<div class="identity">${avatar(r.person)}<div class="k"><b>${esc(r.person)}</b><span>${esc(r.sub)}</span></div></div>`)
        + group('Details', kv('Name', r.person) + kv('Role', r.label) + extra.map(e => kv(e[0], e[1])).join(''))
        + group('Session', `<div class="set-row"><div class="k"><b>Switch role</b><span>Return to the sign-in screen.</span></div><button type="button" class="btn sec sm" data-act="switchRole">Switch</button></div><div class="set-row"><div class="k"><b>Sign out</b><span>You can sign back in with a demo account.</span></div><button type="button" class="btn sec sm" data-act="signout">Sign out</button></div>`);
    }
    return `<div class="settings" role="dialog" aria-label="Settings"><div class="set-nav"><h2>Settings</h2>${tabs.map(t => `<button class="navrow${S.tab === t[0] ? ' on' : ''}" data-act="tab" data-t="${t[0]}">${icon(t[1])}<span class="lbl">${t[0]}</span></button>`).join('')}</div>
      <div class="set-main"><button class="ibtn set-close" data-act="close" aria-label="Close">${icon('x')}</button><div class="set-body"><div class="pane-inner"><h3>${h}</h3><p class="pane-sub">${sub}</p>${body}</div></div><div class="set-foot"><button class="btn sec" data-act="close">Cancel</button><button class="btn primary" data-act="saveSettings">Save changes</button></div></div></div>`;
  }
  const openSettings = tab => { S.draft = { theme: P.theme, density: P.density, font: P.font, notif: Object.assign({}, P.notif), priv: Object.assign({}, P.priv) }; S.tab = tab || 'General'; openModal(settingsHtml()); };
  function applyPrefs() {
    const t = P.theme === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : P.theme;
    const h = document.documentElement; h.setAttribute('data-theme', t); h.setAttribute('data-density', P.density);
    h.style.setProperty('--fs', { small: .94, medium: 1, large: 1.1 }[P.font]);
  }

  function bellDialog() {
    const rows = D.BELL.map(b => `<tr><td>${esc(b.slot ? b.label : b.label)}${b.note ? `<br><span class="sec2" style="font-size:.75rem">${esc(b.note)}</span>` : ''}</td><td>${esc(range(b.s, b.e))}</td></tr>`).join('');
    openModal(`<div class="dialog wide"><h2>Bell schedule</h2><table class="bell-t"><tbody>${rows}</tbody></table><p class="sec2" style="margin-top:14px;font-size:.8125rem">Day 1 = periods 1–4. Day 2 = periods 5–8. Half-day dismissal is at ${esc(D.SCHOOL.halfDay)}.</p><div class="acts"><button class="btn sec" data-act="close">Close</button></div></div>`);
  }
  function schoolDialog() {
    const s = D.SCHOOL;
    openModal(`<div class="dialog wide"><h2>${esc(s.name)}</h2><dl class="kv"><dt>Address</dt><dd>${esc(s.address)}</dd><dt>Mascot</dt><dd>${esc(s.mascot)}</dd><dt>Hours</dt><dd>${esc(s.hours)}</dd><dt>Half-day dismissal</dt><dd>${esc(s.halfDay)}</dd><dt>Principal</dt><dd>${esc(s.principal)}</dd></dl><p class="sec2" style="margin-top:14px">${esc(s.motto)}</p><div class="acts"><button class="btn sec" data-act="close">Close</button></div></div>`);
  }
  function annDialog() {
    const central = P.role === 'central';
    openModal(`<form class="dialog" data-form="ann"><h2>New announcement</h2>
      <label class="field"><span>Title</span><input type="text" name="title" required placeholder="e.g. Early dismissal on Friday"></label>
      <label class="field"><span>Audience</span><select name="aud"><option value="everyone">Everyone</option><option value="students">Students</option><option value="parents">Parents</option><option value="teachers">Teachers</option></select></label>
      <label class="field"><span>Message</span><textarea name="body" required placeholder="Write the announcement"></textarea></label>
      <div class="acts"><button type="button" class="btn sec" data-act="close">Cancel</button><button class="btn primary" type="submit">Post</button></div></form>`);
    void central;
  }
  function composeDialog() {
    const people = D.CLASSES.map(c => c.teacher).concat([D.ADVISORY.teacher]);
    openModal(`<form class="dialog" data-form="compose"><h2>New message</h2>
      <label class="field"><span>To</span><select name="to">${people.map(p => `<option>${esc(p)}</option>`).join('')}</select></label>
      <label class="field"><span>Subject</span><input type="text" name="subject" required placeholder="What is this about?"></label>
      <label class="field"><span>Message</span><textarea name="body" required placeholder="Write your message"></textarea></label>
      <div class="acts"><button type="button" class="btn sec" data-act="close">Cancel</button><button class="btn primary" type="submit">Send</button></div></form>`);
  }

  /* ---------- actions ---------- */
  const A = {
    pickRole: t => { S.ui.selRole = t.dataset.role; render(); },
    signin: () => { P.role = S.ui.selRole; S.view = 'today'; S.fresh = true; save(); render(); },
    nav: t => { $root.querySelector('.app')?.classList.remove('open'); if (t.dataset.view === S.view && !S.ui.reading) return; S.ui.reading = false; go(t.dataset.view); },
    menu: () => $root.querySelector('.app').classList.toggle('open'),
    close: () => closeModal(),
    settings: () => openSettings('General'),
    bellSettings: () => openSettings('Notifications'),
    bell: () => bellDialog(), schoolinfo: () => schoolDialog(),
    tab: t => { S.tab = t.dataset.t; $modal.innerHTML = settingsHtml(); },
    draft: t => { S.draft[t.dataset.k] = t.dataset.v; $modal.innerHTML = settingsHtml(); },
    drawSwitch: t => { S.draft[t.dataset.g][t.dataset.k] = !S.draft[t.dataset.g][t.dataset.k]; $modal.innerHTML = settingsHtml(); },
    saveSettings: () => { Object.assign(P, { theme: S.draft.theme, density: S.draft.density, font: S.draft.font, notif: S.draft.notif, priv: S.draft.priv }); save(); applyPrefs(); closeModal(); render(); },
    switchRole: () => { closeModal(); P.role = null; save(); render(); },
    signout: () => { closeModal(); P.role = null; save(); render(); },
    finish: t => { P.status[t.dataset.id] = 'submitted'; save(); render(); },
    accept: t => { const id = t.dataset.id; if (D.ASSIGNMENTS.find(a => a.id === id)) P.status[id] = 'graded'; else P.accepted[id] = true; save(); render(); },
    gopen: t => { S.ui.gradeOpen[t.dataset.id] = !S.ui.gradeOpen[t.dataset.id]; render(); },
    msgOpen: t => { S.ui.msgSel = t.dataset.id; S.ui.reading = true; setRead(t.dataset.id, false); render(); },
    msgBack: () => { S.ui.reading = false; render(); },
    msgFilter: t => { S.ui.msgFilter = t.dataset.f; S.ui.msgSel = null; render(); },
    msgStar: t => { const m = msgs().find(x => x.id === t.dataset.id); (P.msg[m.id] || (P.msg[m.id] = {})).flagged = !m.flagged; save(); render(); },
    compose: () => composeDialog(),
    sendReply: t => { const id = t.dataset.id, txt = (S.ui.drafts[id] || '').trim(); if (!txt) return; const st = P.msg[id] || (P.msg[id] = {}); (st.extra = st.extra || []).push({ at: new Date().toISOString(), text: txt }); S.ui.drafts[id] = ''; save(); render(); },
    calPrev: () => { const c = S.ui.cal; const d = new Date(c.y, c.m - 1, 1); S.ui.cal = { y: d.getFullYear(), m: d.getMonth() }; render(); },
    calNext: () => { const c = S.ui.cal; const d = new Date(c.y, c.m + 1, 1); S.ui.cal = { y: d.getFullYear(), m: d.getMonth() }; render(); },
    calToday: () => { S.ui.cal = null; render(); },
    calSearch: () => { S.ui.calSearch = !S.ui.calSearch; if (!S.ui.calSearch) S.ui.calQ = ''; render(); const i = $root.querySelector('[data-in="calQ"]'); if (i) i.focus(); },
    newEvent: t => { if (P.role === 'teacher') openModal(eventDialog(null, t.dataset.date)); },
    openEvent: t => openModal(eventDialog(t.dataset.id)),
    delEvent: t => { P.events = events().filter(e => e.id !== t.dataset.id); save(); closeModal(); render(); },
    teacherPost: () => { const t = document.getElementById('annT').value.trim(), m = document.getElementById('annM').value.trim(); if (!t || !m) { (t ? document.getElementById('annM') : document.getElementById('annT')).focus(); return; } P.ann.push({ id: 'p' + Date.now(), tag: 'Teacher', author: 'Abir Abielmona', title: t, body: m, aud: 'students', at: new Date().toISOString() }); save(); render(); },
    newAnn: () => annDialog(),
    signForm: t => { P.forms[t.dataset.id] = D.iso(new Date()); save(); render(); },
    fuCycle: t => { const f = D.COUNSELOR.followups.find(x => x.id === t.dataset.id), order = ['Open', 'Scheduled', 'Done']; const cur = P.fu[f.id] || f.status; P.fu[f.id] = order[(order.indexOf(cur) + 1) % 3]; save(); render(); },
    signupMath: t => { S.ui.signup.math = t.dataset.id; render(); },
    signupEl: t => { const el = S.ui.signup.el, id = t.dataset.id; if (el.includes(id)) el.splice(el.indexOf(id), 1); else if (el.length < 2) el.push(id); render(); },
    sendRequest: () => { P.signup = { math: S.ui.signup.math, el: S.ui.signup.el.slice() }; save(); render(); },
    signupEdit: () => { P.signup = null; save(); render(); }
  };

  document.addEventListener('click', e => {
    if (e.target === $modal) { closeModal(); return; }
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const fn = A[t.dataset.act];
    if (fn) { if (t.tagName === 'A') e.preventDefault(); fn(t); }
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.in) { if (t.dataset.in === 'msgQ') S.ui.msgQ = t.value; if (t.dataset.in === 'calQ') S.ui.calQ = t.value; render(); }
    else if (t.dataset.keep === 'draft') S.ui.drafts[t.dataset.id] = t.value;
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('form[data-form]'); if (!f) return;
    e.preventDefault();
    const v = n => f.elements[n].value.trim();
    if (f.dataset.form === 'event') {
      const list = events().map(x => Object.assign({}, x)), id = f.dataset.id, o = { title: v('title'), date: v('date'), type: v('type'), time: v('time') };
      if (!o.title || !o.date) return;
      if (id) Object.assign(list.find(x => x.id === id), o); else list.push(Object.assign({ id: 'u' + Date.now() }, o));
      P.events = list; S.ui.cal = { y: D.parse(o.date).getFullYear(), m: D.parse(o.date).getMonth() };
    }
    if (f.dataset.form === 'ann') P.ann.push({ id: 'p' + Date.now(), tag: P.role === 'central' ? 'Henrico' : 'School', author: P.role === 'central' ? 'Central Office' : D.ROLES.admin.person, title: v('title'), body: v('body'), aud: v('aud'), at: new Date().toISOString() });
    if (f.dataset.form === 'compose') {
      const id = 'u' + Date.now(), c = D.CLASSES.find(x => x.teacher === v('to'));
      P.added.push({ id, from: v('to'), tag: 'Teacher', cls: c ? c.id : 'adv', subject: v('subject'), unread: false, flagged: false, thread: [{ who: 'me', at: new Date().toISOString(), text: v('body') }] });
      S.ui.msgSel = id; S.ui.msgFilter = 'all'; S.ui.msgQ = '';
    }
    save(); closeModal(); render();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$modal.hidden) closeModal(); });
  setInterval(() => { if (P.role && S.view === 'today' && $modal.hidden && !document.activeElement.matches('input,textarea,select')) render(); }, 60000);

  applyPrefs();
  try { render(); } catch (err) {
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    P.role = null; P.events = null; P.added = []; P.ann = []; P.msg = {}; P.status = {};
    render();
  }
})();
