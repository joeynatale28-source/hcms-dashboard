/* Hungary Creek student dashboard — UI-only demo. No backend, no real login. */
(function () {
  var D = window.HC_DATA;
  var app = document.getElementById('app');
  var ROLES = ['Student', 'Teacher', 'Counselor', 'Admin', 'Central Office', 'Parent'];
  var LOGIN_ROLES = ['Student', 'Teacher', 'Counselor', 'Admin/Principal', 'Central Office', 'Parent'];
  var ROLE_FROM_LOGIN = { 'Admin/Principal': 'Admin' };

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  var ICON = {
    check: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    sun: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    book: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13"/></svg>',
    mail: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
    cal: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    ms: '<svg class="ic fill" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8.5" height="8.5"/><rect x="12.5" y="3" width="8.5" height="8.5"/><rect x="3" y="12.5" width="8.5" height="8.5"/><rect x="12.5" y="12.5" width="8.5" height="8.5"/></svg>'
  };

  /* ---------- state ---------- */
  var saved = {};
  try { saved = JSON.parse(store('hc_school') || '{}'); } catch (e) {}
  var state = {
    onboarded: store('hc_onboarded') === '1',
    signedIn: false,
    role: 'Student', tab: 'today', teacherTab: 'overview',
    loginRole: 'Student',
    school: Object.assign(clone(D.school), saved),
    theme: store('hc_theme') || 'system',
    dayOverride: 'auto',   // auto | 1 | 2
    clock: 'live',         // live | minutes-after-midnight (demo)
    missing: clone(D.missing),
    announcements: clone(D.announcements),
    events: clone(D.events),
    submissions: clone(D.sampleSubmissions),
    requests: clone(D.sampleRequests),
    sentMessages: [],
    signed: {},            // parent makeup forms
    notice: {},            // per-view confirmation messages
    editingEvent: null
  };
  state.school.colors = Object.assign({}, D.school.colors, state.school.colors);
  state.draft = clone({ name: state.school.name, mascot: state.school.mascot, motto: state.school.motto, colors: state.school.colors, logo: state.school.logo });

  /* ---------- theme / accent ---------- */
  function applyTheme() {
    var r = document.documentElement;
    if (state.theme === 'system') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', state.theme);
  }
  function applyBrand(c) {
    var r = document.documentElement.style;
    r.setProperty('--accent', c.blue); r.setProperty('--logo-green', c.green); r.setProperty('--logo-light', c.light);
  }

  /* ---------- time ---------- */
  function now() {
    var d = new Date();
    if (state.clock !== 'live') { d.setHours(0, 0, 0, 0); d.setMinutes(Number(state.clock)); }
    return d;
  }
  function minutes(d) { return d.getHours() * 60 + d.getMinutes(); }
  function fmtTime(m) { var h = Math.floor(m / 60), mm = m % 60; return ((h + 11) % 12 + 1) + ':' + String(mm).padStart(2, '0') + ' ' + (h < 12 ? 'AM' : 'PM'); }
  function fmtRange(b) { return fmtTime(b.s) + '–' + fmtTime(b.e); }
  function addDays(n) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; }
  function fmtDate(d, o) { return d.toLocaleDateString('en-US', o || { weekday: 'short', month: 'short', day: 'numeric' }); }
  function parseISO(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  /* Sample Day 1/Day 2 rotation: alternates each school day (weekdays), anchored to Mon Dec 7 2026 = Day 1.
     The real rotation calendar was not provided, so this is a stand-in; Settings can override. */
  function schoolDay(d) {
    if (state.dayOverride !== 'auto') return Number(state.dayOverride);
    var a = new Date(2026, 11, 7), x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var days = Math.round((x - a) / D.DAY), dow = ((days % 7) + 7) % 7;
    if (dow > 4) return null;
    return ((Math.floor(days / 7) * 5 + dow) % 2 + 2) % 2 === 0 ? 1 : 2;
  }
  function allClasses() { return D.classes[1].map(function (c) { return Object.assign({ day: 1 }, c); }).concat(D.classes[2].map(function (c) { return Object.assign({ day: 2 }, c); })); }
  function clsByKey(k) { return allClasses().filter(function (c) { return c.key === k; })[0]; }
  function period(c) { return c.slot + (c.day === 2 ? 4 : 0); }
  function dueLabel(n) {
    if (n < -1) return Math.abs(n) + ' days overdue'; if (n === -1) return '1 day overdue';
    if (n === 0) return 'Due today'; if (n === 1) return 'Due tomorrow'; return 'Due in ' + n + ' days';
  }
  function ago(iso) {
    var h = (Date.now() - new Date(iso).getTime()) / 36e5;
    if (h < 1) return 'Just now'; if (h < 24) return Math.floor(h) + 'h ago';
    var d = Math.floor(h / 24); return d + 'd ago';
  }
  function shortName() { return state.school.name.replace(/\s+(Middle|Elementary|High)?\s*School$/i, '') || state.school.name; }

  /* ---------- shared bits ---------- */
  function logoMark() {
    if (state.school.logo) return '<img src="' + esc(state.school.logo) + '" alt="">';
    // Placeholder lockup (not the official logo): school colors only appear here.
    return '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14" style="fill:var(--logo-green)"/><circle cx="14" cy="14" r="9.5" style="fill:var(--logo-light)"/><circle cx="14" cy="14" r="5" style="fill:var(--accent)"/></svg>';
  }
  function empty(title, text, icon) { return '<div class="empty"><div class="badge">' + (icon || ICON.check) + '</div><div class="t">' + esc(title) + '</div><div class="s">' + esc(text) + '</div></div>'; }
  function confirmBox(msg) { return '<div class="confirm" role="status">' + ICON.check + '<span>' + esc(msg) + '</span></div>'; }
  function noticeFor(k) { var n = state.notice[k]; return n ? confirmBox(n) : ''; }
  function sampleNote() { return '<span class="pill ghost">Sample data</span>'; }
  function head(eyebrow, title, lede) { return '<div class="page-head"><div class="eyebrow">' + esc(eyebrow) + '</div><h1 class="h-section">' + esc(title) + '</h1>' + (lede ? '<p class="lede">' + esc(lede) + '</p>' : '') + '</div>'; }
  function cardHead(title, right) { return '<div class="card-head"><h2 class="eyebrow">' + esc(title) + '</h2><div>' + (right || '') + '</div></div>'; }
  function countPill(n) { return '<span class="pill">' + n + '</span>'; }
  function sortedAnn(filter) { return state.announcements.filter(filter || function () { return true; }).sort(function (a, b) { return new Date(b.posted) - new Date(a.posted); }); }

  /* Announcements feed — renders purely from the data list. */
  function annFeed(list, opts) {
    opts = opts || {};
    if (!list.length) return empty('No announcements yet', 'New posts from teachers and the district will show up here.', ICON.mail);
    return '<div class="rows">' + list.map(function (a) {
      return '<div class="row wrap">' +
        (opts.noDots ? '' : '<span class="dot ' + (a.unread ? '' : 'off') + '" style="margin-top:9px" title="' + (a.unread ? 'Unread' : '') + '"></span>') +
        '<div class="grow"><div class="t">' + esc(a.title) + '</div><div class="s">' + esc(a.body) + '</div>' +
        '<div class="s faint">' + esc(a.author) + ' \u00B7 ' + ago(a.posted) + '</div>' +
        '<div class="actions" style="margin-top:10px;align-items:center"><span class="pill">' + esc(a.source) + '</span><span class="pill ghost">Sample</span>' +
        (!opts.noDots && a.unread ? '<button class="btn nav outline" data-act="read" data-id="' + a.id + '">Mark read</button>' : '') + '</div></div></div>';
    }).join('') + '</div>';
  }

  /* ---------- header ---------- */
  function renderHeader() {
    document.getElementById('brand').innerHTML = logoMark() + '<span>' + esc(shortName()) + '</span>';
    var r = document.getElementById('hdr-right');
    if (!state.signedIn) { r.innerHTML = ''; return; }
    var d = now(), sd = schoolDay(d);
    r.innerHTML = '<span class="hdr-date">' + esc(fmtDate(d, { weekday: 'short', month: 'short', day: 'numeric' })) + '</span><span class="pill">' + (sd ? 'Day ' + sd : 'No school') + '</span>';
  }

  /* ---------- screens ---------- */
  function onboardingView() {
    var d = state.draft;
    function colorField(key, label, hint) {
      return '<div class="field"><label for="c-' + key + '">' + label + '</label><div class="color-row"><input class="input" type="color" id="c-' + key + '" name="' + key + '" value="' + esc(d.colors[key]) + '"><span class="small muted">' + esc(d.colors[key].toUpperCase()) + ' · ' + hint + '</span></div></div>';
    }
    return '<main class="container enter"><div class="center">' +
      '<div class="stack"><div class="eyebrow">Set up your school</div><h1 class="headline">Welcome</h1><p class="lede">Pre-filled with Hungary Creek. Another school would change these three things. You can edit it later in Settings.</p></div>' +
      '<form class="card" data-form="onboard" novalidate>' +
        '<div class="field"><label for="o-name">School name</label><input class="input" id="o-name" name="name" value="' + esc(d.name) + '" required></div>' +
        '<div class="field"><label for="o-mascot">Mascot</label><input class="input" id="o-mascot" name="mascot" value="' + esc(d.mascot) + '"></div>' +
        '<div class="field"><label for="o-motto">Motto</label><input class="input" id="o-motto" name="motto" value="' + esc(d.motto) + '"></div>' +
        colorField('blue', 'Primary color', 'buttons, “now” marker, unread dots') +
        colorField('green', 'Secondary color', 'logo only') +
        colorField('light', 'Accent color', 'logo only') +
        '<div class="field"><span class="lbl">Logo</span><div class="logo-prev"><div class="box">' + (d.logo ? '<img src="' + esc(d.logo) + '" alt="Logo preview">' : '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14" fill="' + esc(d.colors.green) + '"/><circle cx="14" cy="14" r="9.5" fill="' + esc(d.colors.light) + '"/><circle cx="14" cy="14" r="5" fill="' + esc(d.colors.blue) + '"/></svg>') + '</div>' +
          '<div class="stack" style="gap:8px"><label class="btn nav outline" for="o-logo">Upload logo</label><input class="sr" type="file" id="o-logo" accept="image/*" data-logo><span class="small muted">' + (d.logo ? 'Custom logo' : 'Placeholder mark until you upload one') + '</span></div></div></div>' +
        '<button class="btn primary block" type="submit">Save and continue</button>' +
      '</form></div></main>';
  }

  function loginView() {
    return '<main class="container enter"><div class="center">' +
      '<div class="stack"><div class="eyebrow">' + esc(state.school.location) + '</div><h1 class="headline">' + esc(state.school.name) + '</h1><p class="lede">' + esc(state.school.mascot) + ' — ' + esc(state.school.motto) + '</p></div>' +
      '<div class="card"><div class="stack"><div class="eyebrow">Choose a role (demo)</div><div class="seg" role="radiogroup" aria-label="Role">' +
        LOGIN_ROLES.map(function (r) { return '<button class="btn nav" role="radio" aria-checked="' + (state.loginRole === r) + '" aria-current="' + (state.loginRole === r) + '" data-act="login-role" data-v="' + esc(r) + '">' + esc(r) + '</button>'; }).join('') + '</div></div>' +
        '<button class="btn primary block" data-act="signin">' + ICON.ms + 'Sign in with Microsoft</button>' +
        '<p class="small muted" style="text-align:center">Demo only — no real sign-in. This just continues into the app.</p></div>' +
      '</div></main>';
  }

  function navStrips() {
    var roles = ROLES.map(function (r) { return '<button class="btn nav" data-act="role" data-v="' + r + '" aria-current="' + (state.role === r && state.tab !== 'settings') + '">' + r + '</button>'; }).join('');
    var tabs = '';
    if (state.role === 'Student') {
      var T = [['today', 'Today'], ['classes', 'Classes'], ['messages', 'Messages'], ['grades', 'Grades'], ['courses', 'Course sign-up'], ['calendar', 'Calendar']];
      tabs = '<nav class="strip tabs" aria-label="Student sections">' + T.map(function (t) { return '<button class="btn nav" data-act="tab" data-v="' + t[0] + '" aria-current="' + (state.tab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</nav>';
    } else if (state.role === 'Teacher') {
      tabs = '<nav class="strip tabs" aria-label="Teacher sections">' + [['overview', 'Overview'], ['calendar', 'Calendar']].map(function (t) { return '<button class="btn nav" data-act="ttab" data-v="' + t[0] + '" aria-current="' + (state.teacherTab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</nav>';
    }
    return '<div class="container"><nav class="strip" aria-label="Role">' + roles + '<span class="spacer"></span><button class="btn nav" data-act="settings" aria-current="' + (state.tab === 'settings') + '">Settings</button></nav>' + tabs + '</div>';
  }

  /* ----- Student: Today ----- */
  function scheduleCard() {
    var d = now(), sd = schoolDay(d), m = minutes(d);
    if (!sd) return '<section class="card" aria-label="Today’s schedule">' + cardHead('Today’s schedule') + empty('No school today', 'Enjoy the day. Your next school day’s schedule will show here.', ICON.sun) + '</section>';
    var cls = D.classes[sd];
    var cur = null, next = null;
    D.blocks.forEach(function (b) { if (m >= b.s && m < b.e) cur = b; });
    if (!cur) next = D.blocks.filter(function (b) { return b.s > m; })[0] || null; else { var i = D.blocks.indexOf(cur); next = D.blocks[i + 1] || null; }
    function lbl(b) {
      if (b.advisory) return { t: 'Advisory', s: D.advisory.teacher + ' · ' + D.advisory.room };
      if (!b.slot) return { t: b.label, s: '' };
      var c = cls[b.slot - 1];
      return { t: c.name, s: 'Period ' + (b.slot + (sd === 2 ? 4 : 0)) + ' · ' + c.teacher + ' · ' + c.room };
    }
    var status;
    if (cur) status = '<span class="dot"></span><span><b>Now</b> · ' + esc(lbl(cur).t) + ' <span class="muted">until ' + fmtTime(cur.e) + '</span></span>';
    else if (next && m < D.blocks[0].s) status = '<span class="dot mute"></span><span><b>Next</b> · ' + esc(lbl(next).t) + ' <span class="muted">at ' + fmtTime(next.s) + '</span></span>';
    else if (next) status = '<span class="dot mute"></span><span><b>Passing time</b> · <span class="muted">next is ' + esc(lbl(next).t) + ' at ' + fmtTime(next.s) + '</span></span>';
    else status = '<span class="dot mute"></span><span>School’s out for today</span>';
    var nextLine = cur && next ? '<div class="small muted" style="padding-left:20px">Next · ' + esc(lbl(next).t) + ' at ' + fmtTime(next.s) + '</div>' : '';
    var rows = D.blocks.map(function (b) {
      var l = lbl(b), isNow = b === cur, past = m >= b.e;
      return '<div class="row' + (isNow ? ' now' : '') + (past ? ' past' : '') + '"' + (isNow ? ' aria-current="true"' : '') + '><span class="dot' + (isNow ? '' : ' off') + '"></span><div class="grow"><div class="s" style="margin:0 0 2px;font-variant-numeric:tabular-nums">' + fmtRange(b) + '</div><div class="t">' + esc(l.t) + '</div>' + (l.s ? '<div class="s">' + esc(l.s) + '</div>' : '') + (b.note ? '<div class="s">' + esc(b.note) + '</div>' : '') + '</div>' + (isNow ? '<span class="pill accent">Now</span>' : (next === b ? '<span class="pill">Next</span>' : '')) + '</div>';
    }).join('');
    return '<section class="card" aria-label="Today’s schedule">' + cardHead('Today’s schedule', '<span class="pill">Day ' + sd + '</span>') +
      '<div class="stack" style="gap:4px;margin-bottom:8px"><div style="display:flex;gap:12px;align-items:center;font-size:17px">' + status + '</div>' + nextLine + '</div>' +
      '<div class="rows">' + rows + '</div></section>';
  }

  function missingCard() {
    var open = state.missing.filter(function (x) { return x.status === 'missing'; });
    var sent = state.missing.filter(function (x) { return x.status !== 'missing'; });
    var body;
    if (!state.missing.length || (!open.length && !sent.length)) body = empty('All caught up', 'Nothing is missing. Nice work.');
    else {
      body = '';
      if (!open.length) body += empty('All caught up', 'Everything is sent in. Teachers will review it soon.');
      var rows = open.concat(sent).map(function (x) {
        var c = clsByKey(x.cls), done = x.status !== 'missing';
        return '<div class="row wrap' + (done ? ' past' : '') + '"><div class="grow"><div class="s" style="margin:0 0 2px">' + esc(c.name) + '</div><div class="t">' + esc(x.title) + '</div><div class="s">' + (done ? (x.status === 'accepted' ? 'Accepted by ' : 'Sent to ') + esc(c.teacher) + (x.status === 'accepted' ? '' : ' for review') : 'Was due ' + esc(fmtDate(addDays(x.due))) + ' · ' + dueLabel(x.due)) + '</div></div>' +
          (done ? '<span class="pill">' + (x.status === 'accepted' ? 'Accepted' : 'Sent for review') + '</span>' : '<button class="btn nav primary" data-act="finish" data-id="' + x.id + '">I finished this</button>') + '</div>';
      }).join('');
      body += '<div class="rows">' + rows + '</div>';
    }
    return '<section class="card" aria-label="Missing assignments">' + cardHead('Missing work', countPill(open.length)) +
      (state.notice.missing ? '<div style="margin-bottom:8px">' + confirmBox(state.notice.missing) + '</div>' : '') + body + '</section>';
  }

  function dueSoonCard() {
    var list = D.dueSoon.filter(function (x) { return x.due >= 0 && x.due <= 7; }).sort(function (a, b) { return a.due - b.due; });
    return '<section class="card" aria-label="Due soon">' + cardHead('Due in the next 7 days', countPill(list.length)) +
      (list.length ? '<div class="rows">' + list.map(function (x) { var c = clsByKey(x.cls); return '<div class="row"><div class="grow"><div class="s" style="margin:0 0 2px">' + esc(c.name) + '</div><div class="t">' + esc(x.title) + '</div></div><div style="text-align:right"><div class="small t">' + esc(fmtDate(addDays(x.due))) + '</div><div class="s">' + dueLabel(x.due).replace('Due ', '') + '</div></div></div>'; }).join('') + '</div>' : empty('Nothing due this week', 'You have a clear week ahead.')) + '</section>';
  }

  function announcementsCard() {
    var list = sortedAnn(), unread = list.filter(function (a) { return a.unread; }).length;
    return '<section class="card" aria-label="Announcements">' + cardHead('Announcements', (unread ? '<span class="pill accent">' + unread + ' new</span>' : countPill(list.length))) +
      '<p class="small muted" style="margin-bottom:8px">Teachers, school and Henrico district — newest first. All sample content.</p>' + annFeed(list) + '</section>';
  }

  function todayView() {
    var d = now(), sd = schoolDay(d), h = d.getHours();
    var g = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    return '<main class="container enter"><p class="hello"><span>' + g + ', ' + esc(D.studentName) + '</span><span class="date">' + esc(fmtDate(d, { weekday: 'long', month: 'long', day: 'numeric' })) + ' · ' + (sd ? 'Day ' + sd : 'No school') + '</span></p>' +
      '<div class="grid two" style="margin-top:8px">' + scheduleCard() + missingCard() + '</div>' +
      '<div class="grid two">' + announcementsCard() + dueSoonCard() + '</div></main>';
  }

  /* ----- Student: Classes ----- */
  function classesView() {
    function card(c) {
      var ini = c.name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
      return '<article class="card class-card"><div style="display:flex;gap:12px;align-items:center"><div class="mono">' + ini + '</div><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="pill">Day ' + c.day + '</span><span class="pill">Period ' + period(c) + '</span></div></div><div><div class="name">' + esc(c.name) + '</div><div class="muted small" style="margin-top:4px">' + esc(c.teacher) + ' · ' + esc(c.room) + '</div></div></article>';
    }
    return '<main class="container enter">' + head('Student', 'Your classes', 'All eight classes, plus advisory.') +
      '<div class="grid three">' + allClasses().map(card).join('') + '<article class="card class-card"><div style="display:flex;gap:12px;align-items:center"><div class="mono">AD</div><span class="pill">Every day</span></div><div><div class="name">Advisory</div><div class="muted small" style="margin-top:4px">' + esc(D.advisory.teacher) + ' · ' + esc(D.advisory.room) + '</div></div></article></div></main>';
  }

  /* ----- Student: Messages ----- */
  function teacherOptions() {
    var seen = {}, out = [];
    allClasses().forEach(function (c) { if (!seen[c.teacher]) { seen[c.teacher] = 1; out.push({ v: c.teacher, l: c.teacher + ' — ' + c.name }); } });
    out.push({ v: D.advisory.teacher, l: D.advisory.teacher + ' — Advisory' });
    return out;
  }
  function messagesView() {
    return '<main class="container enter">' + head('Student', 'Messages', 'Send a message to one of your teachers.') +
      '<div class="grid two"><form class="card form" data-form="message" novalidate>' + cardHead('New message') +
      (state.notice.message ? confirmBox(state.notice.message) : '') +
      '<div class="field"><label for="m-to">Teacher</label><select class="input" id="m-to" name="to">' + teacherOptions().map(function (o) { return '<option value="' + esc(o.v) + '">' + esc(o.l) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="m-body">Message</label><textarea class="input" id="m-body" name="body" placeholder="Write your message…"></textarea><div class="err" id="m-err" role="alert"></div></div>' +
      '<button class="btn primary" type="submit">Send message</button></form>' +
      '<section class="card">' + cardHead('Sent', countPill(state.sentMessages.length)) +
      (state.sentMessages.length ? '<div class="rows">' + state.sentMessages.map(function (m) { return '<div class="row wrap"><div class="grow"><div class="t">To ' + esc(m.to) + '</div><div class="s">' + esc(m.body) + '</div></div><span class="pill">Sent · ' + esc(m.when) + '</span></div>'; }).join('') + '</div>' : empty('No messages yet', 'Messages you send to teachers will be listed here.', ICON.mail)) + '</section></div></main>';
  }

  /* ----- Student: Grades ----- */
  function gradesList(small) {
    return '<div class="rows">' + allClasses().map(function (c) {
      var g = D.grades[c.key];
      return '<div class="row"><div class="grow"><div class="t">' + esc(c.name) + '</div><div class="s">' + esc(c.teacher) + '</div>' + (small ? '' : '<div class="bar" style="margin-top:10px"><i style="width:' + g.pct + '%"></i></div>') + '</div><div class="grade">' + g.letter + '</div><div class="small muted" style="width:44px;text-align:right">' + g.pct + '%</div></div>';
    }).join('') + '</div>';
  }
  function gradesView() {
    return '<main class="container enter">' + head('Student', 'Grades', 'Sample grades only — these are not real grades.') +
      '<div class="grid" style="grid-template-columns:minmax(0,1fr)"><section class="card">' + cardHead('Current grades', sampleNote()) + gradesList() + '</section></div></main>';
  }

  /* ----- Student: Course sign-up ----- */
  function coursesView() {
    var done = state.notice.courses;
    var groups = D.courseGroups.map(function (g) {
      return '<fieldset class="field" style="border:0;padding:0;min-width:0"><legend class="lbl" style="font-size:10.5px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding:0 0 6px 20px">' + esc(g.label) + '</legend><div class="chips">' +
        g.options.map(function (o, i) { return '<label class="chip"><input type="' + (g.type === 'radio' ? 'radio' : 'checkbox') + '" name="' + g.id + '" value="' + esc(o) + '"' + (g.type === 'radio' && g.options.length === 1 && i === 0 ? ' checked' : '') + '><span>' + esc(o) + '</span></label>'; }).join('') + '</div></fieldset>';
    }).join('');
    return '<main class="container enter">' + head('Student', 'Course sign-up', 'Pick your courses for next year. Your choices go to the counselors.') +
      '<div class="grid" style="grid-template-columns:minmax(0,720px)"><form class="card form" data-form="courses" novalidate>' + cardHead('Next year', sampleNote()) +
      (done ? confirmBox(done) : '') + '<p class="small muted">This course list is a sample.</p>' + groups +
      '<div class="err" id="c-err" role="alert"></div><div><button class="btn primary" type="submit">Send to counselors</button></div></form></div></main>';
  }

  /* ----- Calendar (read-only for students, editable for teachers) ----- */
  var TYPES = ['Event', 'Half day', 'Testing'];
  function calendarBody(edit) {
    var list = state.events.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var form = edit ? '<form class="form" data-form="event-add" style="margin-bottom:16px;padding-bottom:24px;border-bottom:1px solid var(--hair)" novalidate><div class="eyebrow">Add an event</div>' +
      '<div class="field"><label for="ev-title">Title</label><input class="input" id="ev-title" name="title" placeholder="Event name"></div>' +
      '<div class="grid" style="margin:0;grid-template-columns:repeat(auto-fit,minmax(160px,1fr))"><div class="field"><label for="ev-date">Date</label><input class="input" type="date" id="ev-date" name="date"></div>' +
      '<div class="field"><label for="ev-type">Type</label><select class="input" id="ev-type" name="type">' + TYPES.map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="err" id="ev-err" role="alert"></div><div><button class="btn primary" type="submit">Add event</button></div></form>' : '';
    var rows = list.length ? '<div class="rows">' + list.map(function (e) {
      if (edit && state.editingEvent === e.id) {
        return '<form class="row wrap" data-form="event-save" data-id="' + e.id + '" style="gap:8px"><input class="input" name="title" value="' + esc(e.title) + '" aria-label="Title" style="flex:2;min-width:180px"><input class="input" type="date" name="date" value="' + esc(e.date) + '" aria-label="Date" style="flex:1;min-width:150px"><select class="input" name="type" aria-label="Type" style="flex:1;min-width:130px">' + TYPES.map(function (t) { return '<option' + (t === e.type ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select><button class="btn nav primary" type="submit">Save</button><button class="btn nav outline" type="button" data-act="ev-cancel">Cancel</button></form>';
      }
      return '<div class="row wrap"><div class="time" style="width:110px">' + esc(fmtDate(parseISO(e.date))) + '</div><div class="grow"><div class="t">' + esc(e.title) + '</div></div><span class="pill' + (e.type === 'Event' ? '' : ' ghost') + '">' + esc(e.type) + '</span>' +
        (edit ? '<div class="actions"><button class="btn nav outline" data-act="ev-edit" data-id="' + e.id + '">Edit</button><button class="btn nav outline" data-act="ev-del" data-id="' + e.id + '">Delete</button></div>' : '') + '</div>';
    }).join('') + '</div>' : empty('No events yet', edit ? 'Add the first event above.' : 'School events, half days and testing days will show up here.', ICON.cal);
    return form + rows;
  }
  function calendarView() {
    return '<main class="container enter">' + head('Student', 'School calendar', 'Events, half days and testing days.') +
      '<div class="grid" style="grid-template-columns:minmax(0,1fr)"><section class="card">' + cardHead('Upcoming', sampleNote()) + '<p class="small muted" style="margin-bottom:8px">These are sample events, not the real school calendar.</p>' + calendarBody(false) + '</section></div></main>';
  }

  /* ----- Settings ----- */
  function settingsView() {
    function seg(name, cur, opts) { return '<div class="seg">' + opts.map(function (o) { return '<button class="btn nav" data-act="' + name + '" data-v="' + o[0] + '" aria-current="' + (String(cur) === String(o[0])) + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
    var clockOpts = '<option value="live"' + (state.clock === 'live' ? ' selected' : '') + '>Live clock</option>' + D.blocks.map(function (b) { var v = b.s + 4; return '<option value="' + v + '"' + (String(state.clock) === String(v) ? ' selected' : '') + '>' + fmtTime(v) + ' (during ' + (b.slot ? 'class block ' + b.slot : b.label) + ')</option>'; }).join('') + '<option value="1000"' + (state.clock === '1000' ? ' selected' : '') + '>4:40 PM (after school)</option>';
    return '<main class="container enter">' + head('Settings', 'Settings') +
      '<div class="grid two"><section class="card stack">' + cardHead('Appearance') +
      '<div class="field"><span class="lbl">Theme</span>' + seg('theme', state.theme, [['system', 'Match device'], ['light', 'Light'], ['dark', 'Dark']]) + '</div>' +
      '<p class="small muted">Follows your device by default. Your choice here overrides it.</p></section>' +
      '<section class="card stack">' + cardHead('Demo controls', sampleNote()) +
      '<div class="field"><span class="lbl">Day</span>' + seg('dayov', state.dayOverride, [['auto', 'Auto (sample rotation)'], ['1', 'Day 1'], ['2', 'Day 2']]) + '</div>' +
      '<div class="field"><label for="clock">Pretend the time is…</label><select class="input" id="clock" data-clock>' + clockOpts + '</select></div>' +
      '<p class="small muted">Lets you see the “Now” marker at any hour. Day 1 / Day 2 rotation here is a sample, not the real calendar.</p></section>' +
      '<section class="card stack">' + cardHead('School') + '<p class="muted">' + esc(state.school.name) + ' · ' + esc(state.school.location) + '</p><div class="seg"><button class="btn outline" data-act="reset">Run school setup again</button><button class="btn outline" data-act="signout">Sign out</button></div></section></div></main>';
  }

  /* ----- Teacher ----- */
  function pendingSubs() { return state.submissions.filter(function (s) { return s.status === 'pending'; }); }
  function gradingQueue() {
    var pend = pendingSubs(), done = state.submissions.filter(function (s) { return s.status !== 'pending'; });
    return '<section class="card">' + cardHead('Grading queue', countPill(pend.length)) + (state.notice.grading ? confirmBox(state.notice.grading) : '') +
      (state.submissions.length ? '<div class="rows">' + pend.concat(done).map(function (s) {
        var ok = s.status !== 'pending';
        return '<div class="row wrap' + (ok ? ' past' : '') + '"><div class="grow"><div class="t">' + esc(s.title) + '</div><div class="s">' + esc(s.student) + ' · ' + esc(s.cls) + ' · marked “I finished this”</div></div>' + (ok ? '<span class="pill">Accepted</span>' : '<button class="btn nav primary" data-act="accept" data-id="' + s.id + '">Accept</button>') + '</div>';
      }).join('') + '</div>' : empty('Queue is clear', 'Submissions students mark as finished will appear here.')) + '</section>';
  }
  function announceForm(src, who, label, note) {
    return '<form class="card form" data-form="announce" data-src="' + esc(src) + '" data-who="' + esc(who) + '" novalidate>' + cardHead(label) + (state.notice['ann-' + src] ? confirmBox(state.notice['ann-' + src]) : '') + '<p class="small muted">' + esc(note) + '</p>' +
      '<div class="field"><label for="an-t-' + esc(src) + '">Title</label><input class="input" id="an-t-' + esc(src) + '" name="title"></div>' +
      '<div class="field"><label for="an-b-' + esc(src) + '">Message</label><textarea class="input" id="an-b-' + esc(src) + '" name="body"></textarea><div class="err" role="alert"></div></div>' +
      '<div><button class="btn primary" type="submit">Post announcement</button></div></form>';
  }
  function teacherView() {
    if (state.teacherTab === 'calendar') {
      return '<main class="container enter">' + head('Teacher', 'School calendar', 'Add and edit events, half days and testing days.') + '<div class="grid" style="grid-template-columns:minmax(0,1fr)"><section class="card">' + cardHead('Events', sampleNote()) + calendarBody(true) + '</section></div></main>';
    }
    var secs = [['Period 1', 'Section A'], ['Period 2', 'Section B'], ['Period 3', 'Section C']];
    return '<main class="container enter">' + head('Teacher', 'Your classes', 'See your classes, post announcements and review finished work. Sample view.') +
      '<div class="grid two"><section class="card">' + cardHead('Class list', sampleNote()) + '<div class="rows">' + secs.map(function (s) { return '<div class="row"><div class="grow"><div class="t">' + s[0] + ' · ' + s[1] + '</div><div class="s">Sample class</div></div><span class="pill">Open</span></div>'; }).join('') + '</div></section>' +
      announceForm('Teacher', 'Sample Teacher', 'Send an announcement', 'Shows up in students’ announcements feed.') + '</div>' +
      '<div class="grid" style="grid-template-columns:minmax(0,1fr)">' + gradingQueue() + '</div></main>';
  }

  /* ----- Counselor ----- */
  function counselorView() {
    var newCount = state.requests.filter(function (r) { return r.status === 'new'; }).length;
    return '<main class="container enter">' + head('Counselor', 'Course requests', 'Review next-year course sign-ups sent by students. Sample view.') +
      '<div class="grid" style="grid-template-columns:minmax(0,1fr)"><section class="card">' + cardHead('Sign-up queue', countPill(newCount)) +
      (state.requests.length ? '<div class="rows">' + state.requests.map(function (r) {
        return '<div class="row wrap' + (r.status === 'new' ? '' : ' past') + '"><span class="dot' + (r.status === 'new' ? '' : ' off') + '" style="margin-top:9px"></span><div class="grow"><div class="t">' + esc(r.student) + '</div><div class="s">' + r.courses.map(esc).join(' · ') + '</div></div>' + (r.status === 'new' ? '<button class="btn nav primary" data-act="review" data-id="' + r.id + '">Mark reviewed</button>' : '<span class="pill">Reviewed</span>') + '</div>';
      }).join('') + '</div>' : empty('No requests', 'Course sign-ups appear here.')) + '</section></div></main>';
  }

  /* ----- Admin ----- */
  function adminView() {
    var open = state.requests.filter(function (r) { return r.status === 'new'; }).length;
    var stats = [['Posts in feed', state.announcements.length], ['Work sent for review', state.submissions.length], ['Open course requests', open], ['Messages sent', state.sentMessages.length]];
    return '<main class="container enter">' + head('Admin / Principal', 'School overview', 'School-wide announcements and a quick look at the numbers. Sample view.') +
      '<div class="grid three">' + stats.map(function (s) { return '<section class="card"><div class="eyebrow">' + s[0] + '</div><div class="stat" style="margin-top:12px">' + s[1] + '</div></section>'; }).join('') + '</div>' +
      '<div class="grid two">' + announceForm('School', 'Front office (sample)', 'School-wide announcement', 'Posts to every student’s feed.') +
      '<section class="card">' + cardHead('School announcements', countPill(sortedAnn(function (a) { return a.source === 'School'; }).length)) + annFeed(sortedAnn(function (a) { return a.source === 'School'; }), { noDots: true }) + '</section></div></main>';
  }

  /* ----- Central Office ----- */
  function centralView() {
    var list = sortedAnn(function (a) { return a.source === 'Henrico district'; });
    return '<main class="container enter">' + head('Central Office', 'District announcements', 'Send an announcement to every school in the district. Sample view.') +
      '<div class="grid two">' + announceForm('Henrico district', 'Henrico County Public Schools', 'New district announcement', 'Goes to all schools.') +
      '<section class="card">' + cardHead('Sent to all schools', countPill(list.length)) + annFeed(list, { noDots: true }) + '</section></div></main>';
  }

  /* ----- Parent ----- */
  function parentView() {
    var open = state.missing.filter(function (x) { return x.status === 'missing'; });
    var forms = state.missing;
    return '<main class="container enter">' + head('Parent', 'Joey’s school life', 'Missing work, grades, announcements and forms to sign. Sample view.') +
      '<div class="grid two"><section class="card">' + cardHead('Missing work', countPill(open.length)) + (open.length ? '<div class="rows">' + open.map(function (x) { var c = clsByKey(x.cls); return '<div class="row"><div class="grow"><div class="s" style="margin:0 0 2px">' + esc(c.name) + '</div><div class="t">' + esc(x.title) + '</div><div class="s">' + dueLabel(x.due) + '</div></div></div>'; }).join('') + '</div>' : empty('Nothing missing', 'Joey is all caught up.')) + '</section>' +
      '<section class="card">' + cardHead('Grades', sampleNote()) + gradesList(true) + '</section></div>' +
      '<div class="grid two"><section class="card">' + cardHead('Makeup forms to sign', countPill(forms.filter(function (f) { return !state.signed[f.id]; }).length)) +
      (forms.length ? '<div class="rows">' + forms.map(function (f) { var c = clsByKey(f.cls); return '<div class="row wrap"><div class="grow"><div class="t">Makeup plan — ' + esc(c.name) + '</div><div class="s">' + esc(f.title) + '</div></div>' + (state.signed[f.id] ? '<span class="pill">Signed</span>' : '<button class="btn nav primary" data-act="sign" data-id="' + f.id + '">Sign form</button>') + '</div>'; }).join('') + '</div>' : empty('No forms', 'Nothing to sign right now.')) + '</section>' +
      '<section class="card">' + cardHead('Announcements') + annFeed(sortedAnn().slice(0, 4), { noDots: true }) + '</section></div></main>';
  }

  /* ---------- render ---------- */
  function currentView() {
    if (!state.onboarded) return onboardingView();
    if (!state.signedIn) return loginView();
    var strips = navStrips(), v;
    if (state.tab === 'settings') v = settingsView();
    else if (state.role === 'Student') v = { today: todayView, classes: classesView, messages: messagesView, grades: gradesView, courses: coursesView, calendar: calendarView }[state.tab]();
    else v = { Teacher: teacherView, Counselor: counselorView, Admin: adminView, 'Central Office': centralView, Parent: parentView }[state.role]();
    return strips + v;
  }
  function render(animate) {
    var y = window.scrollY;
    var html = currentView() + '<p class="foot container">' + esc(state.school.name) + ' · ' + esc(state.school.location) + ' · ' + esc(state.school.mascot) + '<br>' + esc(state.school.motto) + '</p>';
    app.innerHTML = html;
    if (!animate) { var m = app.querySelector('.enter'); if (m) m.classList.remove('enter'); }
    applyBrand(state.school.colors); applyTheme(); renderHeader();
    window.scrollTo(0, animate ? 0 : y);
  }

  /* ---------- actions ---------- */
  function go(role, tab) { state.role = role; state.tab = tab || 'today'; state.notice = {}; state.editingEvent = null; render(true); }
  function readForm(f) { var o = {}; new FormData(f).forEach(function (v, k) { if (o[k] === undefined) o[k] = v; else o[k] = [].concat(o[k], v); }); return o; }
  function setErr(f, sel, msg) { var e = f.querySelector(sel || '.err'); if (e) e.textContent = msg; var first = f.querySelector('input:not([type=hidden]),textarea,select'); if (msg && e) e.previousElementSibling && e.previousElementSibling.focus && e.previousElementSibling.focus(); }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    var a = el.dataset.act, v = el.dataset.v, id = el.dataset.id;
    if (a === 'login-role') { state.loginRole = v; render(false); }
    else if (a === 'signin') { state.signedIn = true; state.role = ROLE_FROM_LOGIN[state.loginRole] || state.loginRole; state.tab = 'today'; state.teacherTab = 'overview'; render(true); }
    else if (a === 'role') go(v);
    else if (a === 'tab') { state.tab = v; state.notice = {}; render(true); }
    else if (a === 'ttab') { state.teacherTab = v; state.notice = {}; state.editingEvent = null; render(true); }
    else if (a === 'settings') { state.tab = 'settings'; render(true); }
    else if (a === 'theme') { state.theme = v; store('hc_theme', v); render(false); }
    else if (a === 'dayov') { state.dayOverride = v; render(false); }
    else if (a === 'reset') { store('hc_onboarded', null); state.onboarded = false; state.signedIn = false; state.draft = clone({ name: state.school.name, mascot: state.school.mascot, motto: state.school.motto, colors: state.school.colors, logo: state.school.logo }); render(true); }
    else if (a === 'signout') { state.signedIn = false; render(true); }
    else if (a === 'read') { state.announcements.forEach(function (x) { if (x.id === id) x.unread = false; }); render(false); }
    else if (a === 'finish') {
      var m = state.missing.filter(function (x) { return x.id === id; })[0], c = clsByKey(m.cls);
      m.status = 'sent';
      state.submissions.unshift({ id: uid('s'), mid: m.id, student: D.studentName, cls: c.name, title: m.title, status: 'pending' });
      state.notice.missing = 'Sent to ' + c.teacher + ' for review: “' + m.title + '”.';
      render(false);
    }
    else if (a === 'accept') {
      var s = state.submissions.filter(function (x) { return x.id === id; })[0]; s.status = 'accepted';
      if (s.mid) state.missing.forEach(function (x) { if (x.id === s.mid) x.status = 'accepted'; });
      state.notice.grading = 'Accepted — ' + s.student + '’s work is marked complete.'; render(false);
    }
    else if (a === 'review') { state.requests.forEach(function (r) { if (r.id === id) r.status = 'reviewed'; }); render(false); }
    else if (a === 'sign') { state.signed[id] = true; render(false); }
    else if (a === 'ev-edit') { state.editingEvent = id; render(false); }
    else if (a === 'ev-cancel') { state.editingEvent = null; render(false); }
    else if (a === 'ev-del') { state.events = state.events.filter(function (x) { return x.id !== id; }); render(false); }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('[data-clock]')) { state.clock = t.value; render(false); }
    else if (t.matches('[data-logo]')) {
      var f = t.files && t.files[0]; if (!f) return;
      syncDraft();
      var rd = new FileReader(); rd.onload = function () { state.draft.logo = rd.result; render(false); }; rd.readAsDataURL(f);
    }
    else if (t.closest('[data-form="onboard"]') && t.type === 'color') { syncDraft(); render(false); }
  });
  function syncDraft() {
    var f = document.querySelector('[data-form="onboard"]'); if (!f) return;
    var o = readForm(f); state.draft.name = o.name; state.draft.mascot = o.mascot; state.draft.motto = o.motto;
    state.draft.colors = { blue: o.blue, green: o.green, light: o.light };
  }

  document.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
    var kind = f.dataset.form, o = readForm(f), err = f.querySelector('.err');
    if (kind === 'onboard') {
      syncDraft();
      if (!state.draft.name.trim()) { state.draft.name = D.school.name; }
      state.school = Object.assign({}, state.school, { name: state.draft.name.trim(), mascot: state.draft.mascot.trim(), motto: state.draft.motto.trim(), colors: state.draft.colors, logo: state.draft.logo });
      store('hc_onboarded', '1'); store('hc_school', JSON.stringify({ name: state.school.name, mascot: state.school.mascot, motto: state.school.motto, colors: state.school.colors, logo: state.school.logo }));
      state.onboarded = true; render(true);
    }
    else if (kind === 'message') {
      if (!String(o.body || '').trim()) { err.textContent = 'Type a message first.'; f.querySelector('textarea').focus(); return; }
      state.sentMessages.unshift({ to: o.to, body: o.body.trim(), when: now().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) });
      state.notice.message = 'Message sent to ' + o.to + '.'; render(false);
    }
    else if (kind === 'courses') {
      var req = ['english', 'math', 'science', 'social'], missingGroup = req.filter(function (k) { return !o[k]; });
      var el = [].concat(o.electives || []);
      if (missingGroup.length) { err.textContent = 'Pick one course in each core subject.'; return; }
      if (el.length < 1 || el.length > 3) { err.textContent = 'Pick between 1 and 3 electives.'; return; }
      state.requests.unshift({ id: uid('r'), student: D.studentName, courses: [o.english, o.math, o.science, o.social].concat(el), status: 'new' });
      state.notice.courses = 'Sent! Your course choices were sent to the counselors.'; render(false);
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

  /* keep the schedule fresh on the live clock */
  setInterval(function () { if (state.signedIn && state.role === 'Student' && state.tab === 'today' && state.clock === 'live' && !document.hidden) render(false); }, 30000);

  render(true);
})();
