'use strict';
/* Hungary Creek Middle School — sample data. UI only, no backend. */
const D = (() => {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const isWk = d => d.getDay() !== 0 && d.getDay() !== 6;
  const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };
  const addSchoolDays = (d, n) => {
    const r = new Date(d), step = n < 0 ? -1 : 1; let k = Math.abs(n);
    while (k > 0) { r.setDate(r.getDate() + step); if (isWk(r)) k--; }
    return r;
  };
  // Day 1 / Day 2 alternate on school days. Anchor: Monday 2026-12-07 is Day 1.
  const anchor = new Date(2026, 11, 7);
  function schoolDay(d) {
    if (!isWk(d)) return null;
    const step = d >= anchor ? 1 : -1; let n = 0; const c = new Date(anchor);
    while (iso(c) !== iso(d)) { c.setDate(c.getDate() + step); if (isWk(c)) n += step; }
    return Math.abs(n) % 2 === 0 ? 1 : 2;
  }
  const ago = min => new Date(Date.now() - min * 60000);
  const at = (daysAgo, h, m) => { const d = addDays(today, -daysAgo); d.setHours(h, m, 0, 0); return d; };

  const SCHOOL = {
    name: 'Hungary Creek Middle School', short: 'Hungary Creek',
    address: '4909 Francistown Road, Glen Allen, VA 23060', mascot: 'Cougars',
    motto: 'All Paws Together — Leaping to New Heights.',
    hours: '8:35 AM–3:15 PM', halfDay: '12:10 PM', principal: 'Dr. Elizabeth P. Terrier'
  };

  const CLASSES = [
    { id: 'alg', name: 'Algebra I', teacher: 'Abir Abielmona', room: 'Rm 2808', color: '#2563EB', slot: 1, icon: 'calc', pct: 94 },
    { id: 'eng', name: 'English 7', teacher: 'Brittany Dawson', room: 'Rm 2709', color: '#059669', slot: 2, icon: 'book', pct: 88 },
    { id: 'inv', name: 'Inventions & Innovations', teacher: 'Lewis Griffin', room: 'Rm 1503', color: '#D97706', slot: 3, icon: 'bulb', pct: 97 },
    { id: 'sci', name: 'ADV Physical Science', teacher: 'Jack Clark', room: 'Rm 2702', color: '#7C3AED', slot: 4, icon: 'flask', pct: 91 },
    { id: 'soc', name: 'SS7/Economics ACC', teacher: 'Karen Haluska', room: 'Rm 2703', color: '#DC2626', slot: 5, icon: 'globe', pct: 85 },
    { id: 'art', name: 'Art 7', teacher: 'Steven Cogbill', room: 'Rm 1510', color: '#DB2777', slot: 6, icon: 'brush', pct: 98 },
    { id: 'spa', name: 'Foundations of Spanish Part A', teacher: 'Chelsea Easter', room: 'Rm 1507', color: '#0891B2', slot: 7, icon: 'chat', pct: 79 },
    { id: 'pe', name: 'Health/PE 7', teacher: 'Carolyn Ludwigson', room: 'Gym', color: '#65A30D', slot: 8, icon: 'heart', pct: 96 }
  ];
  const ADVISORY = { id: 'adv', name: 'Advisory', teacher: 'Kyle Flanders', room: 'Rm 2706', color: '#8C8C8C', icon: 'users' };
  const cls = id => CLASSES.find(c => c.id === id) || (id === 'adv' ? ADVISORY : null);

  // Bell schedule (minutes after midnight). Slot 1 = periods 1/5, etc.
  const BELL = [
    { key: 'arr', label: 'Arrival / Drop Off', s: 485, e: 515 },
    { key: 'adv', label: 'Advisory', s: 515, e: 545 },
    { key: 's1', slot: 1, label: 'Periods 1/5', s: 549, e: 624 },
    { key: 's2', slot: 2, label: 'Periods 2/6', s: 628, e: 703 },
    { key: 's3', slot: 3, label: 'Periods 3/7', s: 707, e: 832, note: 'Includes 25-minute lunch and 15-minute Cougar Pause' },
    { key: 's4', slot: 4, label: 'Periods 4/8', s: 836, e: 915 }
  ];
  const SCHOOL_START = 485, SCHOOL_END = 915;

  // Assignments. due = school-day offset from today.
  const A = (id, c, title, due, status, score) => ({ id, cls: c, title, due: iso(addSchoolDays(today, due)), status, score });
  const ASSIGNMENTS = [
    A('a1', 'alg', 'Unit 3 Quiz — Linear Equations', -14, 'graded', 96),
    A('a2', 'alg', 'Homework 4.2', -9, 'graded', 100),
    A('a3', 'alg', 'Chapter 3 Test', -7, 'graded', 91),
    A('a4', 'alg', 'Unit 4 Practice Set', -5, 'missing'),
    A('a5', 'alg', 'Unit 4 Test', 5, 'todo'),
    A('e1', 'eng', 'Narrative Draft', -16, 'graded', 90),
    A('e2', 'eng', 'Vocabulary Set 8', -10, 'graded', 86),
    A('e3', 'eng', 'Reading Response 5', -6, 'graded', 88),
    A('e4', 'eng', 'Argument Essay Outline', 2, 'todo'),
    A('i1', 'inv', 'Prototype Sketch', -15, 'graded', 100),
    A('i2', 'inv', 'Design Journal 3', -9, 'graded', 95),
    A('i3', 'inv', 'Materials Plan', -4, 'graded', 96),
    A('i4', 'inv', 'Prototype Demo', 6, 'todo'),
    A('p1', 'sci', 'Motion Lab Report', -13, 'graded', 93),
    A('p2', 'sci', 'Forces Quiz', -8, 'graded', 88),
    A('p3', 'sci', 'Energy Homework', -3, 'graded', 92),
    A('p4', 'sci', 'Science Benchmark', 8, 'todo'),
    A('s1', 'soc', 'Market Map', -14, 'graded', 90),
    A('s2', 'soc', 'Unit 2 Quiz', -9, 'graded', 84),
    A('s3', 'soc', 'Needs vs. Wants Sort', -6, 'graded', 82),
    A('s4', 'soc', 'Supply and Demand Worksheet', -3, 'missing'),
    A('s5', 'soc', 'Economics Vocabulary Quiz', 3, 'todo'),
    A('r1', 'art', 'Color Wheel', -15, 'graded', 100),
    A('r2', 'art', 'Texture Study', -9, 'graded', 97),
    A('r3', 'art', 'Sketchbook Check 2', -4, 'graded', 96),
    A('r4', 'art', 'Linoleum Print Draft', 4, 'todo'),
    A('n1', 'spa', 'Vocabulary Quiz 3', -12, 'graded', 74),
    A('n2', 'spa', 'Los Colores Project', -8, 'graded', 85),
    A('n3', 'spa', 'Listening Check 2', -5, 'graded', 78),
    A('n4', 'spa', 'Vocabulary Quiz Makeup', -2, 'missing'),
    A('n5', 'spa', 'Oral Check-in', 7, 'todo'),
    A('h1', 'pe', 'Fitness Log', -13, 'graded', 98),
    A('h2', 'pe', 'Health Unit Quiz', -7, 'graded', 94),
    A('h3', 'pe', 'Skills Check', -3, 'graded', 96)
  ];

  // Grading queue for Abir Abielmona (Algebra I). Joey's own submission joins it from the student view.
  const Q = (id, student, title, due) => ({ id, student, title, due: iso(addSchoolDays(today, due)), cls: 'alg' });
  const QUEUE = [
    Q('q1', 'Maya Thompson', 'Unit 3 Quiz Corrections', -6),
    Q('q2', 'Owen Patel', 'Homework 4.3', -4),
    Q('q3', 'Priya Raman', 'Linear Graphs Worksheet', -3),
    Q('q4', 'Lucas Ferreira', 'Chapter 3 Test Retake Form', -2),
    Q('q5', 'Hannah Cole', 'Homework 4.1', -8)
  ];

  const TEACHER_DAY = {
    1: [{ slot: 1, name: 'Algebra I', room: 'Rm 2808', n: 28 }, { slot: 2, name: 'Algebra I', room: 'Rm 2808', n: 26 },
        { slot: 3, name: 'Algebra I', room: 'Rm 2808', n: 27 }, { slot: 4, name: 'Planning', room: 'Rm 2808', n: null }],
    2: [{ slot: 1, name: 'Algebra I', room: 'Rm 2808', n: 25 }, { slot: 2, name: 'Algebra I', room: 'Rm 2808', n: 29 },
        { slot: 3, name: 'Planning', room: 'Rm 2808', n: null }, { slot: 4, name: 'Algebra I', room: 'Rm 2808', n: 27 }]
  };

  const ANNOUNCEMENTS = [
    { id: 'n1', tag: 'Teacher', author: 'Abir Abielmona', title: 'Unit 4 test is next Wednesday',
      body: 'The Unit 4 test covers systems of equations. A study guide is in the class folder, and I will hold a review session during advisory on Tuesday.', aud: 'students', at: ago(190) },
    { id: 'n2', tag: 'Henrico', author: 'Central Office', title: 'Winter weather and school closings',
      body: 'Families will receive a call, text and email alert before 6 AM if schools close or open late. Please keep your contact information up to date.', aud: 'everyone', at: at(1, 16, 5) },
    { id: 'n3', tag: 'Teacher', author: 'Brittany Dawson', title: 'Argument essay outline',
      body: 'Outlines are due Friday. A template is posted in the English 7 folder, and you may bring a draft to class for feedback.', aud: 'students', at: at(2, 14, 20) },
    { id: 'n4', tag: 'School', author: 'Dr. Elizabeth P. Terrier', title: 'Half-day dismissal reminder',
      body: 'On half days, dismissal is at 12:10 PM. Buses run their regular half-day routes, and after-school activities are cancelled.', aud: 'everyone', at: at(3, 9, 40) },
    { id: 'n5', tag: 'Teacher', author: 'Karen Haluska', title: 'Economics vocabulary quiz',
      body: 'The vocabulary quiz covers the terms from Unit 3. Flashcards are linked in the class folder.', aud: 'students', at: at(4, 13, 10) }
  ];

  const MESSAGES = [
    { id: 'm1', from: 'Abir Abielmona', tag: 'Teacher', cls: 'alg', subject: 'Unit 4 Practice Set', unread: true, flagged: true,
      thread: [{ who: 'them', at: ago(55), text: 'Joey, I do not have your Unit 4 practice set yet.\n\nPlease turn it in when you can, and let me know if you need help with any of the problems. I am in room 2808 before school and during advisory on Tuesday.' }] },
    { id: 'm2', from: 'Henrico Schools', tag: 'Henrico', cls: null, subject: 'Winter weather and school closings', unread: true, flagged: false,
      thread: [{ who: 'them', at: at(1, 16, 5), text: 'Families will receive an alert before 6 AM if schools close or open late.\n\nPlease make sure your contact information is current in the family portal.' }] },
    { id: 'm3', from: 'Chelsea Easter', tag: 'Teacher', cls: 'spa', subject: 'Vocabulary quiz makeup', unread: true, flagged: false,
      thread: [{ who: 'them', at: at(1, 11, 30), text: 'You can retake the vocabulary quiz during advisory this week.\n\nStop by room 1507 and I will have a copy ready for you.' }] },
    { id: 'm4', from: 'Brittany Dawson', tag: 'Teacher', cls: 'eng', subject: 'Argument essay outline', unread: false, flagged: false,
      thread: [{ who: 'them', at: at(2, 14, 20), text: 'Your outline is due Friday, and I added a template to the folder.\n\nBring a draft to class if you would like feedback first.' }] },
    { id: 'm5', from: 'Kyle Flanders', tag: 'Teacher', cls: 'adv', subject: 'Advisory check-in', unread: false, flagged: false,
      thread: [{ who: 'them', at: at(4, 8, 50), text: 'Thanks for coming to advisory prepared this week.\n\nLet me know if there is anything you would like to talk about before winter break.' }] },
    { id: 'm6', from: 'Karen Haluska', tag: 'Teacher', cls: 'soc', subject: 'Supply and demand worksheet', unread: false, flagged: false,
      thread: [{ who: 'them', at: at(6, 15, 0), text: 'The supply and demand worksheet is still open in the gradebook.\n\nYou may turn it in at the start of class any day this week.' }] }
  ];

  // Calendar events: type = event | half | test. Offsets are school days from today.
  const EV = (id, off, title, type, time) => ({ id, date: iso(addSchoolDays(today, off)), title, type, time: time || '' });
  const EVENTS = [
    EV('c1', -3, 'Spirit Day', 'event', ''),
    EV('c2', 2, 'Winter Concert', 'event', '6:30 pm'),
    EV('c3', 5, 'Algebra Unit Test', 'test', '9:09 am'),
    EV('c4', 7, 'Half day', 'half', '12:10 pm'),
    EV('c5', 8, 'Science Benchmark', 'test', '10:28 am'),
    EV('c6', 12, 'Family Night', 'event', '6:00 pm'),
    EV('c7', 15, 'Half day', 'half', '12:10 pm')
  ];
  const EVENT_TYPES = { event: { label: 'Event', color: '#00408F' }, half: { label: 'Half day', color: '#D97706' }, test: { label: 'Testing', color: '#7C3AED' } };

  const FORMS = [
    { id: 'f1', cls: 'soc', title: 'Makeup work plan — SS7/Economics ACC', item: 's4' },
    { id: 'f2', cls: 'spa', title: 'Makeup work plan — Foundations of Spanish Part A', item: 'n4' }
  ];

  const COURSES = {
    required: [
      { id: 'math8', name: 'Math 8', credits: 1, seats: 14, cap: 28, desc: 'Grade-level math with a focus on linear functions, geometry and data.' },
      { id: 'geo', name: 'Geometry', credits: 1, seats: 4, cap: 24, desc: 'High-school credit course on proofs, congruence, similarity and measurement.' }
    ],
    electives: [
      { id: 'band', name: 'Concert Band', credits: 0.5, seats: 11, cap: 40, desc: 'Ensemble practice and performances for beginning and returning players.' },
      { id: 'robo', name: 'Robotics', credits: 0.5, seats: 3, cap: 22, desc: 'Design, build and program small robots, then test them in team challenges.' },
      { id: 'photo', name: 'Digital Photography', credits: 0.5, seats: 16, cap: 24, desc: 'Composition, lighting and editing, finished with a small portfolio.' },
      { id: 'cook', name: 'Foods and Nutrition', credits: 0.5, seats: 9, cap: 20, desc: 'Basic kitchen skills, food safety and planning balanced meals.' }
    ]
  };

  const COUNSELOR = {
    followups: [
      { id: 'f1', student: 'Dylan Ortiz', grade: 7, reason: 'Three missing assignments in two classes', date: iso(addSchoolDays(today, -2)), status: 'Open' },
      { id: 'f2', student: 'Hannah Cho', grade: 8, reason: 'Course change request for next semester', date: iso(addSchoolDays(today, -1)), status: 'Scheduled' },
      { id: 'f3', student: 'Marcus Bell', grade: 6, reason: 'Check-in after extended absence', date: iso(addSchoolDays(today, 1)), status: 'Scheduled' },
      { id: 'f4', student: 'Priya Raman', grade: 7, reason: 'Study skills support', date: iso(addSchoolDays(today, 2)), status: 'Open' },
      { id: 'f5', student: 'Eli Navarro', grade: 8, reason: 'Schedule conflict between electives', date: iso(addSchoolDays(today, -4)), status: 'Open' }
    ],
    meetings: [
      { time: '9:15 AM', student: 'Dylan Ortiz', topic: 'Missing work plan' },
      { time: '10:40 AM', student: 'Hannah Cho', topic: 'Course change request' },
      { time: '1:05 PM', student: 'Eli Navarro', topic: 'Elective schedule conflict' }
    ],
    referrals: [
      { id: 'r1', student: 'Marcus Bell', from: 'Karen Haluska', reason: 'Attendance concern', date: iso(addSchoolDays(today, -3)) },
      { id: 'r2', student: 'Olivia Grant', from: 'Lewis Griffin', reason: 'Peer conflict in class', date: iso(addSchoolDays(today, -2)) },
      { id: 'r3', student: 'Noah Brooks', from: 'Jack Clark', reason: 'Academic support request', date: iso(addSchoolDays(today, -1)) }
    ]
  };

  const ATTENDANCE = [95.1, 94.6, 95.8, 96.2, 95.4, 94.1, 93.9, 95.7, 96.0, 95.3];
  const attDates = (() => { const out = []; let d = addSchoolDays(today, -1); for (let i = 0; i < 10; i++) { out.unshift(iso(d)); d = addSchoolDays(d, -1); } return out; })();
  const HC_ENROLMENT = 842;
  const SCHOOLS = [
    { name: 'Hungary Creek Middle', level: 'Middle', enrol: HC_ENROLMENT, att: ATTENDANCE[ATTENDANCE.length - 1] },
    { name: 'Maple Grove Elementary', level: 'Elementary', enrol: 512, att: 95.9 },
    { name: 'Ridgeview Middle', level: 'Middle', enrol: 905, att: 94.8 },
    { name: 'Oakfield High', level: 'High', enrol: 1486, att: 93.7 },
    { name: 'Stonebrook Elementary', level: 'Elementary', enrol: 468, att: 96.4 },
    { name: 'Westmark High', level: 'High', enrol: 1377, att: 94.2 }
  ];

  const ROLES = {
    student: { label: 'Student', person: 'Joey Natale', sub: 'Grade 7', initials: 'JN' },
    parent: { label: 'Parent', person: 'Tina Natale', sub: 'Parent of Joey Natale', initials: 'TN' },
    teacher: { label: 'Teacher', person: 'Abir Abielmona', sub: 'Algebra I', initials: 'AA' },
    counselor: { label: 'Counselor', person: 'Ms. Carter', sub: 'School counselor', initials: 'MC' },
    admin: { label: 'Principal', person: 'Dr. Elizabeth P. Terrier', sub: 'Principal', initials: 'ET' },
    central: { label: 'Central Office', person: 'Dr. Reyes', sub: 'Director of Student Services', initials: 'DR' }
  };

  return { today, iso, parse, isWk, addDays, addSchoolDays, schoolDay, ago, SCHOOL, CLASSES, ADVISORY, cls, BELL, SCHOOL_START, SCHOOL_END,
    ASSIGNMENTS, QUEUE, TEACHER_DAY, ANNOUNCEMENTS, MESSAGES, EVENTS, EVENT_TYPES, FORMS, COURSES, COUNSELOR, ATTENDANCE, attDates, SCHOOLS, ROLES };
})();
