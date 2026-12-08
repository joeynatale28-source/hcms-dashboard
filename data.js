/* Static sample data. The only real facts are the school facts, the bell schedule
   and the student's class list. Everything else is SAMPLE content.
   ANNOUNCEMENTS is a plain list: the feed renders from it, so a later step can
   replace it with a fetch() to a real backend without touching the markup. */
window.HC_DATA = (function () {
  var DAY = 864e5;
  function isoOffset(n) {
    var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n);
    while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1); /* school events fall on weekdays */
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
    { id: 'a1', source: 'Teacher', author: 'Ms. Abielmona', title: 'Bring a calculator Thursday', body: 'We will practice graphing on Thursday. Please bring a calculator to Rm 2808.', posted: hoursAgo(3), unread: true },
    { id: 'a2', source: 'Henrico district', author: 'Henrico County Public Schools', title: 'Winter weather plan reminder', body: 'Families can find the winter weather plan and the list of possible schedule changes on the district website.', posted: hoursAgo(20), unread: true },
    { id: 'a3', source: 'Teacher', author: 'Mr. Griffin', title: 'Prototype day supplies', body: 'Extra cardboard, tape and string will be available in Rm 1503 for prototype day.', posted: hoursAgo(30), unread: false },
    { id: 'a4', source: 'School', author: 'Front office', title: 'Early dismissal forms due Friday', body: 'Please return signed early dismissal forms to your advisory teacher by Friday.', posted: hoursAgo(52), unread: false },
    { id: 'a5', source: 'Teacher', author: 'Ms. Dawson', title: 'Essay draft conferences', body: 'Sign up for a five-minute conference about your narrative draft during advisory.', posted: hoursAgo(74), unread: false },
    { id: 'a6', source: 'Henrico district', author: 'Henrico County Public Schools', title: 'Library card sign-up', body: 'Students can sign up for a public library card through their advisory teacher.', posted: hoursAgo(120), unread: false },
    { id: 'a7', source: 'Teacher', author: 'Ms. Easter', title: 'Vocabulary quiz study guide', body: 'The study guide for the school and family vocabulary quiz is posted. Practice with a partner.', posted: hoursAgo(26), unread: false },
    { id: 'a8', source: 'School', author: 'Front office', title: 'Lost and found clean-out', body: 'Unclaimed jackets and water bottles will be donated at the end of the week.', posted: hoursAgo(96), unread: false }
  ];

  /* SAMPLE calendar. Not the real school calendar. */
  var events = [
    { id: 'e1', date: isoOffset(1),  title: 'Spirit day', type: 'Event' },
    { id: 'e2', date: isoOffset(3),  title: 'Winter concert rehearsal', type: 'Event' },
    { id: 'e3', date: isoOffset(6),  title: 'Science fair set-up', type: 'Event' },
    { id: 'e4', date: isoOffset(9),  title: 'Half day for students', type: 'Half day' },
    { id: 'e5', date: isoOffset(12), title: 'Benchmark testing: math', type: 'Testing' },
    { id: 'e6', date: isoOffset(13), title: 'Benchmark testing: reading', type: 'Testing' },
    { id: 'e7', date: isoOffset(16), title: 'Family night', type: 'Event' },
    { id: 'e8', date: isoOffset(21), title: 'Half day for students', type: 'Half day' },
    { id: 'e9', date: isoOffset(-5), title: 'Book fair', type: 'Event' }
  ];

  /* SAMPLE grades. Never real. */
  var grades = {
    alg: { pct: 91, letter: 'A−' }, eng: { pct: 87, letter: 'B+' }, inv: { pct: 95, letter: 'A' },
    sci: { pct: 89, letter: 'B+' }, ss: { pct: 93, letter: 'A' }, art: { pct: 98, letter: 'A+' },
    span: { pct: 90, letter: 'A−' }, pe: { pct: 96, letter: 'A' }
  };

  /* Per-class color + icon (design system: one color per class, used everywhere). */
  var classMeta = {
    alg:  { color: '#2563EB', icon: 'calc' },   eng:  { color: '#059669', icon: 'book' },
    inv:  { color: '#D97706', icon: 'bulb' },   sci:  { color: '#7C3AED', icon: 'flask' },
    ss:   { color: '#DC2626', icon: 'globe' },  art:  { color: '#DB2777', icon: 'palette' },
    span: { color: '#0891B2', icon: 'chat' },    pe:   { color: '#65A30D', icon: 'dumbbell' }
  };
  /* SAMPLE grade history (oldest → newest). Never real grades. */
  var trends = {
    alg: [84, 86, 88, 89, 90, 91], eng: [90, 88, 87, 86, 87, 87], inv: [92, 93, 94, 94, 95, 95],
    sci: [82, 84, 86, 88, 88, 89], ss: [91, 92, 92, 93, 93, 93], art: [96, 97, 97, 98, 98, 98],
    span: [86, 87, 88, 89, 90, 90], pe: [95, 95, 96, 96, 96, 96]
  };

  /* SAMPLE course catalog for next year: description, credits, seats. */
  var courses = [
    { id: 'c-eng', group: 'english', name: 'English 8', icon: 'book', color: '#059669', credits: '1.0', left: 38, cap: 90, desc: 'Literary analysis, argument writing and research projects built on seventh-grade skills.' },
    { id: 'c-m8', group: 'math', name: 'Math 8', icon: 'calc', color: '#2563EB', credits: '1.0', left: 22, cap: 75, desc: 'Linear functions, geometry basics and data analysis at a steady, supported pace.' },
    { id: 'c-geo', group: 'math', name: 'Geometry', icon: 'calc', color: '#4F46E5', credits: '1.0', left: 9, cap: 30, desc: 'Proof, transformations and measurement for students ready after Algebra I.' },
    { id: 'c-sci', group: 'science', name: 'Science 8', icon: 'flask', color: '#7C3AED', credits: '1.0', left: 31, cap: 90, desc: 'Earth systems, energy and chemistry through labs and design challenges.' },
    { id: 'c-civ', group: 'social', name: 'Civics & Economics', icon: 'globe', color: '#DC2626', credits: '1.0', left: 27, cap: 90, desc: 'How government works, how markets work and how citizens take part.' },
    { id: 'c-art', group: 'electives', name: 'Art 8', icon: 'palette', color: '#DB2777', credits: '0.5', left: 6, cap: 24, desc: 'Drawing, painting and sculpture with a portfolio of finished pieces.' },
    { id: 'c-band', group: 'electives', name: 'Band', icon: 'music', color: '#D97706', credits: '1.0', left: 14, cap: 60, desc: 'Ensemble playing, concert performances and music reading.' },
    { id: 'c-span', group: 'electives', name: 'Spanish Part B', icon: 'chat', color: '#0891B2', credits: '1.0', left: 11, cap: 28, desc: 'Continues Part A: conversation, reading short texts and culture.' },
    { id: 'c-cs', group: 'electives', name: 'Computer Science', icon: 'code', color: '#0F766E', credits: '0.5', left: 3, cap: 26, desc: 'Intro programming, logic and building small interactive projects.' },
    { id: 'c-pe', group: 'electives', name: 'Health/PE 8', icon: 'dumbbell', color: '#65A30D', credits: '0.5', left: 25, cap: 60, desc: 'Fitness, team sports and everyday health habits.' },
    { id: 'c-jour', group: 'electives', name: 'Journalism', icon: 'news', color: '#9333EA', credits: '0.5', left: 12, cap: 24, desc: 'Reporting, interviewing and producing the school news feed.' }
  ];
  var courseGroups = [
    { id: 'english', label: 'English', type: 'radio' }, { id: 'math', label: 'Math', type: 'radio' },
    { id: 'science', label: 'Science', type: 'radio' }, { id: 'social', label: 'Social studies', type: 'radio' },
    { id: 'electives', label: 'Electives — choose 1 to 3', type: 'check' }
  ];

  /* Demo teacher view: Day 1 sections with the real bell times. Student counts are sample. */
  var teacherSections = [
    { cls: 'alg', slot: 1, students: 24 }, { cls: 'alg', slot: 2, students: 26 },
    { cls: 'alg', slot: 3, students: 22 }, { cls: 'alg', slot: 4, students: 25 }
  ];

  var requestSeed = [
    { id: 'r1', student: 'Maya Thompson',  grade: 7, reason: 'Course selection for next year',  daysAgo: 0, courses: ['English 8', 'Geometry', 'Science 8', 'Civics & Economics', 'Art 8', 'Band'], status: 'new' },
    { id: 'r2', student: 'Ethan Park',     grade: 7, reason: 'Honors math placement question',  daysAgo: 1, courses: ['English 8', 'Geometry', 'Science 8', 'Civics & Economics', 'Computer Science'], status: 'review' },
    { id: 'r3', student: 'Sofia Ramirez',  grade: 7, reason: 'Course selection for next year',  daysAgo: 2, courses: ['English 8', 'Math 8', 'Science 8', 'Civics & Economics', 'Spanish Part B', 'Journalism'], status: 'new' },
    { id: 'r4', student: 'Jaylen Brooks',  grade: 7, reason: 'Elective change request',         daysAgo: 3, courses: ['English 8', 'Math 8', 'Science 8', 'Civics & Economics', 'Health/PE 8', 'Band'], status: 'done' },
    { id: 'r5', student: 'Chloe Nguyen',   grade: 7, reason: 'Course selection for next year',  daysAgo: 4, courses: ['English 8', 'Geometry', 'Science 8', 'Civics & Economics', 'Art 8'], status: 'done' }
  ];
  var submissionSeed = [
    { id: 's1', student: 'Maya Thompson', cls: 'Algebra I', title: 'Solving multi-step equations worksheet', status: 'pending' },
    { id: 's2', student: 'Ethan Park',    cls: 'Algebra I', title: 'Solving multi-step equations worksheet', status: 'pending' }
  ];
  /* Fictional schools for the central-office demo. */
  var schools = [
    { name: 'Hungary Creek Middle School', type: 'Middle', att: 95.8, you: true },
    { name: 'Maple Ridge Elementary', type: 'Elementary', att: 96.4 },
    { name: 'Willow Run Elementary', type: 'Elementary', att: 95.1 },
    { name: 'Cedar Hollow Middle', type: 'Middle', att: 94.7 },
    { name: 'Stonebridge High', type: 'High', att: 93.9 },
    { name: 'Riverbend High', type: 'High', att: 94.2 }
  ];
  var sentSeed = [
    { to: 'Ms. Dawson', body: 'Could I have until Friday to finish my narrative draft? I was out Monday.', when: 'Yesterday' },
    { to: 'Mr. Clark', body: 'Thank you for the extra help after class on the forces lab.', when: '3 days ago' }
  ];

  return {
    classMeta: classMeta, trends: trends, courses: courses, teacherSections: teacherSections, requestSeed: requestSeed, submissionSeed: submissionSeed, schools: schools, sentSeed: sentSeed,
    school: school, blocks: blocks, classes: classes, advisory: advisory,
    missing: missing, dueSoon: dueSoon, announcements: announcements, events: events,
    grades: grades, courseGroups: courseGroups,
    studentName: 'Joey', DAY: DAY
  };
})();
