export const profile = {
  name: 'Benaissa Ayach',
  age: 20,
  email: 'benaissaayach13@gmail.com',
  github: 'https://github.com/benaissa-ayach',
  linkedin: 'https://www.linkedin.com/in/benaissa-ayach-798659407/',
  cv: 'benaissa-ayach-cv.pdf',
};

export const education = [
  { id: 'fullstack', date: '2026–2027' },
  { id: 'digital', date: '2025–2026' },
  { id: 'university', date: '2024–2025' },
  { id: 'baccalaureate', date: '2024' },
];

export const skillGroups = [
  {
    id: 'frontend',
    skills: [
      { id: 'html', label: 'HTML5' },
      { id: 'css', label: 'CSS3' },
      { id: 'javascript', label: 'JavaScript' },
      { id: 'react', label: 'React.js' },
      { id: 'redux', label: 'Redux' },
      { id: 'responsive', label: 'Responsive Web Design' },
    ],
  },
  {
    id: 'backend',
    skills: [
      { id: 'php', label: 'PHP' },
      { id: 'laravel', label: 'Laravel' },
      { id: 'oop', label: 'Object-Oriented Programming (OOP)' },
    ],
  },
  {
    id: 'database',
    skills: [
      { id: 'mysql', label: 'MySQL' },
      { id: 'sql', label: 'SQL' },
    ],
  },
  { id: 'programming', skills: [{ id: 'python', label: 'Python' }] },
  {
    id: 'tools',
    skills: [
      { id: 'git', label: 'Git' },
      { id: 'github', label: 'GitHub' },
      { id: 'gitbash', label: 'Git Bash' },
      { id: 'vscode', label: 'Visual Studio Code' },
      { id: 'scrum', label: 'Scrum' },
      { id: 'agile', label: 'Agile' },
      { id: 'devops', label: 'DevOps fundamentals' },
      { id: 'rest', label: 'REST API integration' },
    ],
  },
];

export const projects = [
  {
    id: 'skycast',
    technologies: ['React', 'JavaScript', 'CSS', 'REST API'],
    repository: 'https://github.com/benaissa-ayach/skycast-weather-app',
    screenshot: 'skycast-preview.webp',
  },
  {
    id: 'expenses',
    technologies: ['React', 'Redux', 'JavaScript', 'CSS'],
    repository: 'https://github.com/benaissa-ayach/gestion-depenses-redux',
    screenshot: 'expenses-preview.webp',
  },
  { id: 'git', technologies: ['Git', 'GitHub', 'HTML', 'CSS'] },
];

export const softSkills = [
  'teamwork', 'communication', 'problemSolving', 'adaptability',
  'discipline', 'learning', 'timeManagement', 'creativity',
];

export const languages = ['ar', 'fr', 'en'];

