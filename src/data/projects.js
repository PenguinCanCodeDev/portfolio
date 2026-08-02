export const projects = [
  {
    id: 1,
    name: 'Pancreatic Cancer Detection',
    tag: '★ Case study 01 · Pancreatic Cancer Detection',
    title: 'Detecting pancreatic cancer from CT scans, with zero false negatives',
    lead: "A deep-learning classifier that analyzes CT scan images for signs of pancreatic cancer, built with MobileNetV2 transfer learning and deployed as a live diagnostic tool. My final-year BSc Computer Science project.",
    band: [
      { n: '94.66%', l: 'accuracy on held-out test set' },
      { n: '1.00', l: 'AUC score' },
      { n: '0', l: 'false negatives' },
    ],
    columns: [
      {
        title: 'The Challenge',
        items: [
          "Pancreatic cancer is one of the hardest cancers to catch early. Most screening tools miss it until it's too late.",
          'A missed cancer (false negative) is far more costly than a false alarm, so accuracy alone was never the real target.',
        ],
      },
      {
        title: 'The Approach',
        items: [
          'Preprocessed and normalized CT scan images for a MobileNetV2 backbone pretrained on ImageNet.',
          'Fine-tuned a custom classification head, then evaluated with accuracy, AUC, and confusion-matrix analysis, explicitly optimizing for zero false negatives.',
          'Deployed the trained model through a Streamlit app for real-time inference on uploaded scans.',
        ],
      },
      {
        title: 'The Result',
        items: [
          '94.66% accuracy and a perfect 1.00 AUC on the held-out test set.',
          'Zero false negatives. The model never missed a positive case in testing.',
          'A working diagnostic tool, not just a notebook: upload a scan, get a prediction and confidence score.',
        ],
      },
    ],
    projectLink: 'https://github.com/PenguinCanCodeDev/pancreatic-cancer-prediction',
  },
  {
    id: 2,
    name: 'Waddle',
    tag: '★ Case study 02 · Waddle',
    title: 'Peer-to-peer file sharing that needs no internet at all',
    lead: 'A React Native app that lets two devices pair directly over the local network by IP address, then chat and share unlimited files and folders, with no server or internet connection required.',
    images: [
      { src: '/proof/waddle/phone_ui.png', caption: 'Chats: devices paired by local IP' },
      { src: '/proof/waddle/pc_ui.png', caption: 'Desktop client' },
    ],
    columns: [
      {
        title: 'The Challenge',
        items: [
          'Most sharing apps assume you have internet, a bad assumption on campus wifi, in the field, or anywhere connectivity is spotty.',
        ],
      },
      {
        title: 'The Approach',
        items: [
          'Built device-to-device pairing over the local network using a direct IP connection.',
          'React Native + Expo for a single codebase across Android, iOS, and web, with a dark, chat-first UI.',
        ],
      },
      {
        title: 'The Result',
        items: [
          'Real-time chat and unlimited file/folder transfer with zero backend dependency.',
          'Works entirely offline as long as two devices share a network.',
        ],
      },
    ],
    projectLink: 'https://waddle-pcc.vercel.app/',
  },
  {
    id: 3,
    name: 'AptenByte',
    tag: '★ Case study 03 · AptenByte',
    title: "An AI-assisted keyboard, with a fallback chain that doesn't go down",
    lead: 'A custom Android keyboard with AI-powered tone rewriting and smart replies, built so that if one AI provider fails, the next one silently takes over.',
    band: [
      { n: '27', l: 'AI requests served' },
      { n: '17', l: 'APK downloads' },
      { n: '6', l: 'signed-in users' },
    ],
    images: [
      { src: '/proof/aptenbyte/keyboard_layout.png', caption: 'Keyboard layout' },
      { src: '/proof/aptenbyte/keyboard_answer.png', caption: 'AI-assisted reply' },
      { src: '/proof/aptenbyte/stats.png', caption: 'Real usage stats' },
    ],
    columns: [
      {
        title: 'The Challenge',
        items: ['A keyboard app that depends on one AI provider is one outage away from being useless mid-sentence.'],
      },
      {
        title: 'The Approach',
        items: [
          'Built a multi-provider AI fallback chain (Gemini first, then OpenRouter, then Nvidia), invisible to the user.',
          'Shipped tone rewriting and smart-reply features directly inside the keyboard, not a separate app.',
        ],
      },
      {
        title: 'The Result',
        items: [
          '27 real AI requests served and counting, still in early beta.',
          "A resilience pattern (multi-provider fallback) that's held up in production, not just in theory.",
        ],
      },
    ],
    projectLink: 'https://aptenbyte.vercel.app/dashboard',
  },
  {
    id: 4,
    name: 'BIU Hall of Fame',
    tag: '★ Case study 04 · BIU Hall of Fame',
    title: 'A digital legacy archive for my own university',
    lead: "A platform that captures and archives the achievements of Benson Idahosa University's founders, staff, alumni, and students: nominate, review, and induct, all in one system.",
    band: [
      { n: '8', l: 'honorees archived' },
      { n: '3', l: 'profile types: student, staff, alumni' },
    ],
    images: [
      { src: '/proof/hall-of-fame/front_page.png', caption: 'The gallery: 8 honorees, filterable by class and department' },
      { src: '/proof/hall-of-fame/my_own.png', caption: 'My own induction: Founder, Class of 2026' },
    ],
    columns: [
      {
        title: 'The Challenge',
        items: ["A university's institutional history usually lives nowhere permanent, with no single record of who built what."],
      },
      {
        title: 'The Approach',
        items: [
          'Django + DRF backend with segmented profiles for Students, Staff, and Alumni.',
          'Built a full nomination workflow (Pending → Approved → Rejected) so the archive grows through real submissions.',
          'Cloudinary for media, filterable by class year and department.',
        ],
      },
      {
        title: 'The Result',
        items: [
          '8 honorees archived so far, including my own entry, inducted as a Founder.',
          'A real, running system the university can keep adding to.',
        ],
      },
    ],
    projectLink: 'https://biu-hall-of-fame.vercel.app/',
  },
  {
    id: 5,
    name: 'Vouch',
    tag: '★ Case study 05 · Vouch',
    title: "A movie recommendation app with one rule: no ratings, no reviews",
    lead: "You either vouch for a title or you don't. Everyone gets a Top Tier, capped at 15, for the picks they'd defend to anyone. Discover ranks titles by weighted crowd vouches, not star averages.",
    band: [
      { n: '32', l: 'users' },
      { n: '19%', l: 'keep a public shelf' },
      { n: '15', l: 'Top Tier cap per user' },
    ],
    images: [
      { src: '/proof/vouch/vouch.png', caption: 'Discover' },
      { src: '/proof/vouch/vouch_stats.png', caption: 'Real admin stats' },
    ],
    columns: [
      {
        title: 'The Challenge',
        items: ["Star ratings are noisy and low-effort. They say almost nothing about whether you'd actually recommend something."],
      },
      {
        title: 'The Approach',
        items: [
          'Replaced ratings with a binary vouch, plus a hard-capped Top Tier of 15 titles per person to force real curation.',
          'Next.js + Supabase for auth/Postgres, TMDB for all film/series data with a minimal local cache.',
        ],
      },
      {
        title: 'The Result',
        items: [
          'A working Discover feed ranked by weighted crowd vouches (Top Tier picks count 3x).',
          '32 real users, with almost 1 in 5 choosing to make their shelf public.',
        ],
      },
    ],
    projectLink: 'https://vouch-beta-lovat.vercel.app/',
  },
  {
    id: 6,
    name: 'QuantumGPA',
    tag: '★ Case study 06 · QuantumGPA',
    title: 'Turning GPA anxiety into a number you can actually plan around',
    lead: 'A GPA tracking and simulation platform for university students: What-If projections, department rankings, and risk alerts before exams happen, not after.',
    band: [
      { n: '203', l: 'registered users' },
      { n: '50+', l: 'departments supported' },
    ],
    images: [
      { src: '/proof/quantumgpa/UI.png', caption: 'Dashboard' },
      { src: '/proof/quantumgpa/users_stats.png', caption: 'Real admin stats' },
      { src: '/proof/quantumgpa/departments.png', caption: 'Departments' },
    ],
    columns: [
      {
        title: 'The Challenge',
        items: ['Students usually find out their GPA is at risk after grades are released, too late to do anything about it.'],
      },
      {
        title: 'The Approach',
        items: [
          'Built a What-If simulator that projects CGPA changes from hypothetical grades before exams.',
          'Added department rankings, risk monitoring, a past-questions bank, and curriculum configuration per department.',
          'Django + Supabase + Postgres, with a payments layer for premium features.',
        ],
      },
      {
        title: 'The Result',
        items: [
          '203 registered users tracking real GPAs across 50+ departments.',
          'A genuine planning tool, not just a calculator.',
        ],
      },
    ],
    projectLink: 'https://quantum-gpa.vercel.app/',
  },
  {
    id: 7,
    name: 'QR Penguin',
    tag: '★ Case study 07 · QR Penguin',
    title: 'QR-code attendance, without the paperwork',
    lead: 'A QR/barcode-based attendance system for universities: students scan in per course, lecturers get a live dashboard of who showed up.',
    band: [
      { n: '891', l: 'total registered students' },
      { n: '16,000+', l: 'attendance records logged' },
    ],
    images: [
      { src: '/proof/qrpenguin/screenshot-1.png' },
      { src: '/proof/qrpenguin/screenshot-2.png' },
    ],
    columns: [
      {
        title: 'The Challenge',
        items: ['Manual attendance sheets are slow, easy to fake, and a pain for lecturers to tally.'],
      },
      {
        title: 'The Approach',
        items: [
          'Django backend generating and validating per-session QR codes.',
          'Built a Lecturer Dashboard for live, per-course attendance visibility, and a student view tracking attendance percentage by course.',
        ],
      },
      {
        title: 'The Result',
        items: [
          '891 students registered, with over 16,000 attendance records logged across multiple courses.',
          'A real, working attendance system, actively used, not a prototype.',
        ],
      },
    ],
    projectLink: 'https://qrpenguin.site/',
  },
  {
    id: 8,
    name: 'Freelancai',
    tag: '★ Case study 08 · Freelancai',
    title: 'A task marketplace, built with Rhema, for students to monetize skills',
    lead: 'A Django-powered marketplace where students post and take on paid tasks (web dev, design, writing, and more), with real-time chat per task and Paystack payments built in.',
    images: [
      { src: '/proof/freelancai/landing_page.png', caption: 'Landing page' },
      { src: '/proof/freelancai/ui.png', caption: 'Discover Tasks' },
    ],
    columns: [
      {
        title: 'The Challenge',
        items: ["Freelance platforms built for global markets don't fit how students locally get paid, or the small tasks they're actually looking for."],
      },
      {
        title: 'The Approach',
        items: [
          'Built task browsing/posting with category filters, real-time per-task chat via Django Channels, and Paystack for local payments.',
          'Co-built with Rhema. I focused on the backend and real-time layer.',
        ],
      },
      {
        title: 'The Result',
        items: [
          'A fully working marketplace: profiles, ratings, notifications, and payments all wired up.',
          'Still in beta and pre-launch, so no traffic numbers to report yet, just a real, working product.',
        ],
      },
    ],
    projectLink: 'https://freelancai.vercel.app/',
  },
  {
    id: 9,
    name: 'LSC / L300',
    tag: '★ Case study 09 · LSC / L300',
    title: "The app my university's leadership program actually adopted",
    lead: "A companion app for Benson Idahosa University's Leadership 300 (L300) program, keeping every \"L300 Champion\" updated on sessions and announcements. I was team lead and part of the backend development team.",
    images: [
      { src: '/proof/lsc-l300/flyer.png', caption: 'Launch flyer' },
      { src: '/proof/lsc-l300/updates.png', caption: 'Updates feed' },
    ],
    columns: [
      {
        title: 'The Challenge',
        items: ["A leadership program running through a whole academic year needs a reliable way to reach every participant. Group chats and flyers don't scale."],
      },
      {
        title: 'The Approach',
        items: [
          'Led the team\'s direction and contributed to the backend: session updates, notifications, and an in-app messaging system.',
          "Designed to be the one place L300 Champions check for what's coming up.",
        ],
      },
      {
        title: 'The Result',
        items: [
          'Adopted by faculty for the 2026/2027 program cohort, a real institution choosing to run on software I helped lead.',
          'Ready to ship for the 2026/2027 academic session.',
        ],
      },
    ],
  },
];
