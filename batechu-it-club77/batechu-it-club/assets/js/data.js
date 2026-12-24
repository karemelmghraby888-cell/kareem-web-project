/* ==========================================================
   data.js — sample content (bilingual EN / AR)
   Edit freely: names, dates and numbers are sample data.
   ========================================================== */
window.BA_DATA = {
  club: {
    en: 'BATechU IT Club',
    ar: 'نادي تكنولوجيا المعلومات - برج العرب التكنولوجية',
  },

  events: [
    {
      id: 'web-bootcamp', cat: 'workshop', date: '2027-01-10T10:00', time: '10:00 – 13:00', img: 'campus-tower.jpg',
      seats: 60, taken: 41,
      title: { en: 'Web Dev Bootcamp: HTML, CSS & JS from Zero', ar: 'معسكر تطوير الويب: HTML و CSS و JS من الصفر' },
      loc: { en: 'Lecture Halls Building (A)', ar: 'مبنى الفصول والمدرجات (A)' },
      speaker: { en: 'Karim El Maghraby', ar: 'كريم المغربي' },
      desc: {
        en: 'Three hours, one real website. You will learn semantic HTML, modern CSS layouts (Grid & Flexbox) and the JavaScript you need to make a page feel alive. Bring a laptop — no experience required.',
        ar: 'ثلاث ساعات وموقع حقيقي في الآخر. هتتعلم HTML بشكل صح، وتصميم الصفحات بـ Grid و Flexbox، وجافاسكربت اللي بتخلّي الصفحة حيّة. هات اللابتوب بس — مش لازم خبرة قبل كده.',
      },
      agenda: [
        { t: '10:00', en: 'Welcome & dev-environment setup', ar: 'ترحيب وتجهيز بيئة العمل' },
        { t: '10:30', en: 'Semantic HTML & responsive CSS', ar: 'HTML منظّم وتصميم متجاوب بـ CSS' },
        { t: '11:45', en: 'JavaScript: DOM, events, forms', ar: 'جافاسكربت: الـ DOM والأحداث والفورمز' },
        { t: '12:30', en: 'Mini-project demo & Q&A', ar: 'عرض مشروع صغير وأسئلة' },
      ],
    },
    {
      id: 'packet-tracer-night', cat: 'workshop', date: '2027-01-17T17:00', time: '17:00 – 20:00', img: 'lecture-halls.jpg',
      seats: 40, taken: 28,
      title: { en: 'Packet Tracer Night: Build a Campus Network', ar: 'ليلة Packet Tracer: ابنِ شبكة جامعة كاملة' },
      loc: { en: 'Networking Lab', ar: 'معمل الشبكات' },
      speaker: { en: 'IT Club Team', ar: 'فريق نادي IT' },
      desc: {
        en: 'VLANs, routing and DHCP in one evening. We design a small campus topology from scratch, break it on purpose, and fix it together.',
        ar: 'VLANs وRouting وDHCP في ليلة واحدة. هنصمم شبكة جامعة صغيرة من الصفر، ونكسرها بقصد، ونصلحها سوا.',
      },
      agenda: [
        { t: '17:00', en: 'Topology planning & IP addressing', ar: 'تخطيط الشبكة وتوزيع الـ IP' },
        { t: '18:00', en: 'VLANs, trunks & inter-VLAN routing', ar: 'VLANs وTrunks وRouting بين الشبكات' },
        { t: '19:15', en: 'Troubleshooting challenge', ar: 'تحدّي إصلاح الأعطال' },
      ],
    },
    {
      id: 'cyber-talk', cat: 'talk', date: '2027-01-24T12:00', time: '12:00 – 13:30', img: 'campus-garden.jpg',
      seats: 120, taken: 77,
      title: { en: 'Hack Before They Do: Cyber-Safety for Students', ar: 'اخترق نفسك قبل ما يخترقوك: الأمن السيبراني للطلبة' },
      loc: { en: 'Main Auditorium', ar: 'المدرج الرئيسي' },
      speaker: { en: 'IT Club Team', ar: 'فريق نادي IT' },
      desc: {
        en: 'Live demos of phishing, weak passwords and public Wi-Fi traps — and the simple habits that stop them. Practical, funny, and a little scary.',
        ar: 'عروض حيّة للتصيّد الاحتيالي وكلمات السر الضعيفة وفخاخ الواي فاي العام — وإزاي بعادات بسيطة توقفها. عملي وطريف وفيه شوية رعب.',
      },
      agenda: [
        { t: '12:00', en: 'How attackers think', ar: 'إزاي المخترق بيفكّر' },
        { t: '12:40', en: 'Live phishing demo', ar: 'عرض حيّ للتصيّد' },
        { t: '13:10', en: 'Your 10-minute security checklist', ar: 'قائمة الأمان في 10 دقايق' },
      ],
    },
    {
      id: 'signbridge-talk', cat: 'talk', date: '2027-02-14T13:00', time: '13:00 – 14:30', img: 'campus-bloom.jpg',
      seats: 100, taken: 63,
      title: { en: 'SignBridge: From Idea to Prototype', ar: 'SignBridge: من الفكرة للنموذج الأولي' },
      loc: { en: 'Main Auditorium', ar: 'المدرج الرئيسي' },
      speaker: { en: 'Graduation Project Team', ar: 'فريق مشروع التخرج' },
      desc: {
        en: 'The team behind the smart system that turns sign language into outputs everyone can understand shares how they built it, what failed, and what they would do differently.',
        ar: 'فريق النظام الذكي اللي بيحوّل لغة الإشارة لمخرجات يفهمها الجميع بيحكي إزاي بنوه، وإيه اللي فشل، وإيه اللي كانوا هيعملوه مختلف.',
      },
      agenda: [
        { t: '13:00', en: 'The problem & the idea', ar: 'المشكلة والفكرة' },
        { t: '13:30', en: 'Architecture & live demo', ar: 'المعمارية وعرض مباشر' },
        { t: '14:10', en: 'Lessons learned & Q&A', ar: 'الدروس المستفادة وأسئلة' },
      ],
    },
    {
      id: 'git-github', cat: 'workshop', date: '2027-02-21T11:00', time: '11:00 – 13:00', img: 'campus-garden.jpg',
      seats: 50, taken: 22,
      title: { en: 'Git & GitHub for Teams', ar: 'Git و GitHub للشغل الجماعي' },
      loc: { en: 'Lab 3, Building B', ar: 'معمل 3 - مبنى B' },
      speaker: { en: 'IT Club Team', ar: 'فريق نادي IT' },
      desc: {
        en: 'Branches, pull requests and merge conflicts without tears. Perfect before your next team project.',
        ar: 'الفروع والـ Pull Requests وحل التعارضات من غير دموع. مناسب جدًا قبل مشروع الفريق الجاي.',
      },
      agenda: [
        { t: '11:00', en: 'Commits, branches & remotes', ar: 'Commits وفروع وريموت' },
        { t: '11:45', en: 'Pull requests & code review', ar: 'Pull Requests ومراجعة الكود' },
        { t: '12:30', en: 'Fix a merge conflict together', ar: 'نحل تعارض سوا' },
      ],
    },
    {
      id: 'hack-24', cat: 'competition', date: '2027-03-05T09:00', time: '24 hours', img: 'campus-tower.jpg',
      seats: 80, taken: 52,
      title: { en: 'BATechU Hack 24h', ar: 'هاكاثون BATechU لمدة 24 ساعة' },
      loc: { en: 'Lecture Halls Building (A)', ar: 'مبنى الفصول والمدرجات (A)' },
      speaker: { en: 'Club Board', ar: 'مجلس النادي' },
      desc: {
        en: 'Teams of up to 5 build a working prototype in 24 hours around the theme “Tech for Everyone”. Mentors, snacks, and prizes included.',
        ar: 'فرق لحد 5 أفراد تبني نموذجًا شغّالًا في 24 ساعة حوالين فكرة «تكنولوجيا للجميع». فيه مرشدين وسناكس وجوايز.',
      },
      agenda: [
        { t: '09:00', en: 'Kick-off & team formation', ar: 'الانطلاق وتكوين الفرق' },
        { t: '12:00', en: 'Hacking begins', ar: 'بداية البرمجة' },
        { t: '09:00+1', en: 'Demos & judging', ar: 'العروض والتحكيم' },
      ],
    },
    {
      id: 'ctf-night', cat: 'competition', date: '2027-03-20T16:00', time: '16:00 – 22:00', img: 'lecture-halls.jpg',
      seats: 50, taken: 19,
      title: { en: 'Capture The Flag Night', ar: 'ليلة Capture The Flag' },
      loc: { en: 'Networking Lab', ar: 'معمل الشبكات' },
      speaker: { en: 'IT Club Team', ar: 'فريق نادي IT' },
      desc: {
        en: 'Six hours of puzzles in web, crypto and forensics. Beginners welcome — we have a track just for you.',
        ar: 'ست ساعات ألغاز في الويب والتشفير والتحليل الجنائي. المبتدئين مرحّب بيهم — عندنا مسار مخصوص ليهم.',
      },
      agenda: [
        { t: '16:00', en: 'Rules & warm-up', ar: 'القواعد والإحماء' },
        { t: '16:30', en: 'Main round', ar: 'الجولة الرئيسية' },
        { t: '21:30', en: 'Scoreboard & write-ups', ar: 'النتائج وشرح الحلول' },
      ],
    },
    {
      id: 'open-day', cat: 'social', date: '2026-11-02T11:00', time: '11:00 – 15:00', img: 'campus-bloom.jpg',
      seats: 200, taken: 164,
      title: { en: 'Club Open Day', ar: 'اليوم المفتوح للنادي' },
      loc: { en: 'Campus Garden', ar: 'حديقة الجامعة' },
      speaker: { en: 'Club Board', ar: 'مجلس النادي' },
      desc: {
        en: 'Our biggest welcome event: booths, mini-demos and a lot of new faces.',
        ar: 'أكبر فعالية ترحيب عندنا: أركان ومعروضات صغيرة ووجوه جديدة كتير.',
      },
      agenda: [
        { t: '11:00', en: 'Booths open', ar: 'افتتاح الأركان' },
        { t: '13:00', en: 'Mini-demos', ar: 'عروض سريعة' },
      ],
    },
    {
      id: 'linux-fest', cat: 'workshop', date: '2026-11-20T10:00', time: '10:00 – 14:00', img: 'campus-garden.jpg',
      seats: 45, taken: 45,
      title: { en: 'Linux Install Fest', ar: 'مهرجان تثبيت لينكس' },
      loc: { en: 'Lab 2, Building B', ar: 'معمل 2 - مبنى B' },
      speaker: { en: 'IT Club Team', ar: 'فريق نادي IT' },
      desc: {
        en: 'Dual-boot, virtual machines and the first ten commands. It rained all day — nobody left.',
        ar: 'Dual-boot وأجهزة افتراضية وأول عشر أوامر. المطرة نزلت طول اليوم — ومفيش حد مشي.',
      },
      agenda: [
        { t: '10:00', en: 'Pick a distro', ar: 'اختيار التوزيعة' },
        { t: '11:00', en: 'Install & first boot', ar: 'التثبيت وأول تشغيل' },
      ],
    },
  ],

  members: [
    { id: 'karim', group: 'board', img: 'karim-campus.jpg', pos: '53% 47%', zoom: 3.2, level: 2,
      name: { en: 'Karim El Maghraby', ar: 'كريم المغربي' }, role: { en: 'Founder & Web Lead', ar: 'المؤسس ورئيس فريق الويب' },
      skills: [['HTML & CSS', 95], ['JavaScript', 88], ['Networking', 80]],
      bio: { en: 'IT student who loves turning ideas into working systems — from websites to smart assistive tech. Leads the web workshops.', ar: 'طالب IT بيحب يحوّل الأفكار لأنظمة شغّالة — من مواقع ويب لتقنيات مساعدة ذكية. بيقود ورش الويب.' },
      links: { github: '#', linkedin: '#', email: 'mailto:club@batechu.edu.eg' } }
  ],

  news: [
    {
      id: 'signbridge-press', cat: 'achievement', date: '2026-08-15', img: 'it-engineer.jpg', pos: '50% 6%',
      title: { en: 'Our Graduation Project Makes the News', ar: 'مشروع تخرجنا في الصحافة' },
      excerpt: {
        en: 'Al-Masry Al-Aan covered the smart system built by IT students to close the communication gap for deaf and mute people.',
        ar: 'المصري الآن غطّى النظام الذكي اللي بناه طلاب IT لسد الفجوة الاتصالية مع الصم والبكم.',
      },
      body: {
        en: [
          'Students of the Information Technology department at Borg El Arab Technological University presented an integrated smart system that aims to remove the communication barrier between deaf and mute people and the rest of society — in real time.',
          'The idea is to convert sign language into outputs that everyone can understand, without needing a human interpreter, giving users more independence in daily life.',
          'The story was published by Al-Masry Al-Aan on 15 August 2026. We are proud of the team, and we will share the technical story at an open talk this February.',
        ],
        ar: [
          'قدّم طلاب قسم تكنولوجيا المعلومات بجامعة برج العرب التكنولوجية نظامًا ذكيًا ومدمجًا يهدف لإلغاء الفجوة الاتصالية بين ذوي الهمم من الصم والبكم وباقي أفراد المجتمع في الوقت الفعلي.',
          'الفكرة تقوم على تحويل لغة الإشارة لمخرجات مفهومة للجميع من غير الحاجة لمترجم بشري، وده بيدّي المستخدم استقلالية أكبر في حياته اليومية.',
          'الخبر نشرته جريدة المصري الآن يوم 15 أغسطس 2026. فخورين بالفريق، وهنحكي القصة التقنية في ندوة مفتوحة في فبراير.',
        ],
      },
      link: 'https://www.almsryalaan.com/74151',
    },
    {
      id: 'open-day-recap', cat: 'club', date: '2026-11-03', img: 'campus-garden.jpg', pos: '50% 60%',
      title: { en: 'Open Day: 120 New Members Joined', ar: 'اليوم المفتوح: انضم 120 عضو جديد' },
      excerpt: { en: 'Booths, demos and a garden full of curious students — here is how Open Day went.', ar: 'أركان وعروض وحديقة مليانة طلبة فضوليين — ده اللي حصل في اليوم المفتوح.' },
      body: {
        en: ['The campus garden turned into a mini tech fair. Each team ran a booth: web, networks, security, AI and design.', 'More than 120 students signed up on the spot. The next step is the Web Dev Bootcamp in January — seats are limited.'],
        ar: ['حديقة الجامعة اتحوّلت لمعرض تقني صغير. كل فريق كان عنده ركن: ويب وشبكات وأمن وذكاء اصطناعي وتصميم.', 'أكتر من 120 طالب سجّلوا في نفس اليوم. الخطوة الجاية معسكر الويب في يناير — والأماكن محدودة.'],
      },
    },
    {
      id: 'linux-fest-rain', cat: 'event', date: '2026-11-21', img: 'campus-bloom.jpg', pos: '50% 70%',
      title: { en: 'Rain Didn’t Stop the Linux Install Fest', ar: 'المطرة ماوقفتش مهرجان لينكس' },
      excerpt: { en: 'A rainy Friday, 45 laptops and a lot of penguins.', ar: 'يوم جمعة ممطر و45 لابتوب وبطاريق كتير.' },
      body: {
        en: ['The weather was grey, the lab was warm. Forty-five students installed their first Linux distribution.', 'Thanks to the network team for the patience — and the USB sticks.'],
        ar: ['الجو كان رمادي والمعمل دافي. خمسة وأربعين طالب ثبّتوا أول توزيعة لينكس ليهم.', 'شكرًا لفريق الشبكات على الصبر — وعلى الفلاشات.'],
      },
    },
    {
      id: 'bootcamp-open', cat: 'event', date: '2026-12-14', img: 'campus-tower.jpg', pos: '50% 40%',
      title: { en: 'Web Dev Bootcamp: Registration Is Open', ar: 'معسكر الويب: التسجيل مفتوح' },
      excerpt: { en: '60 seats, zero experience needed, one real website at the end.', ar: '60 مكان، من غير خبرة، وموقع حقيقي في الآخر.' },
      body: {
        en: ['Registration for the January bootcamp is now open. We will build a responsive website in one morning.', 'Use the registration page and you will get a digital ticket you can add to your calendar.'],
        ar: ['التسجيل لمعسكر يناير بدأ. هنبني موقع متجاوب في صباح واحد.', 'سجّل من صفحة التسجيل وهتاخد تذكرة رقمية تضيفها لتقويمك.'],
      },
    },
    {
      id: 'hack24-teams', cat: 'event', date: '2026-12-18', img: 'lecture-halls.jpg', pos: '50% 50%',
      title: { en: 'Hack 24h: Start Forming Your Team', ar: 'هاكاثون 24 ساعة: ابدأ كوّن فريقك' },
      excerpt: { en: 'Teams of up to five. No team? We will match you.', ar: 'فرق لحد خمسة. معندكش فريق؟ هنوفّقك مع ناس.' },
      body: {
        en: ['The theme is “Tech for Everyone”. Think accessibility, education, and campus life.', 'Mentors from the board will be around all night. Snacks are on us.'],
        ar: ['الفكرة العامة «تكنولوجيا للجميع». فكّر في إتاحة الوصول والتعليم وحياة الجامعة.', 'مرشدين من المجلس معاكم طول الليل. والسناكس علينا.'],
      },
    },
    {
      id: 'ctf-tips', cat: 'tips', date: '2026-12-10', img: 'campus-garden.jpg', pos: '50% 20%',
      title: { en: '5 Habits Before Your First CTF', ar: '5 عادات قبل أول CTF ليك' },
      excerpt: { en: 'Short, practical advice from our security team.', ar: 'نصايح قصيرة وعملية من فريق الأمن.' },
      body: {
        en: ['1) Learn Linux basics. 2) Read write-ups. 3) Take notes as you go. 4) Work in a team. 5) Never give up after the first failed flag.', 'Our CTF Night in March has a beginner track — a perfect place to try these habits.'],
        ar: ['1) اتعلم أساسيات لينكس. 2) اقرأ شروحات الحلول. 3) دوّن ملاحظاتك. 4) اشتغل مع فريق. 5) ماتستسلمش بعد أول Flag فاشل.', 'ليلة CTF في مارس فيها مسار للمبتدئين — مكان ممتاز تجرّب فيه العادات دي.'],
      },
    },
    {
      id: 'club-portal-live', cat: 'club', date: '2026-12-20', img: 'campus-tower.jpg', pos: '50% 20%',
      title: { en: 'Meet the New Club Portal', ar: 'قابل بوابة النادي الجديدة' },
      excerpt: { en: 'Events, members, projects and registration — in two languages.', ar: 'فعاليات وأعضاء ومشاريع وتسجيل — بلغتين.' },
      body: {
        en: ['You are looking at it. Built with plain HTML, CSS and JavaScript, bilingual, responsive and fast.', 'Found a bug? Use the contact page and tell us.'],
        ar: ['أنت بتشوفها دلوقتي. معمولة بـ HTML و CSS و JavaScript صافي، بلغتين، متجاوبة وسريعة.', 'لقيت مشكلة؟ ابعتلنا من صفحة التواصل.'],
      },
    },
  ],

  projects: [
    { id: 'signbridge', cat: 'ai', status: 'featured', year: 2026, img: 'signbridge-poster.jpg', pos: '50% 22%',
      video: 'assets/video/signbridge-demo.mp4', videoPoster: 'signbridge-video-poster.jpg',
      photos: [
        { src: 'signbridge-poster.jpg', cap: { en: 'Presenting SignBridge next to the project poster', ar: 'عرض مشروع SignBridge بجانب بانر المشروع' } },
        { src: 'signbridge-device.jpg', cap: { en: 'The SignBridge device: screen, camera and speaker unit', ar: 'جهاز SignBridge: الشاشة والكاميرا ووحدة الصوت' } },
        { src: 'signbridge-team.jpg', cap: { en: 'Graduation day with the project team', ar: 'يوم التخرج مع فريق المشروع' } },
        { src: 'signbridge-press-1.jpg', cap: { en: 'Al-Masry Al-Aan publishes the story', ar: 'المصري الآن تنشر الخبر' } },
        { src: 'signbridge-press-3.jpg', cap: { en: 'The article on the Al-Masry Al-Aan website', ar: 'الخبر على موقع المصري الآن' } },
      ],
      stamp: { en: 'Graduation Project · First Year IT · 2026', ar: 'مشروع التخرج · سنة أولى IT · 2026' },
      stack: ['Python', 'OpenCV', 'Machine Learning', 'Embedded'], team: ['karim'],
      title: { en: 'SignBridge', ar: 'SignBridge' },
      desc: { en: 'A smart integrated system that turns sign language into outputs everyone understands, in real time, without a human interpreter. Featured in the press in August 2026.', ar: 'نظام ذكي ومدمج بيحوّل لغة الإشارة لمخرجات يفهمها الجميع في الوقت الفعلي من غير مترجم بشري. اتنشر عنه في الصحافة أغسطس 2026.' } },
    { id: 'club-portal', cat: 'web', status: 'live', year: 2026, img: 'campus-tower.jpg', pos: '50% 30%',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Firebase'], team: ['karim'],
      title: { en: 'Club Portal', ar: 'بوابة النادي' },
      desc: { en: 'This website: bilingual, responsive, with live search, validated forms and optional Firebase storage.', ar: 'الموقع ده: بلغتين، متجاوب، فيه بحث لحظي وفورمز متحقق منها وتخزين Firebase اختياري.' } },
    { id: 'campus-net', cat: 'network', status: 'prototype', year: 2026, img: 'lecture-halls.jpg', pos: '50% 40%',
      stack: ['Cisco Packet Tracer', 'VLAN', 'OSPF', 'DHCP'], team: [],
      title: { en: 'Campus Network Lab', ar: 'معمل شبكة الجامعة' },
      desc: { en: 'A full campus topology with VLANs per building, OSPF routing and a DMZ — used as teaching material.', ar: 'تصميم شبكة جامعة كاملة بـ VLAN لكل مبنى وتوجيه OSPF وDMZ — بيُستخدم كمادة تعليمية.' } },
    { id: 'qr-attendance', cat: 'web', status: 'wip', year: 2027, img: 'campus-bloom.jpg', pos: '50% 60%',
      stack: ['JavaScript', 'QR Code', 'Firebase'], team: [],
      title: { en: 'QR Attendance', ar: 'حضور بالـ QR' },
      desc: { en: 'Scan a code at the door and your attendance is logged instantly. Replaces paper lists at club events.', ar: 'امسح الكود عند الباب وحضورك يتسجّل فورًا. بيحلّ محل كشوف الورق في فعاليات النادي.' } },
    { id: 'ctf-lab', cat: 'security', status: 'wip', year: 2027, img: 'campus-garden.jpg', pos: '50% 30%',
      stack: ['Docker', 'Linux', 'Web Security'], team: [],
      title: { en: 'CTF Practice Range', ar: 'ساحة تدريب CTF' },
      desc: { en: 'A safe, self-hosted playground full of intentionally vulnerable apps for training.', ar: 'ساحة آمنة على سيرفر النادي مليانة تطبيقات فيها ثغرات متعمّدة للتدريب.' } },
    { id: 'study-hub', cat: 'ai', status: 'prototype', year: 2026, img: 'karim-campus.jpg', pos: '50% 25%',
      stack: ['Python', 'NLP', 'Flask'], team: [],
      title: { en: 'Study Hub Assistant', ar: 'مساعد الدراسة' },
      desc: { en: 'Summarises lecture notes and generates quiz questions from them.', ar: 'بيلخّص ملاحظات المحاضرات ويولّد أسئلة اختبار منها.' } },
  ],

  gallery: [
    { src: 'campus-tower.jpg', cat: 'buildings', cap: { en: 'The academic tower after the rain', ar: 'برج المباني الدراسية بعد المطر' } },
    { src: 'lecture-halls.jpg', cat: 'buildings', cap: { en: 'Lecture halls & auditoriums', ar: 'الفصول التعليمية والمدرجات' } },
    { src: 'campus-garden.jpg', cat: 'campus', cap: { en: 'Garden path beside the mosque', ar: 'ممر الحديقة بجوار المسجد' } },
    { src: 'campus-bloom.jpg', cat: 'campus', cap: { en: 'Bougainvillea under a clearing sky', ar: 'زهور الجهنمية تحت سماء بتصفى' } },
    { src: 'karim-campus.jpg', cat: 'people', cap: { en: 'Club founder on campus', ar: 'مؤسس النادي في الجامعة' } },
    { src: 'it-engineer.jpg', cat: 'people', cap: { en: 'The IT engineer in the server room', ar: 'مهندس IT في غرفة السيرفرات' } },
  ],

  timeline: [
    { d: { en: 'Sep 2025', ar: 'سبتمبر 2025' }, en: 'First meet-up: five students, one projector', ar: 'أول لقاء: خمس طلاب وبروجيكتور واحد' },
    { d: { en: 'Nov 2025', ar: 'نوفمبر 2025' }, en: 'Club officially registered with Student Affairs', ar: 'تسجيل النادي رسميًا في رعاية الشباب' },
    { d: { en: 'Feb 2026', ar: 'فبراير 2026' }, en: 'First Web Bootcamp — 60 attendees', ar: 'أول معسكر ويب — 60 حاضر' },
    { d: { en: 'Aug 2026', ar: 'أغسطس 2026' }, en: 'SignBridge graduation project featured in Al-Masry Al-Aan', ar: 'مشروع SignBridge في جريدة المصري الآن' },
    { d: { en: 'Nov 2026', ar: 'نوفمبر 2026' }, en: 'Open Day: 120 new members', ar: 'اليوم المفتوح: 120 عضو جديد' },
    { d: { en: 'Mar 2027', ar: 'مارس 2027' }, en: 'BATechU Hack 24h (planned)', ar: 'هاكاثون BATechU (مخطط)' },
  ],

  faqs: [
    { q: { en: 'Who can join the club?', ar: 'مين يقدر ينضم للنادي؟' }, a: { en: 'Any student of the university, from any department and level. No experience required.', ar: 'أي طالب في الجامعة من أي قسم وأي فرقة. مش لازم خبرة.' } },
    { q: { en: 'Is it free?', ar: 'هل الاشتراك مجاني؟' }, a: { en: 'Yes. All workshops and talks are free for students.', ar: 'أيوه. كل الورش والندوات مجانية للطلبة.' } },
    { q: { en: 'Do I need my own laptop?', ar: 'لازم أجيب لابتوب؟' }, a: { en: 'For workshops it is recommended. If you do not have one, tell us in the registration form and we will pair you with a teammate.', ar: 'في الورش يُفضّل. لو معندكش، قولنا في فورم التسجيل وهنحطك مع زميل.' } },
    { q: { en: 'How do I get my ticket?', ar: 'إزاي أستلم التذكرة؟' }, a: { en: 'After you register, a digital ticket appears on screen. You can also find it later under “My registrations”.', ar: 'بعد التسجيل بتظهر تذكرة رقمية على الشاشة، وتلاقيها بعدين في «تسجيلاتي».' } },
    { q: { en: 'Can I propose a workshop?', ar: 'ينفع أقترح ورشة؟' }, a: { en: 'Absolutely. Send us the idea through the contact form.', ar: 'طبعًا. ابعتلنا الفكرة من فورم التواصل.' } },
  ],

  tech: ['HTML5', 'CSS3', 'JavaScript', 'Firebase', 'Vue.js', 'React', 'Node.js', 'Python', 'Git', 'Linux', 'Docker', 'Cisco', 'TCP/IP', 'Wireshark', 'Figma', 'OpenCV'],

  catLabels: {
    workshop: { en: 'Workshop', ar: 'ورشة' }, talk: { en: 'Talk', ar: 'ندوة' }, competition: { en: 'Competition', ar: 'مسابقة' }, social: { en: 'Social', ar: 'لقاء' },
    achievement: { en: 'Achievement', ar: 'إنجاز' }, club: { en: 'Club', ar: 'النادي' }, event: { en: 'Event', ar: 'فعالية' }, tips: { en: 'Tips', ar: 'نصائح' },
    ai: { en: 'AI', ar: 'ذكاء اصطناعي' }, web: { en: 'Web', ar: 'ويب' }, network: { en: 'Networks', ar: 'شبكات' }, security: { en: 'Security', ar: 'أمن' },
    campus: { en: 'Campus', ar: 'الحرم الجامعي' }, buildings: { en: 'Buildings', ar: 'المباني' }, people: { en: 'People', ar: 'الأشخاص' }, press: { en: 'Press', ar: 'الصحافة' },
    board: { en: 'Board', ar: 'المجلس' }, tech: { en: 'Tech teams', ar: 'الفرق التقنية' }, creative: { en: 'Creative', ar: 'الإبداع' },
    featured: { en: 'Featured in press', ar: 'في الصحافة' }, live: { en: 'Live', ar: 'يعمل' }, prototype: { en: 'Prototype', ar: 'نموذج أولي' }, wip: { en: 'In progress', ar: 'قيد التنفيذ' },
  },
};
