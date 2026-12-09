/* Hungary Creek Middle School: demo content. Dates are offsets from today so the demo always looks current. */
window.HC = {
  school: {
    name: 'Hungary Creek Middle School', short: 'Hungary Creek', address: '4909 Francistown Road, Glen Allen, VA 23060',
    mascot: 'Cougars', motto: 'All Paws Together — Leaping to New Heights.', hours: '8:35 AM–3:15 PM', halfDay: '12:10 PM',
    principal: 'Dr. Elizabeth P. Terrier'
  },

  /* Bell schedule, in minutes after midnight. Day 1 = periods 1–4, Day 2 = periods 5–8. */
  bell: {
    arrival: [485, 515],              /* 8:05–8:35 AM */
    advisory: [515, 545],             /* 8:35–9:05 AM */
    slots: [[549, 624], [628, 703], [707, 832], [836, 915]],   /* 9:09–10:24, 10:28–11:43, 11:47–1:52, 1:56–3:15 */
    notes: { 3: 'Includes a 25-minute lunch and a 15-minute Cougar Pause' }
  },

  people: {
    Student: { name: 'Joey Natale', line: 'Grade 7' },
    Teacher: { name: 'Abir Abielmona', line: 'Algebra I' },
    Counselor: { name: 'Rebecca Carter', line: 'School counselor' },
    Admin: { name: 'Dr. Elizabeth P. Terrier', line: 'Principal' },
    'Central Office': { name: 'Daniel Whitfield', line: 'District office', title: 'Director of Secondary Schools' },
    Parent: { name: 'Tina Natale', line: 'Parent of Joey Natale' }
  },

  /* Eight classes. day + slot give the period (day 1 = periods 1–4, day 2 = periods 5–8). */
  classes: [
    { k: 'alg', name: 'Algebra I',                     teacher: 'Abir Abielmona',    room: 'Rm 2808', day: 1, slot: 1, color: '#2563EB', icon: 'calc',     pct: 91 },
    { k: 'eng', name: 'English 7',                     teacher: 'Brittany Dawson',   room: 'Rm 2709', day: 1, slot: 2, color: '#059669', icon: 'book',     pct: 87 },
    { k: 'inv', name: 'Inventions & Innovations',      teacher: 'Lewis Griffin',     room: 'Rm 1503', day: 1, slot: 3, color: '#D97706', icon: 'bulb',     pct: 95 },
    { k: 'sci', name: 'ADV Physical Science',          teacher: 'Jack Clark',        room: 'Rm 2702', day: 1, slot: 4, color: '#7C3AED', icon: 'flask',    pct: 89 },
    { k: 'soc', name: 'SS7/Economics ACC',             teacher: 'Karen Haluska',     room: 'Rm 2703', day: 2, slot: 1, color: '#DC2626', icon: 'globe',    pct: 93 },
    { k: 'art', name: 'Art 7',                         teacher: 'Steven Cogbill',    room: 'Rm 1510', day: 2, slot: 2, color: '#DB2777', icon: 'palette',  pct: 98 },
    { k: 'spa', name: 'Foundations of Spanish Part A', teacher: 'Chelsea Easter',    room: 'Rm 1507', day: 2, slot: 3, color: '#0891B2', icon: 'chat',     pct: 90 },
    { k: 'pe',  name: 'Health/PE 7',                   teacher: 'Carolyn Ludwigson', room: 'Gym',     day: 2, slot: 4, color: '#65A30D', icon: 'dumbbell', pct: 96 }
  ],
  advisory: { name: 'Advisory', teacher: 'Kyle Flanders', room: 'Rm 2706' },

  /* Work that was due and is not turned in. off = days from today (negative = overdue). */
  missing: [
    { id: 'm1', cls: 'alg', title: 'Solving multi-step equations worksheet', off: -4 },
    { id: 'm2', cls: 'eng', title: 'Personal narrative — essay draft', off: -1 },
    { id: 'm3', cls: 'sci', title: 'Forces & motion recap', off: -1 }
  ],
  dueSoon: [
    { id: 'd1', cls: 'inv', title: 'Prototype sketch + materials list', off: 1 },
    { id: 'd2', cls: 'spa', title: 'Vocabulary quiz: school & family', off: 2 },
    { id: 'd3', cls: 'soc', title: 'Supply & demand reading notes', off: 3 },
    { id: 'd4', cls: 'alg', title: 'Graphing lines practice set', off: 6 },
    { id: 'd5', cls: 'eng', title: 'Reading log, chapters 4–5', off: 6 },
    { id: 'd6', cls: 'art', title: 'Value scale drawing', off: 7 },
    { id: 'd7', cls: 'sci', title: 'Forces lab write-up', off: 7 }
  ],
  /* Recent graded work per class: [title, days ago, score] */
  graded: {
    alg: [['Quiz 4 — Linear equations', 6, '18 / 20'], ['Practice set, page 118', 9, '10 / 10'], ['Unit 3 test', 14, '44 / 50']],
    eng: [['Vocabulary quiz', 5, '17 / 20'], ['Reading response, chapter 3', 8, '9 / 10'], ['Narrative outline', 12, '8 / 10']],
    inv: [['Design brief', 6, '19 / 20'], ['Materials test report', 11, '48 / 50']],
    sci: [['Motion graphs quiz', 7, '17 / 20'], ['Lab: friction and surfaces', 12, '23 / 25']],
    soc: [['Market simulation reflection', 6, '19 / 20'], ['Scarcity and choice quiz', 10, '27 / 30']],
    art: [['Contour drawing', 7, '25 / 25'], ['Sketchbook check', 13, '24 / 25']],
    spa: [['Greetings dialogue', 5, '18 / 20'], ['Numbers 1–100 quiz', 11, '27 / 30']],
    pe:  [['Fitness log, week 3', 6, '10 / 10'], ['Skills check: passing', 13, '19 / 20']]
  },

  /* Newest first is decided by h (hours ago). */
  announcements: [
    { id: 'a1', source: 'Teacher',          author: 'Abir Abielmona',                 title: 'Bring a calculator Thursday',        body: 'We will practice graphing on Thursday. Please bring a calculator to Rm 2808.', h: 3 },
    { id: 'a2', source: 'Henrico district', author: 'Henrico County Public Schools',  title: 'Winter weather plan reminder',       body: 'Families can find the winter weather plan and the list of possible schedule changes on the district website.', h: 20 },
    { id: 'a3', source: 'Teacher',          author: 'Chelsea Easter',                 title: 'Vocabulary quiz study guide',        body: 'The study guide for the school and family vocabulary quiz is posted. Practice with a partner.', h: 26 },
    { id: 'a4', source: 'Teacher',          author: 'Lewis Griffin',                  title: 'Prototype day supplies',             body: 'Extra cardboard, tape and string will be available in Rm 1503 for prototype day.', h: 30 },
    { id: 'a5', source: 'School',           author: 'Front office',                   title: 'Early dismissal forms due Friday',   body: 'Please return signed early dismissal forms to your advisory teacher by Friday. Half-day dismissal is 12:10 PM.', h: 48 },
    { id: 'a6', source: 'Teacher',          author: 'Karen Haluska',                  title: 'Economics reading notes',            body: 'Bring your supply and demand reading notes on Friday. We will use them in class discussion.', h: 52 },
    { id: 'a7', source: 'Henrico district', author: 'Henrico County Public Schools',  title: 'Transportation updates',             body: 'Updated bus route information for the winter session is posted on the district transportation page.', h: 72 },
    { id: 'a8', source: 'School',           author: 'Front office',                   title: 'Lost and found clean-out',           body: 'Unclaimed jackets and water bottles will be donated at the end of the week.', h: 96 }
  ],

  /* School calendar. Absolute dates: [year, month (1–12), day]. Nothing is scheduled during winter break. */
  events: [
    { id: 'e1', title: 'Book fair',                         date: [2026, 12, 3],  type: 'event' },
    { id: 'e2', title: 'Spirit day',                        date: [2026, 12, 9],  type: 'event' },
    { id: 'e3', title: 'Winter concert rehearsal',          date: [2026, 12, 11], type: 'event' },
    { id: 'e4', title: 'Science fair set-up',               date: [2026, 12, 14], type: 'event' },
    { id: 'e5', title: 'Benchmark — Math',                  date: [2026, 12, 15], type: 'testing' },
    { id: 'e6', title: 'Benchmark — Reading',               date: [2026, 12, 16], type: 'testing' },
    { id: 'e7', title: 'Family night',                      date: [2026, 12, 17], type: 'event' },
    { id: 'e8', title: 'Half day — dismissal 12:10 PM',     date: [2026, 12, 18], type: 'half' },
    { id: 'e9', title: 'Winter break — no school',          date: [2026, 12, 21], type: 'break' },
    { id: 'e10', title: 'Classes resume',                   date: [2027, 1, 4],   type: 'event' },
    { id: 'e11', title: 'Half day — dismissal 12:10 PM',    date: [2027, 1, 20],  type: 'half' }
  ],
  eventTypes: { event: ['Event', '#00408F'], half: ['Half day', '#D97706'], testing: ['Testing', '#7C3AED'], break: ['No school', '#8A8A8A'] },

  /* Student inbox and sent. h = hours ago. */
  inbox: [
    { id: 'i1', from: 'Brittany Dawson', cls: 'eng', subject: 'Personal narrative draft', unread: true,  h: 2,
      preview: 'I have not received your draft yet. Send it when you can.',
      body: ['Hi Joey,', 'I have not received your personal narrative draft yet. Send it when you can and we will look at the ending together before the final version is due.', 'Brittany'] },
    { id: 'i2', from: 'Lewis Griffin', cls: 'inv', subject: 'Prototype day', unread: true, h: 6,
      preview: 'Bring your sketch and materials list on Wednesday.',
      body: ['Hi Joey,', 'Prototype day is Wednesday. Bring your sketch and your materials list. Extra cardboard, tape and string will be in Rm 1503.', 'Lewis'] },
    { id: 'i3', from: 'Abir Abielmona', cls: 'alg', subject: 'Worksheet question', unread: false, h: 30,
      preview: 'Try isolating the variable on the left first.',
      body: ['Hi Joey,', 'Good question about problem 9. Try isolating the variable on the left first, then check your answer by substituting it back in.', 'Abir'] },
    { id: 'i4', from: 'Kyle Flanders', cls: null, subject: 'Advisory check-in', unread: false, h: 54,
      preview: 'Stop by Rm 2706 this week to plan your course sign-up.',
      body: ['Hi Joey,', 'Stop by Rm 2706 this week and we can plan your course sign-up together. Bring any questions about next year.', 'Kyle'] },
    { id: 'i5', from: 'Steven Cogbill', cls: 'art', subject: 'Sketchbook check', unread: false, h: 78,
      preview: 'Your sketchbook is complete. Nice work on the contour drawings.',
      body: ['Hi Joey,', 'Your sketchbook is complete for this unit. Nice work on the contour drawings. Keep going with the shading practice.', 'Steven'] }
  ],
  sent: [
    { id: 's1', to: 'Abir Abielmona', cls: 'alg', subject: 'Question about problem 9', h: 32,
      preview: 'I am stuck on problem 9 of the worksheet. Can you help?',
      body: ['Hi,', 'I am stuck on problem 9 of the worksheet. Can you help?', 'Joey'] },
    { id: 's2', to: 'Brittany Dawson', cls: 'eng', subject: 'Essay draft extension', h: 50,
      preview: 'Could I have until tomorrow to finish my essay draft?',
      body: ['Hi,', 'Could I have until tomorrow to finish my essay draft?', 'Joey'] }
  ],

  /* Teacher persona: Algebra I sections. Student counts per period. */
  teacherSections: { 1: [24, 26, 22, 25], 2: [23, 25, 24, 22] },
  queue: [
    { id: 'q1', who: 'Maya Thompson', title: 'Order of operations practice, page 96', off: -4 },
    { id: 'q2', who: 'Ethan Park',    title: 'Graphing lines quiz corrections',       off: -4 },
    { id: 'q3', who: 'Sofia Ramirez', title: 'Slope-intercept practice, page 118',    off: -1 },
    { id: 'q4', who: 'Jaylen Brooks', title: 'Unit 4 vocabulary cards',               off: -4 }
  ],

  /* Counselor persona. */
  followups: [
    { id: 'f1', who: 'Maya Thompson', grade: 7, reason: 'Attendance check-in after four absences', off: 1, status: 'Open' },
    { id: 'f2', who: 'Ethan Park',    grade: 8, reason: 'Grades check-in after the progress report', off: 2, status: 'Open' },
    { id: 'f3', who: 'Sofia Ramirez', grade: 7, reason: 'Schedule change request', off: 0, status: 'In progress' },
    { id: 'f4', who: 'Lucas Bennett', grade: 8, reason: 'Course sign-up conference', off: 3, status: 'Open' },
    { id: 'f5', who: 'Priya Nair',    grade: 7, reason: 'Check-in after returning from absence', off: 4, status: 'Open' },
    { id: 'f6', who: 'Jaylen Brooks', grade: 8, reason: 'Math tutoring plan', off: 6, status: 'In progress' }
  ],
  meetings: [
    { id: 'mt1', who: 'Sofia Ramirez', topic: 'Schedule change request', at: 570 },
    { id: 'mt2', who: 'Ethan Park',    topic: 'Grades check-in',         at: 660 },
    { id: 'mt3', who: 'Maya Thompson', topic: 'Attendance check-in',     at: 795 },
    { id: 'mt4', who: 'Lucas Bennett', topic: 'Course sign-up conference', at: 840 }
  ],
  referrals: [
    { id: 'r1', who: 'Jaylen Brooks', what: 'Math tutoring referral',  from: 'Abir Abielmona', status: 'Open' },
    { id: 'r2', who: 'Ethan Park',    what: 'Advanced math review',    from: 'Abir Abielmona', status: 'Scheduled' },
    { id: 'r3', who: 'Priya Nair',    what: 'Study skills support',    from: 'Lewis Griffin',  status: 'Open' }
  ],

  /* Admin and Central Office. */
  attendance: [94.9, 95.6, 96.1, 95.4, 95.8],     /* the five most recent school days, last one is the latest school day */
  byGrade: [{ grade: 6, students: 290, absent: 12 }, { grade: 7, students: 280, absent: 13 }, { grade: 8, students: 272, absent: 10 }],
  missingSchool: 95,
  schools: [
    { name: 'Hungary Creek Middle', type: 'Middle',     students: 842,  att: 95.8, home: true },
    { name: 'Maple Ridge',          type: 'Elementary', students: 531,  att: 96.4 },
    { name: 'Willow Run',           type: 'Elementary', students: 468,  att: 95.9 },
    { name: 'Cedar Hollow',         type: 'Middle',     students: 786,  att: 94.8 },
    { name: 'Stonebridge',          type: 'High',       students: 1412, att: 93.7 },
    { name: 'Riverbend',            type: 'High',       students: 1271, att: 94.2 }
  ],

  /* Next year's course sign-up. left = seats left, of = seats in total. */
  courses: {
    required: [
      { subject: 'English',        opts: [{ id: 'c1', name: 'English 8', credit: 1, icon: 'book', left: 38, of: 90, text: 'Literary analysis, argument writing and research projects built on seventh-grade skills.' }] },
      { subject: 'Math',           opts: [{ id: 'c2', name: 'Math 8', credit: 1, icon: 'calc', left: 22, of: 75, text: 'Linear functions, geometry basics and data analysis at a steady, supported pace.' },
                                         { id: 'c3', name: 'Geometry', credit: 1, icon: 'calc', left: 9, of: 30, text: 'Proof, transformations and measurement for students ready after Algebra I.' }] },
      { subject: 'Science',        opts: [{ id: 'c4', name: 'Science 8', credit: 1, icon: 'flask', left: 31, of: 90, text: 'Earth systems, energy and chemistry through labs and design challenges.' }] },
      { subject: 'Social studies', opts: [{ id: 'c5', name: 'Civics & Economics', credit: 1, icon: 'globe', left: 27, of: 90, text: 'How government works, how markets work and how citizens take part.' }] }
    ],
    electives: [
      { id: 'x1', name: 'Art 8',            credit: 0.5, icon: 'palette',  left: 6,  of: 24, text: 'Drawing, painting and sculpture with a portfolio of finished pieces.' },
      { id: 'x2', name: 'Band',             credit: 1,   icon: 'music',    left: 14, of: 60, text: 'Ensemble playing, concert performances and music reading.' },
      { id: 'x3', name: 'Spanish Part B',   credit: 1,   icon: 'chat',     left: 11, of: 28, text: 'Continues Part A: conversation, reading short texts and culture.' },
      { id: 'x4', name: 'Computer Science', credit: 0.5, icon: 'code',     left: 3,  of: 26, text: 'Intro programming, logic and building small interactive projects.' },
      { id: 'x5', name: 'Health/PE 8',      credit: 0.5, icon: 'dumbbell', left: 25, of: 60, text: 'Fitness, team sports and everyday health habits.' },
      { id: 'x6', name: 'Journalism',       credit: 0.5, icon: 'news',     left: 12, of: 24, text: 'Reporting, interviewing and producing the school news feed.' }
    ]
  }
};
