/* Hungary Creek student dashboard — UI-only demo. No backend, no real login. */
(function () {
  var D = window.HC_DATA;
  var app = document.getElementById('app');
  var ROLES = ['Student', 'Teacher', 'Counselor', 'Admin', 'Central Office', 'Parent'];
  var LOGIN_ROLES = [['Student', 'book'], ['Teacher', 'pencil'], ['Counselor', 'chat'], ['Admin/Principal', 'building'], ['Central Office', 'globe'], ['Parent', 'users']];
  var ROLE_FROM_LOGIN = { 'Admin/Principal': 'Admin' };
  var BLUE = '#00408F', GREEN = '#006030', LIGHT = '#90D0F0';
  var TYPE_COLOR = { 'Event': '#00408F', 'Half day': '#D97706', 'Testing': '#7C3AED' };
  var SRC_COLOR = { 'Teacher': '#00408F', 'Henrico district': '#006030', 'School': '#0E7490' };

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  var P = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    book: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0012 3z"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 001.3 2.2h12.4a1.5 1.5 0 001.3-2.2L14 9V3M7.5 15h9"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    palette: '<path d="M12 3a9 9 0 100 18c1.4 0 2-1 1.6-2-.5-1.3.3-2.5 1.7-2.5H18a3 3 0 003-3c0-5-4-10.5-9-10.5z"/><path d="M7.5 11h.01M10 7.5h.01M14.5 7.5h.01"/>',
    chat: '<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/>', dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', chevL: '<path d="M15 6l-6 6 6 6"/>', chevR: '<path d="M9 6l6 6-6 6"/>', chevD: '<path d="M6 9l6 6 6-6"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5h.01"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M16 4.6a3.5 3.5 0 010 6.8M18 14.2a6.5 6.5 0 013.5 5.8"/>',
    building: '<path d="M4 21V9l8-5 8 5v12M9 21v-6h6v6"/>', bell: '<path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15zM10 21h4"/>',
    pencil: '<path d="M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19z"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', music: '<path d="M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z"/>',
    code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>', news: '<path d="M5 4h12v16H7a2 2 0 01-2-2zM17 8h3v10a2 2 0 01-2 2M8 8h6M8 12h6M8 16h4"/>',
    home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>', file: '<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h6M9 17h6"/>', cap: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>'
  };
  function ic(n, extra) { return '<svg class="ic ' + (extra || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || P.check) + '</svg>'; }
  var MS = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" style="stroke:none"><rect x="2" y="2" width="9.5" height="9.5" fill="#F25022"/><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00"/><rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF"/><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900"/></svg>';
  function disc(icon, color, solid) { return '<span class="disc' + (solid ? ' solid' : '') + '" style="--c:' + color + '">' + ic(icon) + '</span>'; }

  /* ---------- state ---------- */
  var saved = {};
  try { saved = JSON.parse(store('hc_school') || '{}'); } catch (e) {}
  var state = {
    onboarded: store('hc_onboarded') === '1', signedIn: false, role: 'Student', tab: 'today', teacherTab: 'overview', loginRole: 'Student',
    school: Object.assign(clone(D.school), saved), theme: store('hc_theme') || 'system', dayOverride: 'auto', clock: 'live',
    missing: clone(D.missing), announcements: clone(D.announcements), events: clone(D.events),
    submissions: clone(D.submissionSeed), requests: clone(D.requestSeed), sentMessages: clone(D.sentSeed),
    signed: {}, notice: {}, editingEvent: null, calOffset: 0, classKey: null, query: '', prevTab: 'today'
  };
  state.school.colors = Object.assign({}, D.school.colors, state.school.colors);
  state.draft = clone({ name: state.school.name, mascot: state.school.mascot, motto: state.school.motto, colors: state.school.colors, logo: state.school.logo });

  function applyTheme() { var r = document.documentElement; if (state.theme === 'system') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', state.theme); }
  function applyBrand(c) { var r = document.documentElement.style; r.setProperty('--accent', c.blue); r.setProperty('--logo-green', c.green); r.setProperty('--logo-light', c.light); }

  /* ---------- time / classes ---------- */
  function now() { var d = new Date(); if (state.clock !== 'live') { d.setHours(0, 0, 0, 0); d.setMinutes(Number(state.clock)); } return d; }
  function minutes(d) { return d.getHours() * 60 + d.getMinutes(); }
  function fmtTime(m) { var h = Math.floor(m / 60), mm = m % 60; return ((h + 11) % 12 + 1) + ':' + String(mm).padStart(2, '0') + ' ' + (h < 12 ? 'AM' : 'PM'); }
  function fmtRange(b) { return fmtTime(b.s) + '–' + fmtTime(b.e); }
  function addDays(n) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; }
  function fmtDate(d, o) { return d.toLocaleDateString('en-US', o || { weekday: 'short', month: 'short', day: 'numeric' }); }
  function parseISO(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  /* Sample rotation: alternates each weekday, Mon Dec 7 2026 = Day 1 (real rotation calendar not provided). */
  function schoolDay(d) {
    if (state.dayOverride !== 'auto') return Number(state.dayOverride);
    var a = new Date(2026, 11, 7), x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var days = Math.round((x - a) / D.DAY), dow = ((days % 7) + 7) % 7;
    if (dow > 4) return null;
    return ((Math.floor(days / 7) * 5 + dow) % 2 + 2) % 2 === 0 ? 1 : 2;
  }
  function allClasses() { return D.classes[1].map(function (c) { return Object.assign({ day: 1 }, c); }).concat(D.classes[2].map(function (c) { return Object.assign({ day: 2 }, c); })); }
  function clsByKey(k) { return allClasses().filter(function (c) { return c.key === k; })[0]; }
  function clsByName(n) { return allClasses().filter(function (c) { return c.name === n; })[0]; }
  function period(c) { return c.slot + (c.day === 2 ? 4 : 0); }
  function col(k) { return D.classMeta[k].color; }
  function dueLabel(n) { if (n < -1) return Math.abs(n) + ' days overdue'; if (n === -1) return '1 day overdue'; if (n === 0) return 'Due today'; if (n === 1) return 'Due tomorrow'; return 'Due in ' + n + ' days'; }
  function ago(iso_) { var h = (Date.now() - new Date(iso_).getTime()) / 36e5; if (h < 1) return 'Just now'; if (h < 24) return Math.floor(h) + 'h ago'; return Math.floor(h / 24) + 'd ago'; }
  function shortName() { return state.school.name.replace(/\s+(Middle|Elementary|High)?\s*School$/i, '') || state.school.name; }
  function band(p) { return p >= 90 ? 'a' : p >= 80 ? 'b' : 'c'; }
  var PTS = { 'A+': 4, 'A': 4, 'A−': 3.7, 'B+': 3.3, 'B': 3, 'B−': 2.7, 'C+': 2.3, 'C': 2 };
  function gpa() { var t = 0, n = 0; allClasses().forEach(function (c) { t += PTS[D.grades[c.key].letter] || 0; n++; }); return (t / n).toFixed(2); }
  function openMissing() { return state.missing.filter(function (x) { return x.status === 'missing'; }); }

  /* ---------- shared pieces ---------- */
  function logoMark(c) {
    c = c || state.school.colors;
    if (state.school.logo && !c.noLogo) return '<img src="' + esc(state.school.logo) + '" alt="">';
    // Placeholder paw mark (not the official logo).
    return '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14" fill="' + esc(c.green) + '"/><g fill="' + esc(c.light) + '"><ellipse cx="8" cy="12" rx="1.9" ry="2.4" transform="rotate(-20 8 12)"/><ellipse cx="12" cy="8.2" rx="1.9" ry="2.5"/><ellipse cx="16.4" cy="8.2" rx="1.9" ry="2.5"/><ellipse cx="20.2" cy="12" rx="1.9" ry="2.4" transform="rotate(20 20.2 12)"/><path d="M14 13.4c-3 0-5.7 3.2-5.7 5.5 0 1.6 1.3 2.3 2.8 2.3 1.2 0 1.8-.5 2.9-.5s1.7.5 2.9.5c1.5 0 2.8-.7 2.8-2.3 0-2.3-2.7-5.5-5.7-5.5z"/></g></svg>';
  }
  function empty(title, text, icon) { return '<div class="empty"><div class="badge">' + ic(icon || 'check') + '</div><div class="t">' + esc(title) + '</div><div class="s">' + esc(text) + '</div></div>'; }
  function confirmBox(msg) { return '<div class="confirm" role="status">' + ic('check') + '<span>' + esc(msg) + '</span></div>'; }
  function sampleNote() { return '<span class="pill ghost">Sample data</span>'; }
  function count(n) { return '<span class="pill count' + (n ? '' : ' zero') + '">' + n + '</span>'; }
  function head(icon, color, eyebrow, title, lede) { return '<div class="page-head">' + disc(icon, color || BLUE, true) + '<div><div class="eyebrow">' + esc(eyebrow) + '</div><h1 class="h-section">' + esc(title) + '</h1>' + (lede ? '<p class="lede" style="margin-top:4px">' + esc(lede) + '</p>' : '') + '</div></div>'; }
  function cardHead(icon, color, title, right) { return '<div class="card-head">' + (icon ? disc(icon, color || BLUE) : '') + '<h2 class="h-card">' + esc(title) + '</h2>' + (right ? '<div>' + right + '</div>' : '') + '</div>'; }
  function sel(id, name, opts, cur) { return '<div class="selwrap"><select class="input" id="' + id + '" name="' + name + '">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(cur) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>' + ic('chevD') + '</div>'; }
  function sortedAnn(f) { return state.announcements.filter(f || function () { return true; }).sort(function (a, b) { return new Date(b.posted) - new Date(a.posted); }); }
  function srcTag(src) { return '<span class="tag" style="--c:' + (SRC_COLOR[src] || BLUE) + '">' + esc(src) + '</span>'; }

  function annFeed(list, opts) {
    opts = opts || {};
    if (!list.length) return empty('No announcements yet', 'New posts from teachers and the district will show up here.', 'mail');
    return '<div class="rows">' + list.map(function (a) {
      return '<div class="row wrap">' + disc(a.source === 'Teacher' ? 'pencil' : a.source === 'School' ? 'bell' : 'building', SRC_COLOR[a.source] || BLUE) +
        '<div class="grow"><div class="t">' + (!opts.noDots && a.unread ? '<span class="tag nodot" style="--c:' + BLUE + ';height:20px;padding:0 8px;font-size:11px;margin-right:8px;background:var(--accent);color:#fff">NEW</span>' : '') + esc(a.title) + '</div><div class="s">' + esc(a.body) + '</div>' +
        '<div class="actions" style="margin-top:8px">' + srcTag(a.source) + '<span class="small muted">' + esc(a.author) + ' · ' + ago(a.posted) + '</span>' +
        (!opts.noDots && a.unread ? '<button class="btn nav outline" data-act="read" data-id="' + a.id + '">Mark read</button>' : '') + '</div></div></div>';
    }).join('') + '</div>';
  }

  /* ---------- header ---------- */
  function renderHeader() {
    document.getElementById('brand').innerHTML = logoMark() + '<span>' + esc(shortName()) + '</span>';
    document.getElementById('hsearch').hidden = !state.signedIn;
    var r = document.getElementById('hdr-right');
    if (!state.signedIn) { r.innerHTML = ''; return; }
    var d = now(), sd = schoolDay(d);
    r.innerHTML = '<span class="hdr-date">' + esc(fmtDate(d)) + '</span><span class="pill day">' + (sd ? 'Day ' + sd : 'No school') + '</span>';
  }

  /* ---------- onboarding / login ---------- */
  function swatch(key, name) { var d = state.draft; return '<label class="swatch"><span class="nm">' + name + '</span><span class="sw" style="background:' + esc(d.colors[key]) + '"><b>' + esc(d.colors[key].toUpperCase()) + '</b></span><input type="color" name="' + key + '" value="' + esc(d.colors[key]) + '" aria-label="' + name + '"></label>'; }
  function onboardingView() {
    var d = state.draft, c = d.colors, short = (d.name || '').replace(/\s+(Middle|Elementary|High)?\s*School$/i, '') || d.name;
    var mark = d.logo ? '<img src="' + esc(d.logo) + '" alt="Logo preview">' : logoMark({ green: c.green, light: c.light });
    return '<main class="container enter"><div class="auth"><div class="split">' +
      '<div class="left"><div class="stack"><div class="eyebrow" style="color:rgba(255,255,255,.8)">Set up your school</div><h1>Make it yours in one minute.</h1><p>Pre-filled with Hungary Creek. Another school changes the name, colors and logo, and the whole app follows.</p></div>' +
      '<div class="preview" aria-label="Live preview"><div class="bar" style="background:' + esc(c.blue) + ';box-shadow:inset 0 -3px 0 ' + esc(c.green) + '">' + mark + '<span>' + esc(short) + '</span></div><div class="body"><div class="line" style="width:70%"></div><div class="line" style="width:45%"></div><div class="btnp" style="background:' + esc(c.blue) + '"></div></div></div></div>' +
      '<form class="right form" data-form="onboard" novalidate><div class="stack" style="gap:4px"><h2 class="h-card" style="font-size:24px">School details</h2><p class="small muted">You can change any of this later in Settings.</p></div>' +
      '<div class="field"><label for="o-name">School name</label><input class="input" id="o-name" name="name" value="' + esc(d.name) + '" placeholder="e.g. Hungary Creek Middle School" required></div>' +
      '<div class="field"><label for="o-mascot">Mascot</label><input class="input" id="o-mascot" name="mascot" value="' + esc(d.mascot) + '" placeholder="e.g. Cougars"></div><div class="field"><label for="o-motto">Motto</label><input class="input" id="o-motto" name="motto" value="' + esc(d.motto) + '" placeholder="Your school motto"></div>' +
      '<div class="field"><span class="lbl">School colors</span><div class="swatches">' + swatch('blue', 'Primary') + swatch('green', 'Secondary') + swatch('light', 'Accent') + '</div></div>' +
      '<div class="field"><span class="lbl">Logo</span><div class="logo-up"><div class="box">' + mark + '</div><div class="stack" style="gap:6px"><label class="btn nav outline" for="o-logo">' + ic('file') + 'Upload logo</label><input class="sr" type="file" id="o-logo" accept="image/*" data-logo><span class="small muted">PNG, JPG or SVG. Square works best.</span></div></div></div>' +
      '<button class="btn primary block" type="submit">Save and continue</button></form></div></div></main>';
  }
  function loginView() {
    var s = state.school;
    return '<main class="container enter"><div class="auth"><div class="auth-card"><div class="auth-top"><div class="mark">' + logoMark() + '</div><h1>' + esc(shortName()) + '<small>' + esc(s.name.replace(shortName(), '').trim() || s.location) + ' · ' + esc(s.location) + '</small></h1><p>' + esc(s.mascot) + ' — ' + esc(s.motto) + '</p></div>' +
      '<div class="auth-body"><div class="stack" style="gap:10px"><div class="eyebrow">I am a…</div><div class="roles" role="radiogroup" aria-label="Role">' +
      LOGIN_ROLES.map(function (r) { return '<button class="role" role="radio" aria-checked="' + (state.loginRole === r[0]) + '" data-act="login-role" data-v="' + esc(r[0]) + '">' + disc(r[1], BLUE) + esc(r[0]) + '</button>'; }).join('') + '</div></div>' +
      '<button class="btn ms block" data-act="signin">' + MS + 'Sign in with Microsoft</button><p class="small muted" style="text-align:center">Demo only — no real sign-in. This just continues into the app.</p></div></div></div></main>';
  }

  /* ---------- nav ---------- */
  function navStrips() {
    var roles = ROLES.map(function (r) { return '<button class="btn nav" data-act="role" data-v="' + r + '" aria-current="' + (state.role === r && state.tab !== 'settings') + '">' + r + '</button>'; }).join('');
    var tabs = '';
    if (state.role === 'Student') {
      var T = [['today', 'Today'], ['classes', 'Classes'], ['messages', 'Messages'], ['grades', 'Grades'], ['courses', 'Course sign-up'], ['calendar', 'Calendar']];
      var cur = state.tab === 'class' ? 'classes' : state.tab;
      tabs = '<nav class="strip" aria-label="Student sections">' + T.map(function (t) { return '<button class="btn nav" data-act="tab" data-v="' + t[0] + '" aria-current="' + (cur === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</nav>';
    } else if (state.role === 'Teacher') {
      tabs = '<nav class="strip" aria-label="Teacher sections">' + [['overview', 'Overview'], ['calendar', 'Calendar']].map(function (t) { return '<button class="btn nav" data-act="ttab" data-v="' + t[0] + '" aria-current="' + (state.teacherTab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</nav>';
    }
    return '<div class="nav-wrap"><div class="container"><nav class="strip" aria-label="Role">' + roles + '<span class="spacer"></span><button class="btn nav" data-act="settings" aria-current="' + (state.tab === 'settings') + '">Settings</button></nav>' + tabs + '</div></div>';
  }

  /* ---------- student: Today ---------- */
  function lblBlock(b, sd) {
    if (b.advisory) return { t: 'Advisory', s: D.advisory.teacher + ' · ' + D.advisory.room, icon: 'users', color: LIGHT, key: null };
    if (!b.slot) return { t: b.label, s: 'Doors open for students', icon: 'clock', color: LIGHT, key: null };
    var c = D.classes[sd][b.slot - 1];
    return { t: c.name, s: 'Period ' + (b.slot + (sd === 2 ? 4 : 0)) + ' · ' + c.teacher + ' · ' + c.room, icon: D.classMeta[c.key].icon, color: col(c.key), key: c.key };
  }
  function scheduleCard() {
    var d = now(), sd = schoolDay(d), m = minutes(d);
    if (!sd) return '<section class="card" aria-label="Today’s schedule">' + cardHead('clock', BLUE, 'Today’s schedule') + empty('No school today', 'Enjoy the day. The next school day’s schedule will show here.', 'sun') + '</section>';
    var cur = null, next = null;
    D.blocks.forEach(function (b) { if (m >= b.s && m < b.e) cur = b; });
    if (cur) next = D.blocks[D.blocks.indexOf(cur) + 1] || null; else next = D.blocks.filter(function (b) { return b.s > m; })[0] || null;
    var bar;
    if (cur) { var l = lblBlock(cur, sd); bar = '<div class="nowbar"><span class="nowdot"></span><span>Now · ' + esc(l.t) + '</span><span class="sub">' + (cur.e - m) + ' min left' + (next ? ' · Next: ' + esc(lblBlock(next, sd).t) + ' at ' + fmtTime(next.s) : '') + '</span></div>'; }
    else if (next && m < D.blocks[0].s) bar = '<div class="nowbar idle"><span class="nowdot" style="background:var(--accent);box-shadow:none"></span><span>Next · ' + esc(lblBlock(next, sd).t) + '</span><span class="sub muted">at ' + fmtTime(next.s) + '</span></div>';
    else if (next) bar = '<div class="nowbar idle"><span>Passing time</span><span class="sub muted">Next: ' + esc(lblBlock(next, sd).t) + ' at ' + fmtTime(next.s) + '</span></div>';
    else bar = '<div class="nowbar idle"><span>School’s out for today</span><span class="sub muted">See you tomorrow</span></div>';
    var rows = D.blocks.map(function (b) {
      var l = lblBlock(b, sd), isNow = b === cur, past = m >= b.e;
      return '<div class="blk' + (isNow ? ' now' : '') + (past ? ' past' : '') + '" style="--c:' + l.color + '"' + (isNow ? ' aria-current="true"' : '') + '>' + disc(l.icon, l.color) + '<div class="grow" style="flex:1;min-width:0"><div class="time">' + fmtRange(b) + '</div><div class="t" style="font-weight:700">' + esc(l.t) + '</div><div class="s small muted">' + esc(l.s) + '</div>' + (b.note ? '<div class="small muted" style="margin-top:2px">' + esc(b.note) + '</div>' : '') + '</div>' + (isNow ? '<span class="pill accent">Now</span>' : next === b ? '<span class="pill">Next</span>' : '') + '</div>';
    }).join('');
    return '<section class="card" aria-label="Today’s schedule">' + cardHead('clock', BLUE, 'Today’s schedule', '<span class="pill">Day ' + sd + '</span>') + bar + '<div class="sched">' + rows + '</div></section>';
  }
  function missingCard() {
    var open = openMissing(), rest = state.missing.filter(function (x) { return x.status !== 'missing'; });
    var body = '';
    if (!open.length) body += empty('All caught up', 'Nothing is missing. Everything is sent in.');
    body += '<div class="rows">' + open.concat(rest).map(function (x) {
      var c = clsByKey(x.cls), done = x.status !== 'missing', cc = col(x.cls);
      return '<div class="row' + (done ? ' past' : '') + '">' + disc(D.classMeta[x.cls].icon, cc) + '<div class="grow"><div class="small t" style="color:' + cc + '">' + esc(c.name) + '</div><div class="t">' + esc(x.title) + '</div><div class="s">' + (done ? (x.status === 'accepted' ? 'Accepted by ' : 'Sent to ') + esc(c.teacher) + (x.status === 'accepted' ? '' : ' for review') : dueLabel(x.due) + ' · ' + esc(fmtDate(addDays(x.due)))) + '</div></div>' +
        (done ? '<span class="tag" style="--c:#15803D">' + (x.status === 'accepted' ? 'Accepted' : 'Sent for review') + '</span>' : '<button class="btn nav primary" data-act="finish" data-id="' + x.id + '">I finished this</button>') + '</div>';
    }).join('') + '</div>';
    return '<section class="card" aria-label="Missing assignments">' + cardHead('alert', '#DC2626', 'Missing work', count(open.length)) + (state.notice.missing ? confirmBox(state.notice.missing) : '') + body + '</section>';
  }
  function dueSoonCard() {
    var list = D.dueSoon.filter(function (x) { return x.due >= 0 && x.due <= 7; }).sort(function (a, b) { return a.due - b.due; });
    return '<section class="card" aria-label="Due soon">' + cardHead('cal', '#D97706', 'Due in the next 7 days', count(list.length)) +
      (list.length ? '<div class="rows">' + list.map(function (x) { var c = clsByKey(x.cls), cc = col(x.cls); return '<div class="row">' + disc(D.classMeta[x.cls].icon, cc) + '<div class="grow"><div class="small t" style="color:' + cc + '">' + esc(c.name) + '</div><div class="t">' + esc(x.title) + '</div></div><div class="when"><div class="t small">' + esc(fmtDate(addDays(x.due))) + '</div><div class="s">' + dueLabel(x.due).replace('Due ', '') + '</div></div></div>'; }).join('') + '</div>' : empty('Nothing due this week', 'You have a clear week ahead.')) + '</section>';
  }
  function announcementsCard() {
    var list = sortedAnn(), unread = list.filter(function (a) { return a.unread; }).length;
    var half = Math.ceil(list.length / 2);
    return '<section class="card" aria-label="Announcements">' + cardHead('bell', BLUE, 'Announcements', (unread ? '<span class="pill accent">' + unread + ' new</span>' : count(list.length)) + ' ' + sampleNote()) +
      '<div class="cols" style="margin:0;gap:0 40px">' + '<div>' + annFeed(list.slice(0, half)) + '</div><div class="r2">' + annFeed(list.slice(half)) + '</div></div></section>';
  }
  function todayView() {
    var d = now(), sd = schoolDay(d), h = d.getHours(), m = minutes(d);
    var g = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    var cur = null; D.blocks.forEach(function (b) { if (sd && m >= b.s && m < b.e) cur = b; });
    var nowL = cur ? lblBlock(cur, sd) : null;
    var tiles = [
      ['clock', nowL ? nowL.color : BLUE, 'Right now', nowL ? nowL.t : (sd ? 'Not in class' : 'No school'), true],
      ['alert', '#DC2626', 'Missing work', String(openMissing().length)],
      ['cal', '#D97706', 'Due this week', String(D.dueSoon.length)],
      ['bell', GREEN, 'Unread announcements', String(state.announcements.filter(function (a) { return a.unread; }).length)]
    ];
    return '<main class="container enter"><p class="hello"><span>' + g + ', ' + esc(D.studentName) + '</span><span class="date">' + esc(fmtDate(d, { weekday: 'long', month: 'long', day: 'numeric' })) + ' · ' + (sd ? 'Day ' + sd : 'No school') + '</span></p>' +
      '<div class="tiles">' + tiles.map(function (t) { return '<div class="tile" style="--c:' + t[1] + '">' + disc(t[0], t[1], true) + '<div><div class="k">' + t[2] + '</div><div class="v' + (t[4] ? ' sm' : '') + '">' + esc(t[3]) + '</div></div></div>'; }).join('') + '</div>' +
      '<div class="cols">' + '<div class="col">' + scheduleCard() + '</div><div class="col">' + missingCard() + dueSoonCard() + '</div></div>' +
      '<div class="full">' + announcementsCard() + '</div></main>';
  }

  /* ---------- student: Classes ---------- */
  function nextDue(key) { var l = D.dueSoon.filter(function (x) { return x.cls === key; })[0]; return l; }
  function classesView() {
    function card(c) {
      var g = D.grades[c.key], b = band(g.pct), nd = nextDue(c.key), ms = openMissing().filter(function (x) { return x.cls === c.key; })[0];
      return '<button class="card click class-card" data-act="open-class" data-v="' + c.key + '" style="--c:' + col(c.key) + '" aria-label="Open ' + esc(c.name) + '"><div class="top">' + disc(D.classMeta[c.key].icon, col(c.key), true) + '<span class="pill" style="background:var(--card)">Day ' + c.day + ' · P' + period(c) + '</span></div>' +
        '<div class="body"><div><div class="name" title="' + esc(c.name) + '">' + esc(c.name) + '</div><div class="small muted" style="margin-top:2px">' + esc(c.teacher) + ' · ' + esc(c.room) + '</div></div>' +
        '<div style="display:flex;align-items:center;gap:12px"><span class="letter g-' + b + '">' + g.letter + '</span><div class="grow-bar"><div class="gbar g-' + b + '"><i style="width:' + g.pct + '%"></i></div></div><span class="small t">' + g.pct + '%</span></div>' +
        '<div class="due">' + ic(ms ? 'alert' : 'cal') + '<span class="clamp1">' + (ms ? '<b>Missing:</b> ' + esc(ms.title) : nd ? '<b>Next due:</b> ' + esc(nd.title) + ' · ' + esc(fmtDate(addDays(nd.due))) : 'Nothing due soon') + '</span></div></div></button>';
    }
    return '<main class="container enter">' + head('book', BLUE, 'Student', 'Your classes', 'All eight classes, plus advisory. Tap a class for grades and work.') +
      '<div class="grid g3">' + allClasses().map(card).join('') +
      '<div class="card class-card" style="--c:' + LIGHT + '"><div class="top">' + disc('users', '#0b5a8c', true) + '<span class="pill" style="background:var(--card)">Every day</span></div><div class="body"><div><div class="name">Advisory</div><div class="small muted" style="margin-top:2px">' + esc(D.advisory.teacher) + ' · ' + esc(D.advisory.room) + '</div></div><div class="due">' + ic('clock') + '<span><b>8:35–9:05 AM</b> · every school day</span></div></div></div></div></main>';
  }
  function sparkline(key, w, h) {
    var v = D.trends[key], lo = Math.min.apply(0, v) - 2, hi = Math.max.apply(0, v) + 2;
    var pts = v.map(function (x, i) { return (i * (w - 6) / (v.length - 1) + 3).toFixed(1) + ',' + (h - 3 - (x - lo) / (hi - lo) * (h - 6)).toFixed(1); }).join(' ');
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" style="--c:' + col(key) + '" aria-hidden="true"><polyline points="' + pts + '"/></svg>';
  }
  function classDetail() {
    var c = clsByKey(state.classKey), g = D.grades[c.key], b = band(g.pct), cc = col(c.key), v = D.trends[c.key];
    var delta = v[v.length - 1] - v[0];
    var work = state.missing.filter(function (x) { return x.cls === c.key; }).map(function (x) { return { t: x.title, s: x.status === 'missing' ? dueLabel(x.due) : 'Sent for review', tag: x.status === 'missing' ? '#DC2626' : '#15803D', tl: x.status === 'missing' ? 'Missing' : 'Sent' }; })
      .concat(D.dueSoon.filter(function (x) { return x.cls === c.key; }).map(function (x) { return { t: x.title, s: dueLabel(x.due) + ' · ' + fmtDate(addDays(x.due)), tag: '#D97706', tl: 'Upcoming' }; }));
    return '<main class="container enter"><div class="page-head" style="--c:' + cc + '">' + '<button class="btn nav outline" data-act="tab" data-v="classes">' + ic('chevL') + 'Classes</button></div>' +
      '<div class="cols wide-left" style="margin-top:8px"><div class="col"><section class="card">' + '<div class="card-head">' + disc(D.classMeta[c.key].icon, cc, true) + '<div class="grow" style="flex:1"><h1 class="h-card" style="font-size:26px">' + esc(c.name) + '</h1><div class="small muted">' + esc(c.teacher) + ' · ' + esc(c.room) + ' · Day ' + c.day + ' · Period ' + period(c) + '</div></div></div>' +
      '<div class="tiles" style="grid-template-columns:repeat(3,minmax(0,1fr));margin:0 0 20px"><div class="tile big" style="box-shadow:none;background:var(--surface);border:0"><div class="k">Grade</div><div class="v">' + g.letter + '</div></div><div class="tile big" style="box-shadow:none;background:var(--surface);border:0"><div class="k">Percent</div><div class="v">' + g.pct + '%</div></div><div class="tile big" style="box-shadow:none;background:var(--surface);border:0"><div class="k">Trend</div><div class="v">' + (delta >= 0 ? '+' : '') + delta + '</div></div></div>' +
      '<div class="eyebrow" style="margin-bottom:8px">Grade over the last 6 weeks</div><div class="gbar g-' + b + '" style="margin-bottom:16px"><i style="width:' + g.pct + '%"></i></div><div style="--c:' + cc + '">' + sparkline(c.key, 520, 120).replace('class="spark"', 'class="spark" style="width:100%;height:120px;--c:' + cc + '"') + '</div><p class="small muted" style="margin-top:8px">Sample grades — not real.</p></section></div>' +
      '<div class="col"><section class="card">' + cardHead('file', cc, 'Work in this class', count(work.length)) + (work.length ? '<div class="rows">' + work.map(function (w) { return '<div class="row"><div class="grow"><div class="t">' + esc(w.t) + '</div><div class="s">' + esc(w.s) + '</div></div><span class="tag" style="--c:' + w.tag + '">' + w.tl + '</span></div>'; }).join('') + '</div>' : empty('Nothing due', 'No open work in this class.')) + '</section></div></div></main>';
  }

  /* ---------- student: Messages ---------- */
  function teacherOptions() {
    var seen = {}, out = [];
    allClasses().forEach(function (c) { if (!seen[c.teacher]) { seen[c.teacher] = 1; out.push([c.teacher, c.teacher + ' — ' + c.name]); } });
    out.push([D.advisory.teacher, D.advisory.teacher + ' — Advisory']); return out;
  }
  function messagesView() {
    return '<main class="container enter">' + head('mail', BLUE, 'Student', 'Messages', 'Send a message to one of your teachers.') +
      '<div class="cols"><form class="card form" data-form="message" novalidate>' + cardHead('send', BLUE, 'New message') + (state.notice.message ? confirmBox(state.notice.message) : '') +
      '<div class="field"><label for="m-to">Teacher</label>' + sel('m-to', 'to', teacherOptions()) + '</div>' +
      '<div class="field"><label for="m-body">Message</label><textarea class="input" id="m-body" name="body" placeholder="Hi! I had a question about…"></textarea><div class="err" id="m-err" role="alert"></div></div>' +
      '<button class="btn primary" type="submit">' + ic('send') + 'Send message</button></form>' +
      '<section class="card">' + cardHead('mail', GREEN, 'Sent', count(state.sentMessages.length)) + '<div class="rows">' + state.sentMessages.map(function (m) { var c = allClasses().filter(function (x) { return x.teacher === m.to; })[0]; return '<div class="row wrap">' + (c ? disc(D.classMeta[c.key].icon, col(c.key)) : disc('users', LIGHT)) + '<div class="grow"><div class="t">To ' + esc(m.to) + '</div><div class="s">' + esc(m.body) + '</div></div><span class="small muted when">' + esc(m.when) + '</span></div>'; }).join('') + '</div></section></div></main>';
  }

  /* ---------- student: Grades ---------- */
  function gradeRows(opts) {
    opts = opts || {};
    return '<div class="rows">' + allClasses().map(function (c) {
      var g = D.grades[c.key], b = band(g.pct);
      return '<div class="row' + (opts.link ? ' link' : '') + '"' + (opts.link ? ' data-act="open-class" data-v="' + c.key + '" tabindex="0" role="button"' : '') + '>' + disc(D.classMeta[c.key].icon, col(c.key)) + '<div class="grow-bar"><div style="display:flex;justify-content:space-between;gap:8px"><span class="t clamp1">' + esc(c.name) + '</span><span class="small muted">' + g.pct + '%</span></div><div class="gbar g-' + b + '"><i style="width:' + g.pct + '%"></i></div></div>' + (opts.spark ? sparkline(c.key, 84, 28) : '') + '<span class="letter g-' + b + '">' + g.letter + '</span></div>';
    }).join('') + '</div>';
  }
  function gradesView() {
    var best = allClasses().slice().sort(function (a, b) { return D.grades[b.key].pct - D.grades[a.key].pct; })[0], low = allClasses().slice().sort(function (a, b) { return D.grades[a.key].pct - D.grades[b.key].pct; })[0];
    return '<main class="container enter">' + head('chart', GREEN, 'Student', 'Grades', 'Sample grades only — these are not real grades.') +
      '<div class="tiles"><div class="tile" style="--c:' + GREEN + '">' + disc('star', GREEN, true) + '<div><div class="k">GPA</div><div class="v">' + gpa() + '</div></div></div>' +
      '<div class="tile" style="--c:' + col(best.key) + '">' + disc(D.classMeta[best.key].icon, col(best.key), true) + '<div><div class="k">Highest</div><div class="v sm">' + esc(best.name) + '</div></div></div>' +
      '<div class="tile" style="--c:' + col(low.key) + '">' + disc(D.classMeta[low.key].icon, col(low.key), true) + '<div><div class="k">Room to grow</div><div class="v sm">' + esc(low.name) + '</div></div></div>' +
      '<div class="tile" style="--c:#D97706">' + disc('alert', '#D97706', true) + '<div><div class="k">Missing work</div><div class="v">' + openMissing().length + '</div></div></div></div>' +
      '<section class="card full">' + cardHead('chart', GREEN, 'Current grades', '<span class="pill ghost">Sample data</span>') + gradeRows({ link: true, spark: true }) +
      '<div class="legend"><span class="tag" style="--c:#15803D">A: 90 and up</span><span class="tag" style="--c:#D97706">B: 80–89</span><span class="tag" style="--c:#DC2626">C and below</span></div></section></main>';
  }

  /* ---------- student: Course sign-up ---------- */
  function coursesView() {
    var done = state.notice.courses;
    function optCard(c, type) {
      var used = c.cap - c.left, low = c.left <= 8, g = D.courseGroups.filter(function (x) { return x.id === c.group; })[0];
      return '<label class="opt"><input type="' + type + '" name="' + c.group + '" value="' + esc(c.name) + '"' + (c.group === 'english' || c.group === 'science' || c.group === 'social' ? ' checked' : '') + '><span class="box" style="--c:' + c.color + '"><span class="tick">' + ic('check') + '</span>' +
        '<span style="display:flex;gap:12px;align-items:center">' + disc(c.icon, c.color, true) + '<span><span class="t" style="display:block;font-weight:700;padding-right:28px">' + esc(c.name) + '</span><span class="small muted">' + (type === 'radio' ? g.label + ' \u00B7 ' : '') + c.credits + ' credit</span></span></span>' +
        '<span class="small muted">' + esc(c.desc) + '</span><span><span class="seats" style="display:block"><i style="display:block;width:' + Math.round(used / c.cap * 100) + '%"></i></span><span class="small" style="display:block;margin-top:6px;font-weight:600;color:' + (low ? 'var(--c)' : 'var(--muted)') + '">' + c.left + ' of ' + c.cap + ' seats left' + (low ? ' \u00B7 filling fast' : '') + '</span></span></span></label>';
    }
    var core = D.courses.filter(function (c) { return c.group !== 'electives'; }), el = D.courses.filter(function (c) { return c.group === 'electives'; });
    var groups = '<fieldset class="stack" style="border:0;padding:0;min-width:0"><legend class="h-card" style="font-size:18px;margin-bottom:12px">Core subjects \u2014 one per subject</legend><div class="optgrid">' + core.map(function (c) { return optCard(c, 'radio'); }).join('') +
      '<div class="card" style="display:grid;gap:10px;align-content:center;border-radius:24px;padding:18px">' + disc('cap', GREEN, true) + '<div class="t" style="font-weight:700">How sign-up works</div><div class="small muted">Pick one core course in each subject (math has two choices), then 1\u20133 electives. A counselor will confirm your schedule.</div></div></div></fieldset>' +
      '<fieldset class="stack" style="border:0;padding:0;min-width:0"><legend class="h-card" style="font-size:18px;margin-bottom:12px">Electives \u2014 choose 1 to 3</legend><div class="optgrid">' + el.map(function (c) { return optCard(c, 'checkbox'); }).join('') + '</div></fieldset>';
    return '<main class="container enter">' + head('cap', GREEN, 'Student', 'Course sign-up', 'Pick your courses for next year. Your choices go to the counselors.') +
      '<form class="form full" data-form="courses" novalidate style="gap:32px">' + (done ? confirmBox(done) : '') + '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + sampleNote() + '<span class="small muted">This course list, credits and seat counts are sample information.</span></div>' + groups +
      '<div class="card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:200px"><div class="t" style="font-weight:700">Ready to send?</div><div class="small muted">Counselors will review your picks.</div></div><div class="err" id="c-err" role="alert" style="flex:1 1 100%;order:3"></div><button class="btn primary" type="submit">' + ic('send') + 'Send to counselors</button></div></form></main>';
  }

  /* ---------- calendar (month grid) ---------- */
  var TYPES = ['Event', 'Half day', 'Testing'];
  function calendarBody(edit) {
    var base = new Date(); base.setHours(0, 0, 0, 0); base.setDate(1); base.setMonth(base.getMonth() + state.calOffset);
    var y = base.getFullYear(), mo = base.getMonth(), todayIso = iso(new Date());
    var startDow = base.getDay(), dim = new Date(y, mo + 1, 0).getDate();
    var byDate = {};
    function put(dt, item) { (byDate[dt] = byDate[dt] || []).push(item); }
    state.events.forEach(function (e) { put(e.date, { t: e.title, c: TYPE_COLOR[e.type] || BLUE, tt: e.type }); });
    if (!edit) { D.dueSoon.concat(state.missing.filter(function (x) { return x.status === 'missing'; })).forEach(function (x) { put(iso(addDays(x.due)), { t: 'Due: ' + x.title, c: col(x.cls), tt: clsByKey(x.cls).name }); }); }
    var cells = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(function (d) { return '<div class="dow">' + d + '</div>'; });
    var total = Math.ceil((startDow + dim) / 7) * 7;
    for (var i = 0; i < total; i++) {
      var dt = new Date(y, mo, 1 - startDow + i), out = dt.getMonth() !== mo, id = iso(dt), items = byDate[id] || [];
      cells.push('<div class="d' + (out ? ' out' : '') + (id === todayIso ? ' today' : '') + '"><span class="n">' + dt.getDate() + '</span>' + items.map(function (it) { return '<span class="ev" style="--c:' + it.c + '" title="' + esc(it.tt + ': ' + it.t) + '"><span>' + esc(it.t) + '</span></span>'; }).join('') + '</div>');
    }
    var monthName = base.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    var list = state.events.filter(function (e) { var d = parseISO(e.date); return d.getFullYear() === y && d.getMonth() === mo; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var legend = '<div class="legend">' + TYPES.map(function (t) { return '<span class="tag" style="--c:' + TYPE_COLOR[t] + '">' + t + '</span>'; }).join('') + (edit ? '' : allClasses().map(function (c) { return '<span class="tag" style="--c:' + col(c.key) + '">' + esc(c.name.length > 16 ? c.name.split(/[ /&]/)[0] : c.name) + ' due</span>'; }).join('')) + '</div>';
    var grid = '<section class="card">' + '<div class="cal-head"><h2 class="h-card">' + monthName + '</h2><button class="btn nav outline icon" data-act="cal-prev" aria-label="Previous month">' + ic('chevL') + '</button><button class="btn nav outline" data-act="cal-today">Today</button><button class="btn nav outline icon" data-act="cal-next" aria-label="Next month">' + ic('chevR') + '</button></div><div class="cal">' + cells.join('') + '</div>' + legend + '</section>';
    var agenda = '<section class="card">' + cardHead('cal', BLUE, 'This month', count(list.length) + ' ' + sampleNote()) + (list.length ? '<div class="rows agenda">' + list.map(function (e) {
      if (edit && state.editingEvent === e.id) return '<form class="row wrap" data-form="event-save" data-id="' + e.id + '" style="gap:8px"><input class="input" name="title" value="' + esc(e.title) + '" aria-label="Title" placeholder="Event name" style="flex:2;min-width:180px"><input class="input" type="date" name="date" value="' + esc(e.date) + '" aria-label="Date" style="flex:1;min-width:150px">' + '<div style="flex:1;min-width:140px">' + sel('', 'type', TYPES.map(function (t) { return [t, t]; }), e.type) + '</div><button class="btn nav primary" type="submit">Save</button><button class="btn nav outline" type="button" data-act="ev-cancel">Cancel</button></form>';
      return '<div class="row wrap">' + disc('cal', TYPE_COLOR[e.type]) + '<div class="grow"><div class="t">' + esc(e.title) + '</div><div class="s">' + esc(fmtDate(parseISO(e.date), { weekday: 'long', month: 'short', day: 'numeric' })) + '</div></div><span class="tag" style="--c:' + TYPE_COLOR[e.type] + '">' + esc(e.type) + '</span>' + (edit ? '<div class="actions"><button class="btn nav outline icon" data-act="ev-edit" data-id="' + e.id + '" aria-label="Edit ' + esc(e.title) + '">' + ic('pencil') + '</button><button class="btn nav outline icon" data-act="ev-del" data-id="' + e.id + '" aria-label="Delete ' + esc(e.title) + '">' + ic('trash') + '</button></div>' : '') + '</div>';
    }).join('') + '</div>' : empty('No events this month', edit ? 'Add one with the form.' : 'Events, half days and testing days will show up here.', 'cal')) + '</section>';
    var form = edit ? '<form class="card form addev" data-form="event-add" novalidate>' + cardHead('pencil', GREEN, 'Add an event') +
      '<div class="field"><label for="ev-title">Title</label><input class="input" id="ev-title" name="title" placeholder="e.g. Science fair"></div>' +
      '<div class="field"><label for="ev-date">Date</label><input class="input" type="date" id="ev-date" name="date" value="' + iso(base) + '"></div>' +
      '<div class="field"><label for="ev-type">Type</label>' + sel('ev-type', 'type', TYPES.map(function (t) { return [t, t]; })) + '</div><div class="err" id="ev-err" role="alert"></div><button class="btn primary" type="submit">Add event</button></form>' : '';
    if (edit) agenda = agenda.replace('rows agenda', 'rows');
    return (edit ? form : '') + grid + agenda;
  }
  function calendarView() { return '<main class="container enter">' + head('cal', '#7C3AED', 'Student', 'School calendar', 'Events, half days, testing days and your due dates.') + '<div class="full" style="display:grid;gap:24px">' + calendarBody(false) + '</div></main>'; }

  /* ---------- settings ---------- */
  function settingsView() {
    function seg(name, cur, opts) { return '<div class="seg">' + opts.map(function (o) { return '<button class="btn nav" data-act="' + name + '" data-v="' + o[0] + '" aria-current="' + (String(cur) === String(o[0])) + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
    var clockOpts = [['live', 'Live clock']].concat(D.blocks.map(function (b) { var v = b.s + 4; return [String(v), fmtTime(v) + ' — ' + (b.slot ? 'class block ' + b.slot : b.label)]; })).concat([['1000', '4:40 PM — after school']]);
    return '<main class="container enter">' + head('sun', BLUE, 'Settings', 'Settings') + '<div class="grid g2">' +
      '<section class="card stack">' + cardHead('sun', '#D97706', 'Appearance') + seg('theme', state.theme, [['system', 'Match device'], ['light', 'Light'], ['dark', 'Dark']]) + '<p class="small muted">Follows your device by default. Your choice here overrides it.</p></section>' +
      '<section class="card stack">' + cardHead('cal', '#7C3AED', 'Day schedule', sampleNote()) + seg('dayov', state.dayOverride, [['auto', 'Auto'], ['1', 'Day 1'], ['2', 'Day 2']]) + '<p class="small muted">Auto uses a sample rotation (the real rotation calendar isn’t loaded). Day 1 = periods 1–4, Day 2 = periods 5–8.</p></section>' +
      '<section class="card stack">' + cardHead('clock', GREEN, 'Demo clock', sampleNote()) + '<div class="field"><label for="clock">Pretend the time is</label><div class="selwrap"><select class="input" id="clock" data-clock>' + clockOpts.map(function (o) { return '<option value="' + o[0] + '"' + (String(state.clock) === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>' + ic('chevD') + '</div></div><p class="small muted">See the “Now” marker at any hour.</p></section>' +
      '<section class="card stack">' + cardHead('building', BLUE, 'School') + '<p class="muted">' + esc(state.school.name) + ' · ' + esc(state.school.location) + '</p><div class="seg"><button class="btn outline" data-act="reset">Run school setup again</button><button class="btn outline" data-act="signout">Sign out</button></div></section></div></main>';
  }

  /* ---------- teacher ---------- */
  function pendingSubs() { return state.submissions.filter(function (s) { return s.status === 'pending'; }); }
  function gradingQueue() {
    var pend = pendingSubs(), done = state.submissions.filter(function (s) { return s.status !== 'pending'; });
    return '<section class="card">' + cardHead('check', GREEN, 'Grading queue', count(pend.length)) + (state.notice.grading ? confirmBox(state.notice.grading) : '') +
      (state.submissions.length ? '<div class="rows">' + pend.concat(done).map(function (s) {
        var ok = s.status !== 'pending', c = clsByName(s.cls);
        return '<div class="row' + (ok ? ' past' : '') + '">' + disc(c ? D.classMeta[c.key].icon : 'file', c ? col(c.key) : BLUE) + '<div class="grow"><div class="t">' + esc(s.title) + '</div><div class="s">' + esc(s.student) + ' · ' + esc(s.cls) + ' · marked “I finished this”</div></div>' + (ok ? '<span class="tag" style="--c:#15803D">Accepted</span>' : '<button class="btn nav primary" data-act="accept" data-id="' + s.id + '">Accept</button>') + '</div>';
      }).join('') + '</div>' : empty('Queue is clear', 'Work students mark as finished will appear here.')) + '</section>';
  }
  function announceForm(src, who, label, note, tPh, bPh) {
    return '<form class="card form" data-form="announce" data-src="' + esc(src) + '" data-who="' + esc(who) + '" novalidate>' + cardHead('bell', SRC_COLOR[src] || BLUE, label) + (state.notice['ann-' + src] ? confirmBox(state.notice['ann-' + src]) : '') + '<p class="small muted">' + esc(note) + '</p>' +
      '<div class="field"><label for="an-t-' + src.length + '">Title</label><input class="input" id="an-t-' + src.length + '" name="title" placeholder="' + esc(tPh) + '"></div>' +
      '<div class="field"><label for="an-b-' + src.length + '">Message</label><textarea class="input" id="an-b-' + src.length + '" name="body" placeholder="' + esc(bPh) + '"></textarea><div class="err" role="alert"></div></div>' +
      '<button class="btn primary" type="submit">' + ic('send') + 'Post announcement</button></form>';
  }
  function teacherView() {
    if (state.teacherTab === 'calendar') return '<main class="container enter">' + head('cal', '#7C3AED', 'Teacher', 'School calendar', 'Add and edit events, half days and testing days.') + '<div class="full" style="display:grid;gap:24px">' + calendarBody(true) + '</div></main>';
    var secs = D.teacherSections.map(function (s) { var b = D.blocks.filter(function (x) { return x.slot === s.slot; })[0], c = D.classes[1][s.slot - 1]; return { c: D.classes[1][0], b: b, s: s }; });
    var alg = D.classes[1][0];
    return '<main class="container enter">' + head('pencil', GREEN, 'Teacher', 'Your classes', 'Your four Day 1 sections, announcements and finished work to review.') +
      '<div class="tiles"><div class="tile">' + disc('users', BLUE, true) + '<div><div class="k">Students</div><div class="v">' + D.teacherSections.reduce(function (a, s) { return a + s.students; }, 0) + '</div></div></div><div class="tile">' + disc('check', GREEN, true) + '<div><div class="k">To review</div><div class="v">' + pendingSubs().length + '</div></div></div><div class="tile">' + disc('book', '#D97706', true) + '<div><div class="k">Sections</div><div class="v">' + D.teacherSections.length + '</div></div></div><div class="tile">' + disc('clock', '#7C3AED', true) + '<div><div class="k">Room</div><div class="v">' + esc(alg.room) + '</div></div></div></div>' +
      '<div class="cols"><div class="col"><section class="card">' + cardHead('book', '#2563EB', 'Class list', sampleNote()) + '<div class="rows">' + secs.map(function (x) { return '<div class="row">' + disc('calc', col('alg')) + '<div class="grow"><div class="t">' + esc(alg.name) + ' · Period ' + x.s.slot + '</div><div class="s">' + fmtRange(x.b) + ' · ' + esc(alg.room) + '</div></div><span class="tag" style="--c:#2563EB">' + x.s.students + ' students</span></div>'; }).join('') + '</div></section>' + gradingQueue() + '</div>' +
      '<div class="col">' + announceForm('Teacher', 'Teacher (demo)', 'Send an announcement', 'Shows up in students’ announcements feed.', 'e.g. Quiz moved to Friday', 'What should students know?') + '</div></div></main>';
  }

  /* ---------- counselor ---------- */
  var STATUS = { 'new': ['New', '#00408F'], review: ['In review', '#D97706'], done: ['Reviewed', '#15803D'] };
  var AVC = ['#2563EB', '#059669', '#7C3AED', '#DB2777', '#0891B2', '#D97706'];
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join(''); }
  function counselorView() {
    var open = state.requests.filter(function (r) { return r.status !== 'done'; }).length;
    return '<main class="container enter">' + head('chat', '#0891B2', 'Counselor', 'Course requests', 'Review next-year course sign-ups sent by students.') +
      '<div class="tiles"><div class="tile">' + disc('mail', BLUE, true) + '<div><div class="k">New</div><div class="v">' + state.requests.filter(function (r) { return r.status === 'new'; }).length + '</div></div></div><div class="tile">' + disc('clock', '#D97706', true) + '<div><div class="k">In review</div><div class="v">' + state.requests.filter(function (r) { return r.status === 'review'; }).length + '</div></div></div><div class="tile">' + disc('check', '#15803D', true) + '<div><div class="k">Reviewed</div><div class="v">' + state.requests.filter(function (r) { return r.status === 'done'; }).length + '</div></div></div><div class="tile">' + disc('users', '#0891B2', true) + '<div><div class="k">Total</div><div class="v">' + state.requests.length + '</div></div></div></div>' +
      '<section class="card full">' + cardHead('file', BLUE, 'Sign-up queue', count(open) + ' ' + sampleNote()) + '<div class="rows">' + state.requests.map(function (r, i) {
        var st = STATUS[r.status], d = r.daysAgo === 0 ? 'Today' : r.daysAgo === 1 ? 'Yesterday' : r.daysAgo + ' days ago';
        return '<div class="row wrap"><span class="av" style="--c:' + AVC[i % AVC.length] + '">' + esc(initials(r.student)) + '</span><div class="grow"><div class="t">' + esc(r.student) + ' <span class="small muted" style="font-weight:500">· Grade ' + r.grade + '</span></div><div class="s">' + esc(r.reason) + ' · ' + d + '</div><div class="chips" style="margin-top:8px">' + r.courses.map(function (c) { return '<span class="pill">' + esc(c) + '</span>'; }).join('') + '</div></div>' +
          '<div class="actions"><span class="tag" style="--c:' + st[1] + '">' + st[0] + '</span>' + (r.status !== 'done' ? '<button class="btn nav primary" data-act="review" data-id="' + r.id + '">' + (r.status === 'new' ? 'Start review' : 'Mark reviewed') + '</button>' : '') + '</div></div>';
      }).join('') + '</div></section></main>';
  }

  /* ---------- admin ---------- */
  function adminView() {
    var att = [['Mon', 96.1], ['Tue', 95.4], ['Wed', 96.8], ['Thu', 94.9], ['Fri', 93.7]];
    var stats = [['users', BLUE, 'Students', '842'], ['pencil', GREEN, 'Teachers', '58'], ['check', '#15803D', 'Attendance today', '95.8%'], ['file', '#D97706', 'Open course requests', String(state.requests.filter(function (r) { return r.status !== 'done'; }).length)]];
    var missByClass = allClasses().map(function (c, i) { return [c, [14, 22, 9, 17, 12, 6, 11, 4][i]]; });
    var school = sortedAnn(function (a) { return a.source === 'School'; });
    return '<main class="container enter">' + head('building', BLUE, 'Admin / Principal', 'School overview', 'School-wide announcements and a quick look at the numbers.') +
      '<div class="tiles">' + stats.map(function (s) { return '<div class="tile big" style="--c:' + s[1] + '"><div style="display:flex;align-items:center;gap:12px">' + disc(s[0], s[1], true) + '<div class="k">' + s[2] + '</div></div><div class="v">' + s[3] + '</div></div>'; }).join('') + '</div>' +
      '<div class="cols"><section class="card">' + cardHead('chart', GREEN, 'Attendance this week', sampleNote()) + '<div class="chart">' + att.map(function (a) { return '<div class="colm"><b>' + a[1] + '%</b><i style="height:' + Math.round((a[1] - 90) / 8 * 100) + '%;background:' + (a[1] >= 95 ? GREEN : '#D97706') + '"></i><span>' + a[0] + '</span></div>'; }).join('') + '</div></section>' +
      '<section class="card">' + cardHead('alert', '#DC2626', 'Missing work by class', sampleNote()) + missByClass.map(function (x) { return '<div class="hbar" style="--c:' + col(x[0].key) + '"><span class="clamp1">' + esc(x[0].name) + '</span><div class="gbar"><i style="width:' + Math.round(x[1] / 22 * 100) + '%"></i></div><span>' + x[1] + '</span></div>'; }).join('') + '</section></div>' +
      '<div class="cols">' + announceForm('School', 'Front office', 'School-wide announcement', 'Posts to every student’s feed.', 'e.g. Picture day is Thursday', 'Write the announcement for families and students') +
      '<section class="card">' + cardHead('bell', '#0E7490', 'School announcements', count(school.length)) + annFeed(school, { noDots: true }) + '</section></div></main>';
  }

  /* ---------- central office ---------- */
  function centralView() {
    var list = sortedAnn(function (a) { return a.source === 'Henrico district'; });
    return '<main class="container enter">' + head('globe', GREEN, 'Central Office', 'District announcements', 'Send an announcement to every school in the district.') +
      '<div class="tiles">' + [['building', GREEN, 'Schools', String(D.schools.length)], ['users', BLUE, 'Students', '5,210'], ['check', '#15803D', 'Avg attendance', '95.0%'], ['bell', '#D97706', 'Announcements', String(list.length)]].map(function (s) { return '<div class="tile big" style="--c:' + s[1] + '"><div style="display:flex;align-items:center;gap:12px">' + disc(s[0], s[1], true) + '<div class="k">' + s[2] + '</div></div><div class="v">' + s[3] + '</div></div>'; }).join('') + '</div>' +
      '<div class="cols"><div class="col">' + announceForm('Henrico district', 'Henrico County Public Schools', 'New district announcement', 'Goes to every school.', 'e.g. Snow day plan', 'Write the announcement for all schools') +
      '<section class="card">' + cardHead('bell', GREEN, 'Sent to all schools', count(list.length)) + annFeed(list, { noDots: true }) + '</section></div>' +
      '<section class="card">' + cardHead('building', BLUE, 'Schools', sampleNote()) + '<div class="rows">' + D.schools.map(function (s, i) { return '<div class="row">' + '<span class="av" style="--c:' + AVC[i % AVC.length] + '">' + esc(initials(s.name)) + '</span><div class="grow"><div class="t clamp1">' + esc(s.name) + '</div><div class="s">' + s.type + ' school' + (s.you ? ' · this school' : '') + '</div></div><div class="when"><div class="t small">' + s.att + '%</div><div class="s">attendance</div></div></div>'; }).join('') + '</div><p class="small muted" style="margin-top:16px">School names other than Hungary Creek are fictional.</p></section></div></main>';
  }

  /* ---------- parent ---------- */
  function parentView() {
    var open = openMissing(), forms = state.missing, unsigned = forms.filter(function (f) { return !state.signed[f.id]; }).length;
    return '<main class="container enter">' + head('users', '#DB2777', 'Parent', 'Joey’s school life', 'Missing work, grades, announcements and forms to sign.') +
      '<div class="cols"><div class="col"><section class="card">' + cardHead('alert', '#DC2626', 'Missing work', count(open.length)) + (open.length ? '<div class="rows">' + open.map(function (x) { var c = clsByKey(x.cls), cc = col(x.cls); return '<div class="row">' + disc(D.classMeta[x.cls].icon, cc) + '<div class="grow"><div class="small t" style="color:' + cc + '">' + esc(c.name) + '</div><div class="t">' + esc(x.title) + '</div><div class="s">' + dueLabel(x.due) + '</div></div></div>'; }).join('') + '</div>' : empty('Nothing missing', 'Joey is all caught up.')) + '</section>' +
      '<section class="card">' + cardHead('file', '#D97706', 'Makeup forms to sign', count(unsigned)) + (forms.length ? '<div class="rows">' + forms.map(function (f) { var c = clsByKey(f.cls); return '<div class="row">' + disc('file', col(f.cls)) + '<div class="grow"><div class="t">Makeup plan — ' + esc(c.name) + '</div><div class="s">' + esc(f.title) + '</div></div>' + (state.signed[f.id] ? '<span class="tag" style="--c:#15803D">Signed</span>' : '<button class="btn nav primary" data-act="sign" data-id="' + f.id + '">Sign form</button>') + '</div>'; }).join('') + '</div>' : empty('No forms', 'Nothing to sign right now.')) + '</section></div>' +
      '<div class="col"><section class="card">' + cardHead('chart', GREEN, 'Grades', '<span class="tag nodot" style="--c:#15803D">GPA ' + gpa() + '</span> ' + sampleNote()) + gradeRows({}) + '</section></div></div>' +
      '<section class="card full">' + cardHead('bell', BLUE, 'Announcements') + '<div class="rows agenda">' + sortedAnn().slice(0, 4).map(function (a) { return annFeed([a], { noDots: true }).replace('<div class="rows">', '').replace(/<\/div>$/, ''); }).join('') + '</div></section></main>';
  }

  /* ---------- search ---------- */
  function searchView() {
    var q = state.query.toLowerCase().trim();
    function m(s) { return String(s).toLowerCase().indexOf(q) > -1; }
    var cls = allClasses().filter(function (c) { return m(c.name) || m(c.teacher) || m(c.room); });
    var work = state.missing.concat(D.dueSoon).filter(function (x) { return m(x.title) || m(clsByKey(x.cls).name); });
    var ann = state.announcements.filter(function (a) { return m(a.title) || m(a.body) || m(a.author); });
    var ev = state.events.filter(function (e) { return m(e.title) || m(e.type); });
    function sec(t, icon, color, n, body) { return n ? '<section class="card">' + cardHead(icon, color, t, count(n)) + body + '</section>' : ''; }
    var html = sec('Classes', 'book', BLUE, cls.length, '<div class="rows">' + cls.map(function (c) { return '<div class="row link" data-act="open-class" data-v="' + c.key + '" tabindex="0" role="button">' + disc(D.classMeta[c.key].icon, col(c.key)) + '<div class="grow"><div class="t">' + esc(c.name) + '</div><div class="s">' + esc(c.teacher) + ' · ' + esc(c.room) + '</div></div>' + ic('chevR') + '</div>'; }).join('') + '</div>') +
      sec('Assignments', 'file', '#D97706', work.length, '<div class="rows">' + work.map(function (x) { return '<div class="row">' + disc(D.classMeta[x.cls].icon, col(x.cls)) + '<div class="grow"><div class="t">' + esc(x.title) + '</div><div class="s">' + esc(clsByKey(x.cls).name) + ' · ' + dueLabel(x.due) + '</div></div></div>'; }).join('') + '</div>') +
      sec('Announcements', 'bell', GREEN, ann.length, annFeed(ann, { noDots: true })) +
      sec('Calendar', 'cal', '#7C3AED', ev.length, '<div class="rows">' + ev.map(function (e) { return '<div class="row">' + disc('cal', TYPE_COLOR[e.type]) + '<div class="grow"><div class="t">' + esc(e.title) + '</div><div class="s">' + esc(fmtDate(parseISO(e.date))) + '</div></div><span class="tag" style="--c:' + TYPE_COLOR[e.type] + '">' + e.type + '</span></div>'; }).join('') + '</div>');
    return '<main class="container enter">' + head('search', BLUE, 'Search', 'Results for “' + state.query.trim() + '”') + '<div class="col full">' + (html || '<section class="card">' + empty('No matches', 'Try a class name, a teacher or an assignment title.', 'search') + '</section>') + '</div></main>';
  }

  /* ---------- render ---------- */
  function currentView() {
    if (!state.onboarded) return onboardingView();
    if (!state.signedIn) return loginView();
    var strips = navStrips(), v;
    if (state.tab === 'search') v = searchView();
    else if (state.tab === 'settings') v = settingsView();
    else if (state.role === 'Student') v = state.tab === 'class' ? classDetail() : { today: todayView, classes: classesView, messages: messagesView, grades: gradesView, courses: coursesView, calendar: calendarView }[state.tab]();
    else v = { Teacher: teacherView, Counselor: counselorView, Admin: adminView, 'Central Office': centralView, Parent: parentView }[state.role]();
    return strips + v;
  }
  function footer() { return '<footer class="foot"><div class="container"><b>' + esc(state.school.name) + '</b>' + esc(state.school.location) + ' · ' + esc(state.school.mascot) + '<br>' + esc(state.school.motto) + '</div></footer>'; }
  function render(animate) {
    var y = window.scrollY;
    applyBrand(state.school.colors); applyTheme();
    app.innerHTML = currentView() + footer();
    if (!animate) { var m = app.querySelector('.enter'); if (m) m.classList.remove('enter'); }
    renderHeader(); window.scrollTo(0, animate ? 0 : y);
  }

  /* ---------- actions ---------- */
  function go(role, tab) { state.role = role; state.tab = tab || 'today'; state.notice = {}; state.editingEvent = null; render(true); }
  function readForm(f) { var o = {}; new FormData(f).forEach(function (v, k) { if (o[k] === undefined) o[k] = v; else o[k] = [].concat(o[k], v); }); return o; }
  function clearSearch() { state.query = ''; document.getElementById('q').value = ''; }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    var a = el.dataset.act, v = el.dataset.v, id = el.dataset.id;
    if (a === 'login-role') { state.loginRole = v; render(false); }
    else if (a === 'signin') { state.signedIn = true; state.role = ROLE_FROM_LOGIN[state.loginRole] || state.loginRole; state.tab = 'today'; state.teacherTab = 'overview'; render(true); }
    else if (a === 'role') { clearSearch(); go(v); }
    else if (a === 'tab') { clearSearch(); state.tab = v; state.notice = {}; render(true); }
    else if (a === 'ttab') { clearSearch(); state.tab = 'today'; state.teacherTab = v; state.notice = {}; state.editingEvent = null; render(true); }
    else if (a === 'settings') { clearSearch(); state.tab = 'settings'; render(true); }
    else if (a === 'open-class') { clearSearch(); state.role = 'Student'; state.classKey = v; state.tab = 'class'; render(true); }
    else if (a === 'theme') { state.theme = v; store('hc_theme', v); render(false); }
    else if (a === 'dayov') { state.dayOverride = v; render(false); }
    else if (a === 'reset') { store('hc_onboarded', null); state.onboarded = false; state.signedIn = false; state.draft = clone({ name: state.school.name, mascot: state.school.mascot, motto: state.school.motto, colors: state.school.colors, logo: state.school.logo }); render(true); }
    else if (a === 'signout') { state.signedIn = false; render(true); }
    else if (a === 'read') { state.announcements.forEach(function (x) { if (x.id === id) x.unread = false; }); render(false); }
    else if (a === 'finish') {
      var m = state.missing.filter(function (x) { return x.id === id; })[0], c = clsByKey(m.cls);
      m.status = 'sent'; state.submissions.unshift({ id: uid('s'), mid: m.id, student: D.studentName, cls: c.name, title: m.title, status: 'pending' });
      state.notice.missing = 'Sent to ' + c.teacher + ' for review: “' + m.title + '”.'; render(false);
    }
    else if (a === 'accept') { var s = state.submissions.filter(function (x) { return x.id === id; })[0]; s.status = 'accepted'; if (s.mid) state.missing.forEach(function (x) { if (x.id === s.mid) x.status = 'accepted'; }); state.notice.grading = 'Accepted — ' + s.student + '’s work is marked complete.'; render(false); }
    else if (a === 'review') { state.requests.forEach(function (r) { if (r.id === id) r.status = r.status === 'new' ? 'review' : 'done'; }); render(false); }
    else if (a === 'sign') { state.signed[id] = true; render(false); }
    else if (a === 'cal-prev') { state.calOffset--; render(false); }
    else if (a === 'cal-next') { state.calOffset++; render(false); }
    else if (a === 'cal-today') { state.calOffset = 0; render(false); }
    else if (a === 'ev-edit') { state.editingEvent = id; render(false); }
    else if (a === 'ev-cancel') { state.editingEvent = null; render(false); }
    else if (a === 'ev-del') { state.events = state.events.filter(function (x) { return x.id !== id; }); render(false); }
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button][data-act]')) { e.preventDefault(); e.target.click(); } });

  document.getElementById('q').addEventListener('input', function (e) {
    state.query = e.target.value;
    if (state.query.trim()) { if (state.tab !== 'search') state.prevTab = state.tab; state.role = 'Student'; state.tab = 'search'; render(false); }
    else if (state.tab === 'search') { state.tab = state.prevTab || 'today'; render(true); }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('[data-clock]')) { state.clock = t.value; render(false); }
    else if (t.matches('[data-logo]')) { var f = t.files && t.files[0]; if (!f) return; syncDraft(); var rd = new FileReader(); rd.onload = function () { state.draft.logo = rd.result; render(false); }; rd.readAsDataURL(f); }
    else if (t.closest('[data-form="onboard"]') && t.type === 'color') { syncDraft(); render(false); }
  });
  function syncDraft() {
    var f = document.querySelector('[data-form="onboard"]'); if (!f) return;
    var o = readForm(f); state.draft.name = o.name; state.draft.mascot = o.mascot; state.draft.motto = o.motto; state.draft.colors = { blue: o.blue, green: o.green, light: o.light };
  }

  document.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
    var kind = f.dataset.form, o = readForm(f), err = f.querySelector('.err');
    if (kind === 'onboard') {
      syncDraft(); if (!state.draft.name.trim()) state.draft.name = D.school.name;
      state.school = Object.assign({}, state.school, { name: state.draft.name.trim(), mascot: state.draft.mascot.trim(), motto: state.draft.motto.trim(), colors: state.draft.colors, logo: state.draft.logo });
      store('hc_onboarded', '1'); store('hc_school', JSON.stringify({ name: state.school.name, mascot: state.school.mascot, motto: state.school.motto, colors: state.school.colors, logo: state.school.logo }));
      state.onboarded = true; render(true);
    }
    else if (kind === 'message') {
      if (!String(o.body || '').trim()) { err.textContent = 'Type a message first.'; f.querySelector('textarea').focus(); return; }
      state.sentMessages.unshift({ to: o.to, body: o.body.trim(), when: 'Just now' }); state.notice.message = 'Message sent to ' + o.to + '.'; render(false);
    }
    else if (kind === 'courses') {
      var miss = ['english', 'math', 'science', 'social'].filter(function (k) { return !o[k]; }), el = [].concat(o.electives || []);
      if (miss.length) { err.textContent = 'Pick one course in each core subject.'; return; }
      if (el.length < 1 || el.length > 3) { err.textContent = 'Pick between 1 and 3 electives.'; return; }
      state.requests.unshift({ id: uid('r'), student: D.studentName, grade: 7, reason: 'Course selection for next year', daysAgo: 0, courses: [o.english, o.math, o.science, o.social].concat(el), status: 'new' });
      state.notice.courses = 'Sent! Your course choices were sent to the counselors.'; render(true);
    }
    else if (kind === 'announce') {
      if (!String(o.title || '').trim() || !String(o.body || '').trim()) { err.textContent = 'Add a title and a message.'; return; }
      state.announcements.push({ id: uid('a'), source: f.dataset.src, author: f.dataset.who, title: o.title.trim(), body: o.body.trim(), posted: new Date().toISOString(), unread: true });
      state.notice['ann-' + f.dataset.src] = 'Posted. It now appears at the top of the announcements feed.'; render(false);
    }
    else if (kind === 'event-add') {
      if (!String(o.title || '').trim() || !o.date) { err.textContent = 'Add a title and a date.'; return; }
      state.events.push({ id: uid('e'), date: o.date, title: o.title.trim(), type: o.type }); render(false);
    }
    else if (kind === 'event-save') {
      if (!String(o.title || '').trim() || !o.date) return;
      state.events.forEach(function (x) { if (x.id === f.dataset.id) { x.title = o.title.trim(); x.date = o.date; x.type = o.type; } });
      state.editingEvent = null; render(false);
    }
  });

  setInterval(function () { if (state.signedIn && state.role === 'Student' && state.tab === 'today' && state.clock === 'live' && !document.hidden) render(false); }, 30000);
  render(true);
})();