export const copy = {
  en: {
    name: profile.name,
    title: 'Junior Full Stack Web Developer',
    status: 'Second-year Digital Development student, specializing in Web Full Stack',
    portrait: 'Professional portrait of Benaissa Ayach',
    loading: 'Loading portfolio',
    nav: {
      home: 'Home', about: 'About', education: 'Education', skills: 'Skills',
      projects: 'Projects', contact: 'Contact', download: 'Download CV',
      menu: 'Toggle navigation menu', language: 'Select language', light: 'Switch to light mode',
      dark: 'Switch to dark mode', skip: 'Skip to main content', navigation: 'Main navigation',
    },
    social: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email' },
    hero: {
      greeting: "Hello, I’m",
      roles: ['Full Stack Web Developer', 'React Developer', 'Digital Development Student', 'Passionate Programmer'],
      description: 'I am a passionate junior Full Stack Web Developer currently studying Digital Development at the Cité des Métiers et des Compétences in Rabat, Morocco. I enjoy building modern, responsive, and user-friendly web applications while continuously improving my technical skills.',
      explore: 'Explore My Projects', download: 'Download My CV', contact: 'Contact Me',
      available: 'Available for internship', scroll: 'Scroll to explore', student: 'Digital Development Student',
    },
    about: {
      eyebrow: 'About', title: 'About Me',
      description: [
        'I am a 20-year-old Digital Development student specializing in Web Full Stack development. Passionate about technology, programming, and innovation, I am developing my skills in frontend and backend technologies.',
        'My goal is to become a professional Full Stack Web Developer capable of creating efficient, secure, and innovative digital solutions. I am motivated, disciplined, curious, and committed to continuous learning.',
      ],
      age: 'Age', ageValue: '20 years old', location: 'Location', focus: 'Focus',
      locationValue: 'Al Brashoua, Morocco', focusValue: 'Full Stack Web Development',
    },
    education: {
      eyebrow: 'Education', title: 'Education',
      description: 'My studies in web development, applied computing, and science.',
      current: 'Currently studying',
      entries: {
        fullstack: { title: 'Digital Development — Web Full Stack (Year 2)', school: 'Cité des Métiers et des Compétences Rabat' },
        digital: { title: 'Digital Development (Year 1)', school: 'Cité des Métiers et des Compétences Rabat' },
        university: { title: 'Applied Computer Science & Cybersecurity (IA) — First Year', school: 'Faculté des Sciences de Rabat' },
        baccalaureate: { title: 'Baccalaureate — Physical Sciences', school: 'Lycée Ahmed Taib Benhima' },
      },
    },
    skills: {
      eyebrow: 'Skills', title: 'Technical Skills',
      description: 'The languages, frameworks, and tools I use in my coursework and projects.',
      groups: { frontend: 'Frontend', backend: 'Backend', database: 'Database', programming: 'Programming', tools: 'Tools and Methodologies' },
      labels: {},
    },
    soft: {
      eyebrow: 'Working with others', title: 'Soft Skills',
      labels: {
        teamwork: 'Teamwork', communication: 'Communication', problemSolving: 'Problem solving',
        adaptability: 'Adaptability', discipline: 'Discipline', learning: 'Continuous learning',
        timeManagement: 'Time management', creativity: 'Creativity',
      },
    },
    projects: {
      eyebrow: 'Selected work', title: 'Projects',
      description: 'Explore my web development and version control projects.',
      all: 'All projects', filter: 'Filter projects by technology', repository: 'GitHub Repository',
      demo: 'Live Demo', preview: 'Project preview', illustrative: 'Illustrative preview',
      entries: {
        skycast: {
          title: 'SkyCast Weather App',
          description: 'A responsive weather app with city search, real-time conditions, and forecasts from the Open-Meteo API.',
          features: ['Real-time weather', 'City search', 'Open-Meteo API', 'Weather forecasts', 'Dark and light modes', 'Responsive interface'],
        },
        expenses: {
          title: 'Gestion des Dépenses',
          description: 'An expense management application built with React and Redux for centralized state management.',
          features: [],
        },
        git: {
          title: 'Git & Version Control',
          description: 'A practical project exploring Git workflows through branches, commits, merges, and conflict resolution.',
          features: [],
        },
      },
    },
    languages: { eyebrow: 'Communication', title: 'Languages', labels: { ar: 'Arabic', fr: 'French', en: 'English' } },
    contact: {
      eyebrow: 'Contact', title: 'Let’s get in touch',
      description: 'I’m open to internship opportunities in full stack web development. Send me a message about a role or a project you’d like to discuss.',
      details: 'Contact information', email: 'Email', location: 'Location', social: 'Find me online',
      form: {
        name: 'Full name', email: 'Email address', subject: 'Subject', message: 'Message',
        send: 'Send Message', sending: 'Sending…', success: 'Your message was sent. Thank you for getting in touch.',
        error: 'Your message could not be sent. Please try again or reach out by email.',
        invalid: 'Check the highlighted fields and try again.', rateLimit: 'Too many messages. Please wait a few minutes and try again.',
        unavailable: 'The contact form is currently unavailable. Please reach out by email.',
        placeholders: { name: 'Your name', email: 'you@example.com', subject: 'How can I help?', message: 'Tell me a little about your opportunity or project…' },
        errors: { name: 'Enter your name.', email: 'Enter a valid email address.', subject: 'Enter a subject.', message: 'Enter a message.' },
      },
    },
    footer: {
      credit: 'Designed & Developed with ❤️ by Benaissa Ayach',
      copyright: '© 2026 Benaissa Ayach. All rights reserved.',
      top: 'Back to top', navigation: 'Footer navigation',
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you requested is unavailable. You can return to the portfolio to keep exploring.',
      home: 'Back to Home',
    },
  },

  fr: {
    name: profile.name,
    title: 'Développeur web full stack junior',
    status: 'Étudiant en deuxième année de développement digital, option Web Full Stack',
    portrait: 'Portrait professionnel de Benaissa Ayach',
    loading: 'Chargement du portfolio',
    nav: {
      home: 'Accueil', about: 'À propos', education: 'Formation', skills: 'Compétences',
      projects: 'Projets', contact: 'Contact', download: 'Télécharger le CV',
      menu: 'Afficher ou masquer le menu', language: 'Choisir la langue', light: 'Passer au mode clair',
      dark: 'Passer au mode sombre', skip: 'Aller au contenu principal', navigation: 'Navigation principale',
    },
    social: { github: 'GitHub', linkedin: 'LinkedIn', email: 'E-mail' },
    hero: {
      greeting: 'Bonjour, je suis',
      roles: ['Développeur web full stack', 'Développeur React', 'Étudiant en développement digital', 'Passionné de programmation'],
      description: 'Je suis développeur web full stack junior et j’étudie le développement digital à la Cité des Métiers et des Compétences à Rabat, au Maroc. J’aime créer des applications web modernes, adaptatives et faciles à utiliser tout en continuant à développer mes compétences techniques.',
      explore: 'Découvrir mes projets', download: 'Télécharger mon CV', contact: 'Me contacter',
      available: 'Disponible pour un stage', scroll: 'Défiler pour découvrir', student: 'Étudiant en développement digital',
    },
    about: {
      eyebrow: 'À propos', title: 'À propos de moi',
      description: [
        'J’ai 20 ans et j’étudie le développement digital, avec une spécialisation en développement web full stack. Passionné par la technologie, la programmation et l’innovation, je développe mes compétences en frontend et backend.',
        'Mon objectif est de devenir développeur web full stack et de créer des solutions numériques efficaces, sécurisées et innovantes. Je suis motivé, discipliné et curieux, et je tiens à continuer à apprendre.',
      ],
      age: 'Âge', ageValue: '20 ans', location: 'Localisation', focus: 'Spécialisation',
      locationValue: 'Al Brashoua, Maroc', focusValue: 'Développement web full stack',
    },
    education: {
      eyebrow: 'Formation', title: 'Parcours scolaire',
      description: 'Mes études en développement web, informatique appliquée et sciences.',
      current: 'En cours',
      entries: {
        fullstack: { title: 'Développement Digital — Option Web Full Stack (2A)', school: 'Cité des Métiers et des Compétences Rabat' },
        digital: { title: 'Développement Digital (1A)', school: 'Cité des Métiers et des Compétences Rabat' },
        university: { title: 'Informatique Appliquée & Cybersécurité (IA) — Première année', school: 'Faculté des Sciences de Rabat' },
        baccalaureate: { title: 'Baccalauréat — Sciences Physiques', school: 'Lycée Ahmed Taib Benhima' },
      },
    },
    skills: {
      eyebrow: 'Compétences', title: 'Compétences techniques',
      description: 'Les langages, frameworks et outils que j’utilise dans mes cours et mes projets.',
      groups: { frontend: 'Frontend', backend: 'Backend', database: 'Bases de données', programming: 'Programmation', tools: 'Outils et méthodes' },
      labels: {
        responsive: 'Design web adaptatif', oop: 'Programmation orientée objet (POO)',
        devops: 'Bases de DevOps', rest: 'Intégration d’API REST',
      },
    },
    soft: {
      eyebrow: 'Collaboration', title: 'Compétences humaines',
      labels: {
        teamwork: 'Travail en équipe', communication: 'Communication', problemSolving: 'Résolution de problèmes',
        adaptability: 'Adaptabilité', discipline: 'Discipline', learning: 'Apprentissage continu',
        timeManagement: 'Gestion du temps', creativity: 'Créativité',
      },
    },
    projects: {
      eyebrow: 'Réalisations', title: 'Projets',
      description: 'Découvrez mes projets de développement web et de gestion de versions.',
      all: 'Tous les projets', filter: 'Filtrer les projets par technologie', repository: 'Dépôt GitHub',
      demo: 'Démo en ligne', preview: 'Aperçu du projet', illustrative: 'Aperçu illustratif',
      entries: {
        skycast: {
          title: 'SkyCast — Application météo',
          description: 'Une application météo adaptative avec recherche par ville, conditions en temps réel et prévisions fournies par l’API Open-Meteo.',
          features: ['Météo en temps réel', 'Recherche par ville', 'API Open-Meteo', 'Prévisions météo', 'Modes sombre et clair', 'Interface adaptative'],
        },
        expenses: {
          title: 'Gestion des Dépenses',
          description: 'Une application de gestion des dépenses réalisée avec React et Redux pour centraliser la gestion de l’état.',
          features: [],
        },
        git: {
          title: 'Git et gestion de versions',
          description: 'Un projet pratique consacré aux flux de travail Git, à la gestion des branches, aux commits, aux fusions et à la résolution des conflits.',
          features: [],
        },
      },
    },
    languages: { eyebrow: 'Communication', title: 'Langues', labels: { ar: 'Arabe', fr: 'Français', en: 'Anglais' } },
    contact: {
      eyebrow: 'Contact', title: 'Échangeons',
      description: 'Je suis disponible pour un stage en développement web full stack. Écrivez-moi pour discuter d’une offre ou d’un projet.',
      details: 'Coordonnées', email: 'E-mail', location: 'Localisation', social: 'Mes liens',
      form: {
        name: 'Nom complet', email: 'Adresse e-mail', subject: 'Objet', message: 'Message',
        send: 'Envoyer le message', sending: 'Envoi en cours…', success: 'Votre message a été envoyé. Merci de m’avoir contacté.',
        error: 'Votre message n’a pas pu être envoyé. Réessayez ou contactez-moi par e-mail.',
        invalid: 'Vérifiez les champs indiqués et réessayez.', rateLimit: 'Trop de messages. Patientez quelques minutes avant de réessayer.',
        unavailable: 'Le formulaire est actuellement indisponible. Contactez-moi par e-mail.',
        placeholders: { name: 'Votre nom', email: 'vous@exemple.fr', subject: 'En quoi puis-je vous aider ?', message: 'Parlez-moi de votre offre ou de votre projet…' },
        errors: { name: 'Saisissez votre nom.', email: 'Saisissez une adresse e-mail valide.', subject: 'Saisissez un objet.', message: 'Saisissez un message.' },
      },
    },
    footer: {
      credit: 'Conçu et développé avec ❤️ par Benaissa Ayach',
      copyright: '© 2026 Benaissa Ayach. Tous droits réservés.',
      top: 'Retour en haut', navigation: 'Navigation de pied de page',
    },
    notFound: {
      title: 'Page introuvable',
      description: 'La page demandée est indisponible. Revenez au portfolio pour poursuivre votre visite.',
      home: 'Retour à l’accueil',
    },
  },

  ar: {
    name: 'بنعيسى عياش',
    title: 'مطوّر ويب متكامل مبتدئ',
    status: 'طالب في السنة الثانية من التطوير الرقمي، تخصص تطوير الويب المتكامل',
    portrait: 'صورة شخصية مهنية لبنعيسى عياش',
    loading: 'جارٍ تحميل الموقع',
    nav: {
      home: 'الرئيسية', about: 'نبذة عني', education: 'التعليم', skills: 'المهارات',
      projects: 'المشاريع', contact: 'التواصل', download: 'تحميل السيرة الذاتية',
      menu: 'إظهار قائمة التنقل أو إخفاؤها', language: 'اختر اللغة', light: 'التبديل إلى الوضع الفاتح',
      dark: 'التبديل إلى الوضع الداكن', skip: 'انتقل إلى المحتوى الرئيسي', navigation: 'التنقل الرئيسي',
    },
    social: { github: 'GitHub', linkedin: 'LinkedIn', email: 'البريد الإلكتروني' },
    hero: {
      greeting: 'مرحبًا، أنا',
      roles: ['مطوّر ويب متكامل', 'مطوّر React', 'طالب في التطوير الرقمي', 'شغوف بالبرمجة'],
      description: 'أنا مطوّر ويب متكامل مبتدئ أدرس التطوير الرقمي في مدينة المهن والكفاءات بالرباط، المغرب. أحب بناء تطبيقات ويب حديثة ومتجاوبة وسهلة الاستخدام، وأعمل باستمرار على تطوير مهاراتي التقنية.',
      explore: 'تصفّح مشاريعي', download: 'تحميل سيرتي الذاتية', contact: 'تواصل معي',
      available: 'متاح للتدريب', scroll: 'مرّر لاستكشاف المزيد', student: 'طالب في التطوير الرقمي',
    },
    about: {
      eyebrow: 'نبذة عني', title: 'نبذة عني',
      description: [
        'أبلغ من العمر 20 عامًا وأدرس التطوير الرقمي بتخصص تطوير الويب المتكامل. لدي شغف بالتقنية والبرمجة والابتكار، وأعمل على تنمية مهاراتي في تطوير الواجهات الأمامية والخلفية.',
        'أطمح إلى أن أصبح مطوّر ويب متكاملًا محترفًا قادرًا على بناء حلول رقمية فعالة وآمنة ومبتكرة. أتمتع بالدافعية والانضباط والفضول، وألتزم بالتعلّم المستمر.',
      ],
      age: 'العمر', ageValue: '20 عامًا', location: 'الموقع', focus: 'التخصص',
      locationValue: 'البراشوة، المغرب', focusValue: 'تطوير الويب المتكامل',
    },
    education: {
      eyebrow: 'التعليم', title: 'المسار الدراسي',
      description: 'دراستي في تطوير الويب والمعلوميات التطبيقية والعلوم.',
      current: 'أدرس حاليًا',
      entries: {
        fullstack: { title: 'التطوير الرقمي، تخصص تطوير الويب المتكامل، السنة الثانية', school: 'مدينة المهن والكفاءات بالرباط' },
        digital: { title: 'التطوير الرقمي، السنة الأولى', school: 'مدينة المهن والكفاءات بالرباط' },
        university: { title: 'المعلوميات التطبيقية والأمن السيبراني (IA)، السنة الأولى', school: 'كلية العلوم بالرباط' },
        baccalaureate: { title: 'البكالوريا، العلوم الفيزيائية', school: 'ثانوية أحمد الطيب بنهيمة' },
      },
    },
    skills: {
      eyebrow: 'المهارات', title: 'المهارات التقنية',
      description: 'اللغات والأطر والأدوات التي أستخدمها في دراستي ومشاريعي.',
      groups: { frontend: 'الواجهات الأمامية', backend: 'التطوير الخلفي', database: 'قواعد البيانات', programming: 'البرمجة', tools: 'الأدوات والمنهجيات' },
      labels: {
        responsive: 'تصميم الويب المتجاوب', oop: 'البرمجة كائنية التوجّه (OOP)',
        devops: 'أساسيات DevOps', rest: 'دمج واجهات REST API',
      },
    },
    soft: {
      eyebrow: 'التعاون', title: 'المهارات الشخصية',
      labels: {
        teamwork: 'العمل الجماعي', communication: 'التواصل', problemSolving: 'حل المشكلات',
        adaptability: 'القدرة على التكيّف', discipline: 'الانضباط', learning: 'التعلّم المستمر',
        timeManagement: 'إدارة الوقت', creativity: 'الإبداع',
      },
    },
    projects: {
      eyebrow: 'أعمال مختارة', title: 'المشاريع',
      description: 'تصفّح مشاريعي في تطوير الويب والتحكّم في الإصدارات.',
      all: 'كل المشاريع', filter: 'تصفية المشاريع حسب التقنية', repository: 'مستودع GitHub',
      demo: 'عرض مباشر', preview: 'معاينة المشروع', illustrative: 'معاينة توضيحية',
      entries: {
        skycast: {
          title: 'SkyCast، تطبيق الطقس',
          description: 'تطبيق طقس بواجهة متجاوبة يتيح البحث عن المدن ويعرض أحوال الطقس الآنية والتوقعات عبر واجهة Open-Meteo.',
          features: ['الطقس في الوقت الفعلي', 'البحث عن المدن', 'واجهة Open-Meteo', 'توقعات الطقس', 'الوضعان الداكن والفاتح', 'واجهة متجاوبة'],
        },
        expenses: {
          title: 'إدارة المصاريف',
          description: 'تطبيق لإدارة المصاريف مبني باستخدام React وRedux لإدارة حالة التطبيق مركزيًا.',
          features: [],
        },
        git: {
          title: 'Git والتحكّم في الإصدارات',
          description: 'مشروع تطبيقي يتناول سير العمل باستخدام Git، من إدارة الفروع وتسجيل التغييرات إلى الدمج وحل التعارضات.',
          features: [],
        },
      },
    },
    languages: { eyebrow: 'التواصل', title: 'اللغات', labels: { ar: 'العربية', fr: 'الفرنسية', en: 'الإنجليزية' } },
    contact: {
      eyebrow: 'التواصل', title: 'لنتواصل',
      description: 'أنا متاح لفرص التدريب في تطوير الويب المتكامل. أرسل إليّ رسالة لمناقشة فرصة تدريب أو مشروع.',
      details: 'معلومات التواصل', email: 'البريد الإلكتروني', location: 'الموقع', social: 'حساباتي على الإنترنت',
      form: {
        name: 'الاسم الكامل', email: 'عنوان البريد الإلكتروني', subject: 'الموضوع', message: 'الرسالة',
        send: 'إرسال الرسالة', sending: 'جارٍ الإرسال…', success: 'تم إرسال رسالتك. شكرًا لتواصلك معي.',
        error: 'تعذّر إرسال رسالتك. أعد المحاولة أو تواصل معي عبر البريد الإلكتروني.',
        invalid: 'راجع الحقول المحددة وحاول مجددًا.', rateLimit: 'تم إرسال رسائل كثيرة. انتظر بضع دقائق ثم حاول مجددًا.',
        unavailable: 'نموذج التواصل غير متاح حاليًا. تواصل معي عبر البريد الإلكتروني.',
        placeholders: { name: 'اسمك', email: 'you@example.com', subject: 'كيف يمكنني مساعدتك؟', message: 'أخبرني عن الفرصة أو المشروع الذي ترغب في مناقشته…' },
        errors: { name: 'أدخل اسمك.', email: 'أدخل عنوان بريد إلكتروني صالحًا.', subject: 'أدخل موضوع الرسالة.', message: 'أدخل نص الرسالة.' },
      },
    },
    footer: {
      credit: 'صمّمه وطوّره بكل حب ❤️ بنعيسى عياش',
      copyright: '© 2026 بنعيسى عياش. جميع الحقوق محفوظة.',
      top: 'العودة إلى الأعلى', navigation: 'التنقل في تذييل الصفحة',
    },
    notFound: {
      title: 'الصفحة غير موجودة',
      description: 'الصفحة المطلوبة غير متاحة. يمكنك العودة إلى الموقع لمتابعة التصفح.',
      home: 'العودة إلى الرئيسية',
    },
  },
};
