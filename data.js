/* Static sample data. The only real facts are the school facts, the bell schedule
   and the student's class list. Everything else is SAMPLE content.
   ANNOUNCEMENTS is a plain list: the feed renders from it, so a later step can
   replace it with a fetch() to a real backend without touching the markup. */
window.HC_DATA = (function () {
  var DAY = 864e5;
  function isoOffset(n) {
    var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function hoursAgo(h) { return new Date(Date.now() - h * 36e5).toISOString(); }

  var school = {
    name: 'Hungary Creek Middle School',
    location: 'Glen Allen, VA',
    mascot: 'Cougars',
    motto: 'All Paws Together — Leaping to New Heights.',
    colors: { blue: '#00408F', green: '#006030', light: '#90D0F0' },
    logo: null
  };

  /* Real 2026–27 bell schedule. Minutes after midnight. */
  var blocks = [
    { id: 'arrival',  label: 'Arrival / Drop Off', s: 8 * 60 + 5,   e: 8 * 60 + 35 },
    { id: 'advisory', label: 'Advisory',           s: 8 * 60 + 35,  e: 9 * 60 + 5, advisory: true },
    { id: 'p1', slot: 1, s: 9 * 60 + 9,    e: 10 * 60 + 24 },
    { id: 'p2', slot: 2, s: 10 * 60 + 28,  e: 11 * 60 + 43 },
    { id: 'p3', slot: 3, s: 11 * 60 + 47,  e: 13 * 60 + 52, note: 'Includes 25 min lunch + 15 min “Cougar Pause”' },
    { id: 'p4', slot: 4, s: 13 * 60 + 56,  e: 15 * 60 + 15 }
  ];

  /* Real classes. slot 1–4 within the day; Day 2 periods are 5–8. */
  var classes = {
    1: [
      { key: 'alg',  name: 'Algebra I',               teacher: 'Ms. Abielmona', room: 'Rm 2808', slot: 1 },
      { key: 'eng',  name: 'English 7',               teacher: 'Ms. Dawson',    room: 'Rm 2709', slot: 2 },
      { key: 'inv',  name: 'Inventions & Innovations', teacher: 'Mr. Griffin',   room: 'Rm 1503', slot: 3 },
      { key: 'sci',  name: 'Adv Physical Science',    teacher: 'Mr. Clark',     room: 'Rm 2702', slot: 4 }
    ],
    2: [
      { key: 'ss',   name: 'SS7/Economics ACC',       teacher: 'Ms. Haluska',   room: 'Rm 2703', slot: 1 },
      { key: 'art',  name: 'Art 7',                   teacher: 'Mr. Cogbill',   room: 'Rm 1510', slot: 2 },
      { key: 'span', name: 'Foundations of Spanish Part A', teacher: 'Ms. Easter', room: 'Rm 1507', slot: 3 },
      { key: 'pe',   name: 'Health/PE 7',             teacher: 'Ms. Ludwigson', room: 'GYM',     slot: 4 }
    ]
  };
  var advisory = { name: 'Advisory', teacher: 'Mr. Flanders', room: 'Rm 2706' };

  /* SAMPLE assignments (3 missing, 4 due soon). due = days from today. */
  var missing = [
    { id: 'm1', cls: 'alg', title: 'Solving multi-step equations worksheet', due: -2, status: 'missing' },
    { id: 'm2', cls: 'eng', title: 'Personal narrative — essay draft',    due: -4, status: 'missing' },
    { id: 'm3', cls: 'sci', title: 'Forces & motion recap',                   due: -1, status: 'missing' }
  ];
  var dueSoon = [
    { id: 'd1', cls: 'inv',  title: 'Prototype sketch + materials list', due: 1 },
    { id: 'd2', cls: 'span', title: 'Vocabulary quiz: school & family',  due: 2 },
    { id: 'd3', cls: 'ss',   title: 'Supply & demand reading notes',     due: 4 },
    { id: 'd4', cls: 'art',  title: 'Value scale drawing',               due: 6 }
  ];

  /* SAMPLE announcements. Newest first is done at render time from `posted`. */
  var announcements = [
    { id: 'a1', source: 'Teacher', author: 'Ms. Abielmona', title: 'Bring a calculator Thursday', body: 'Sample announcement: we will practice with graphing on Thursday. Please bring a calculator.', posted: hoursAgo(3), unread: true },
    { id: 'a2', source: 'Henrico district', author: 'Henrico County Public Schools', title: 'Winter weather plan reminder', body: 'Sample district announcement: families can find the winter weather plan on the district website.', posted: hoursAgo(20), unread: true },
    { id: 'a3', source: 'Teacher', author: 'Mr. Griffin', title: 'Prototype day supplies', body: 'Sample announcement: extra cardboard and tape will be available in Rm 1503 for prototype day.', posted: hoursAgo(30), unread: false },
    { id: 'a4', source: 'School', author: 'Front office', title: 'Early dismissal forms due Friday', body: 'Sample school announcement: please return any signed forms to your advisory teacher.', posted: hoursAgo(52), unread: false },
    { id: 'a5', source: 'Teacher', author: 'Ms. Dawson', title: 'Essay draft conferences', body: 'Sample announcement: sign up for a five-minute conference about your narrative draft.', posted: hoursAgo(74), unread: false },
    { id: 'a6', source: 'Henrico district', author: 'Henrico County Public Schools', title: 'Library card sign-up', body: 'Sample district announcement: students can sign up for a library card through their advisory.', posted: hoursAgo(120), unread: false }
  ];

  /* SAMPLE calendar. Not the real school calendar. */
  var events = [
    { id: 'e1', date: isoOffset(3),  title: 'Winter concert rehearsal', type: 'Event' },
    { id: 'e2', date: isoOffset(9),  title: 'Half day for students',    type: 'Half day' },
    { id: 'e3', date: isoOffset(12), title: 'Benchmark testing: math',  type: 'Testing' },
    { id: 'e4', date: isoOffset(13), title: 'Benchmark testing: reading', type: 'Testing' },
    { id: 'e5', date: isoOffset(18), title: 'Family night',             type: 'Event' }
  ];

  /* SAMPLE grades. Never real. */
  var grades = {
    alg: { pct: 91, letter: 'A−' }, eng: { pct: 87, letter: 'B+' }, inv: { pct: 95, letter: 'A' },
    sci: { pct: 89, letter: 'B+' }, ss: { pct: 93, letter: 'A' }, art: { pct: 98, letter: 'A+' },
    span: { pct: 90, letter: 'A−' }, pe: { pct: 96, letter: 'A' }
  };

  /* SAMPLE course options for next year. */
  var courseGroups = [
    { id: 'english', label: 'English', type: 'radio', options: ['English 8'] },
    { id: 'math', label: 'Math', type: 'radio', options: ['Math 8', 'Geometry'] },
    { id: 'science', label: 'Science', type: 'radio', options: ['Science 8'] },
    { id: 'social', label: 'Social studies', type: 'radio', options: ['Civics & Economics'] },
    { id: 'electives', label: 'Electives (pick 1–3)', type: 'check', options: ['Art 8', 'Band', 'Spanish Part B', 'Computer Science', 'Health/PE 8', 'Journalism'] }
  ];

  /* SAMPLE people — clearly fake names. */
  var sampleSubmissions = [
    { id: 's1', student: 'Alex Sample',   cls: 'Algebra I', title: 'Solving multi-step equations worksheet', status: 'pending' },
    { id: 's2', student: 'Riley Example', cls: 'Algebra I', title: 'Solving multi-step equations worksheet', status: 'pending' }
  ];
  var sampleRequests = [
    { id: 'r1', student: 'Sam Placeholder', courses: ['English 8', 'Math 8', 'Science 8', 'Civics & Economics', 'Art 8', 'Band'], status: 'new' },
    { id: 'r2', student: 'Taylor Demo',     courses: ['English 8', 'Geometry', 'Science 8', 'Civics & Economics', 'Spanish Part B'], status: 'new' }
  ];

  return {
    school: school, blocks: blocks, classes: classes, advisory: advisory,
    missing: missing, dueSoon: dueSoon, announcements: announcements, events: events,
    grades: grades, courseGroups: courseGroups,
    sampleSubmissions: sampleSubmissions, sampleRequests: sampleRequests,
    studentName: 'Joey', DAY: DAY
  };
})();
