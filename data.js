/* Hungary Creek dashboard — static data. UI-only demo: no backend.
   REAL: school facts, bell schedule, Joey's classes/teachers/rooms.
   EVERYTHING ELSE (grades, streaks, points, messages, students, counts) is sample data.
   `announcements` is a plain list the feed renders from, so a backend can replace it later. */
window.HC = (function () {
  function isoOffset(n) {
    var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n);
    while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  /* day offset adjusted so the date lands on a weekday */
  function wd(n) { var s = n < 0 ? -1 : 1, d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); while (d.getDay() === 0 || d.getDay() === 6) { n += s; d.setDate(d.getDate() + s); } return n; }
  function hoursAgo(h) { return new Date(Date.now() - h * 36e5).toISOString(); }

  var school = {
    name: 'Hungary Creek Middle School', address: '4909 Francistown Road', city: 'Glen Allen, VA 23060',
    mascot: 'Cougars', motto: 'All Paws Together — Leaping to New Heights.',
    hours: '8:35 AM–3:15 PM', halfDay: '12:10 PM',
    colors: { blue: '#00408F', green: '#006030', light: '#90D0F0' }, logo: null
  };

  /* Real 2026–27 bell schedule (minutes after midnight). */
  var blocks = [
    { id: 'arrival',  label: 'Arrival / Drop Off', s: 485, e: 515 },
    { id: 'advisory', label: 'Advisory',           s: 515, e: 545, advisory: true },
    { id: 'p1', slot: 1, s: 549, e: 624 },
    { id: 'p2', slot: 2, s: 628, e: 703 },
    { id: 'p3', slot: 3, s: 707, e: 832, note: 'Includes 25 min lunch + 15 min “Cougar Pause”' },
    { id: 'p4', slot: 4, s: 836, e: 915 }
  ];

  /* Real classes. t = short form, full = full name. */
  var classes = {
    1: [
      { key: 'alg',  name: 'Algebra I',                t: 'Ms. Abielmona', full: 'Abir Abielmona',  room: 'Rm 2808', slot: 1 },
      { key: 'eng',  name: 'English 7',                t: 'Ms. Dawson',    full: 'Brittany Dawson', room: 'Rm 2709', slot: 2 },
      { key: 'inv',  name: 'Inventions & Innovations', t: 'Mr. Griffin',   full: 'Lewis Griffin',   room: 'Rm 1503', slot: 3 },
      { key: 'sci',  name: 'Adv Physical Science',     t: 'Mr. Clark',     full: 'Jack Clark',      room: 'Rm 2702', slot: 4 }
    ],
    2: [
      { key: 'ss',   name: 'SS7/Economics ACC',        t: 'Ms. Haluska',   full: 'Karen Haluska',   room: 'Rm 2703', slot: 1 },
      { key: 'art',  name: 'Art 7',                    t: 'Mr. Cogbill',   full: 'Steven Cogbill',  room: 'Rm 1510', slot: 2 },
      { key: 'span', name: 'Foundations of Spanish Part A', t: 'Ms. Easter', full: 'Chelsea Easter', room: 'Rm 1507', slot: 3 },
      { key: 'pe',   name: 'Health/PE 7',              t: 'Ms. Ludwigson', full: 'Carolyn Ludwigson', room: 'Gym',   slot: 4 }
    ]
  };
  var advisory = { name: 'Advisory', t: 'Mr. Flanders', full: 'Kyle Flanders', room: 'Rm 2706' };

  var meta = {
    alg:  { color: '#2563EB', icon: 'calc' },    eng:  { color: '#059669', icon: 'book' },
    inv:  { color: '#D97706', icon: 'bulb' },    sci:  { color: '#7C3AED', icon: 'flask' },
    ss:   { color: '#DC2626', icon: 'globe' },   art:  { color: '#DB2777', icon: 'palette' },
    span: { color: '#0891B2', icon: 'chat' },     pe:   { color: '#65A30D', icon: 'dumbbell' }
  };

  /* SAMPLE assignments. due = days from today. */
  var missing = [
    { id: 'm1', cls: 'alg', title: 'Solving multi-step equations worksheet', due: wd(-4), tag: 'Worksheet', pts: 20, note: 'Problems 1–15 on page 142. Show every step so Ms. Abielmona can give partial credit.', remind: 'Tomorrow, 8:00 AM', pct: 70 },
    { id: 'm2', cls: 'eng', title: 'Personal narrative — essay draft',  due: wd(-1), tag: 'Essay', pts: 50, note: 'First full draft, at least three paragraphs. Bring a printed copy or share it in your class folder.', remind: 'Today, 4:00 PM', pct: 45 },
    { id: 'm3', cls: 'sci', title: 'Forces & motion recap',                  due: wd(-1), tag: 'Recap', pts: 15, note: 'One page recap of Newton’s three laws with an everyday example for each.', remind: null, pct: 60 }
  ];
  var dueSoon = [
    { id: 'd1', cls: 'inv',  title: 'Prototype sketch + materials list', due: wd(1), tag: 'Project' },
    { id: 'd2', cls: 'span', title: 'Vocabulary quiz: school & family',  due: wd(2), tag: 'Quiz' },
    { id: 'd3', cls: 'ss',   title: 'Supply & demand reading notes',     due: wd(3), tag: 'Notes' },
    { id: 'd4', cls: 'art',  title: 'Value scale drawing',               due: wd(6), tag: 'Studio' }
  ];

  var announcements = [
    { id: 'a1', source: 'Teacher', author: 'Ms. Abielmona', title: 'Bring a calculator Thursday', body: 'We will practice graphing on Thursday. Please bring a calculator to Rm 2808.', posted: hoursAgo(3), unread: true },
    { id: 'a2', source: 'Henrico district', author: 'Henrico County Public Schools', title: 'Winter weather plan reminder', body: 'Families can find the winter weather plan and the list of possible schedule changes on the district website.', posted: hoursAgo(20), unread: true },
    { id: 'a7', source: 'Teacher', author: 'Ms. Easter', title: 'Vocabulary quiz study guide', body: 'The study guide for the school and family vocabulary quiz is posted. Practice with a partner.', posted: hoursAgo(26), unread: false },
    { id: 'a3', source: 'Teacher', author: 'Mr. Griffin', title: 'Prototype day supplies', body: 'Extra cardboard, tape and string will be available in Rm 1503 for prototype day.', posted: hoursAgo(30), unread: false },
    { id: 'a4', source: 'School', author: 'Front office', title: 'Early dismissal forms due Friday', body: 'Please return signed early dismissal forms to your advisory teacher by Friday. Half-day dismissal is 12:10 PM.', posted: hoursAgo(52), unread: false },
    { id: 'a5', source: 'Teacher', author: 'Ms. Dawson', title: 'Essay draft conferences', body: 'Sign up for a five-minute conference about your narrative draft during advisory.', posted: hoursAgo(74), unread: false },
    { id: 'a8', source: 'School', author: 'Front office', title: 'Lost and found clean-out', body: 'Unclaimed jackets and water bottles will be donated at the end of the week.', posted: hoursAgo(96), unread: false },
    { id: 'a6', source: 'Henrico district', author: 'Henrico County Public Schools', title: 'Library card sign-up', body: 'Students can sign up for a public library card through their advisory teacher.', posted: hoursAgo(120), unread: false }
  ];

  var events = [
    { id: 'e9', date: isoOffset(-5), title: 'Book fair', type: 'Event' },
    { id: 'e1', date: isoOffset(1),  title: 'Spirit day', type: 'Event' },
    { id: 'e2', date: isoOffset(3),  title: 'Winter concert rehearsal', type: 'Event' },
    { id: 'e3', date: isoOffset(6),  title: 'Science fair set-up', type: 'Event' },
    { id: 'e4', date: isoOffset(9),  title: 'Half day — dismissal 12:10 PM', type: 'Half day' },
    { id: 'e5', date: isoOffset(12), title: 'Benchmark — Math', type: 'Testing' },
    { id: 'e6', date: isoOffset(14), title: 'Benchmark — Reading', type: 'Testing' },
    { id: 'e7', date: isoOffset(16), title: 'Family night', type: 'Event' },
    { id: 'e8', date: isoOffset(21), title: 'Half day — dismissal 12:10 PM', type: 'Half day' }
  ];

  /* SAMPLE grades — never real. */
  var grades = {
    alg: { pct: 91, letter: 'A−' }, eng: { pct: 87, letter: 'B+' }, inv: { pct: 95, letter: 'A' }, sci: { pct: 89, letter: 'B+' },
    ss: { pct: 93, letter: 'A' }, art: { pct: 98, letter: 'A+' }, span: { pct: 90, letter: 'A−' }, pe: { pct: 96, letter: 'A' }
  };


  /* SAMPLE course catalog (descriptions, credits, seats). */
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
    { id: 'english', label: 'English' }, { id: 'math', label: 'Math' }, { id: 'science', label: 'Science' },
    { id: 'social', label: 'Social studies' }, { id: 'electives', label: 'Electives' }
  ];

  /* SAMPLE people (fictional). */
  var requests = [
    { id: 'r1', student: 'Maya Thompson', grade: 7, reason: 'Course selection for next year', daysAgo: 0, courses: ['English 8', 'Geometry', 'Science 8', 'Civics & Economics', 'Art 8', 'Band'], status: 'new' },
    { id: 'r2', student: 'Ethan Park', grade: 7, reason: 'Honors math placement question', daysAgo: 1, courses: ['English 8', 'Geometry', 'Science 8', 'Civics & Economics', 'Computer Science'], status: 'review' },
    { id: 'r3', student: 'Sofia Ramirez', grade: 7, reason: 'Course selection for next year', daysAgo: 2, courses: ['English 8', 'Math 8', 'Science 8', 'Civics & Economics', 'Spanish Part B', 'Journalism'], status: 'new' },
    { id: 'r4', student: 'Jaylen Brooks', grade: 7, reason: 'Elective change request', daysAgo: 3, courses: ['English 8', 'Math 8', 'Science 8', 'Civics & Economics', 'Health/PE 8', 'Band'], status: 'done' },
    { id: 'r5', student: 'Chloe Nguyen', grade: 7, reason: 'Course selection for next year', daysAgo: 4, courses: ['English 8', 'Geometry', 'Science 8', 'Civics & Economics', 'Art 8'], status: 'done' }
  ];
  var submissions = [
    { id: 's1', student: 'Maya Thompson',  cls: 'alg', title: 'Solving multi-step equations worksheet', due: wd(-4) },
    { id: 's2', student: 'Ethan Park',     cls: 'alg', title: 'Graphing lines quiz corrections',          due: wd(-2) },
    { id: 's3', student: 'Sofia Ramirez',  cls: 'alg', title: 'Slope-intercept practice, page 118',      due: wd(-1) },
    { id: 's4', student: 'Jaylen Brooks',  cls: 'alg', title: 'Unit 4 vocabulary cards',                  due: wd(-3) }
  ];
  var teacherSections = { 1: [24, 26, 22, 25], 2: [23, 25, 24, 22] };
  var schools = [
    { name: 'Hungary Creek Middle School', type: 'Middle', att: 95.8, students: 842, you: true }, { name: 'Maple Ridge Elementary', type: 'Elementary', att: 96.4, students: 531 },
    { name: 'Willow Run Elementary', type: 'Elementary', att: 95.1, students: 468 }, { name: 'Cedar Hollow Middle', type: 'Middle', att: 94.7, students: 786 },
    { name: 'Stonebridge High', type: 'High', att: 93.9, students: 1412 }, { name: 'Riverbend High', type: 'High', att: 94.2, students: 1271 }
  ];
  var meetings = [
    { time: '9:15 AM', who: 'Maya Thompson', what: 'Schedule review' }, { time: '10:30 AM', who: 'Ethan Park', what: 'Math placement' },
    { time: '1:15 PM', who: 'Chloe Nguyen', what: 'Course selection follow-up' }
  ];
  var referrals = [
    { who: 'Jaylen Brooks', what: 'Math tutoring referral', from: 'Ms. Abielmona', status: 'Open' },
    { who: 'Sofia Ramirez', what: 'Attendance check-in', from: 'Front office', status: 'Open' },
    { who: 'Ethan Park', what: 'Advanced math review', from: 'Ms. Abielmona', status: 'Scheduled' }
  ];
  /* SAMPLE inbox/sent for the Messages screen. */
  var inbox = [
    { id: 'i1', from: 'Ms. Dawson', cls: 'eng', subject: 'Draft conference time', body: 'Hi Joey, I have a slot open Thursday during advisory to talk about your narrative draft. Does 8:45 work for you? Bring what you have so far, even if it is rough.', when: '9:12 AM', unread: true },
    { id: 'i2', from: 'Mr. Clark', cls: 'sci', subject: 'Forces lab recap', body: 'Nice work on the lab last week. Your recap can be short: one page is plenty. Turn it in whenever it is ready and I will grade it right away.', when: 'Yesterday', unread: true },
    { id: 'i3', from: 'Ms. Abielmona', cls: 'alg', subject: 'Worksheet question', body: 'Good question about problem 9. Try isolating the variable on the left first, then check your answer by substituting it back in.', when: 'Mon', unread: false },
    { id: 'i4', from: 'Mr. Flanders', cls: null, subject: 'Advisory reminder', body: 'A reminder that early dismissal forms are due Friday. Please bring yours to Rm 2706 during advisory.', when: 'Mon', unread: false },
    { id: 'i5', from: 'Mr. Griffin', cls: 'inv', subject: 'Prototype materials', body: 'If you need extra cardboard for your prototype, stop by Rm 1503 before school and I will set some aside.', when: 'Dec 1', unread: false }
  ];
  var sent = [
    { id: 'x1', to: 'Ms. Dawson', cls: 'eng', subject: 'Extension question', body: 'Could I have until Friday to finish my narrative draft? I was out Monday.', when: 'Yesterday' },
    { id: 'x2', to: 'Mr. Clark', cls: 'sci', subject: 'Thank you', body: 'Thank you for the extra help after class on the forces lab.', when: 'Dec 2' }
  ];

  return { school: school, blocks: blocks, classes: classes, advisory: advisory, meta: meta, missing: missing, dueSoon: dueSoon, announcements: announcements, events: events,
    grades: grades, courses: courses, courseGroups: courseGroups, requests: requests,
    submissions: submissions, teacherSections: teacherSections, schools: schools, meetings: meetings, referrals: referrals, inbox: inbox, sent: sent, student: 'Joey', studentFull: 'Joey Natale', DAY: 864e5 };
})();
