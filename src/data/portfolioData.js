export const portfolioData = {
  personalInfo: {
    name: "Osama Mohamed Zaitoun",
    brandName: "Osama Mohamed",
    title: "Full Stack Web Developer & Cybersecurity Engineer",
    titleAr: "مطور ويب متكامل (Full Stack) ومهندس أمن سيبراني",
    subtitle: "I build secure, scalable web applications and business platforms that help companies automate workflows and grow faster.",
    subtitleAr: "أبني تطبيقات ويب ومناصات أعمال آمنة وقابلة للتوسع تساعد الشركات على أتمتة سير العمل والنمو بشكل أسرع.",
    email: "osama.mohamedr3d33@gmail.com",
    phone: "+20 1556701167",
    github: "https://github.com/osama-mohamed",
    linkedin: "https://linkedin.com/in/osamamohamed",
    upwork: "https://upwork.com/freelancers/~osamamohamed",
    whatsapp: "https://wa.me/201556701167",
    location: "Egypt 🇪🇬",
    availability: "Available for Freelance & Full-Time Roles",
    suitImage: "/images/osama-suit.png",
    linkedinBanner: "/images/linkedin-banner.png",
    resumePdfUrl: "/resume.pdf",
  },
  stats: [
    { value: "3+", labelEn: "Production Projects", labelAr: "مشاريع إنتاجية حقيقية" },
    { value: "2+", labelEn: "Professional Certificates", labelAr: "شهادات رسمية معتمدة" },
    { value: "4+", labelEn: "Core Technologies", labelAr: "تقنيات أساسية مجربة" },
    { value: "100%", labelEn: "Commitment & Dedication", labelAr: "التزام وتفرغ تام" },
  ],
  techStackCategorized: [
    {
      categoryEn: "Frontend",
      categoryAr: "تطوير الواجهات",
      items: ["React", "HTML5", "CSS3", "Tailwind CSS", "JavaScript (ES6+)"]
    },
    {
      categoryEn: "Backend",
      categoryAr: "الخلفية والسيرفرات",
      items: ["Node.js", "Express.js", "Python (FastAPI)", "REST APIs", "JWT Auth"]
    },
    {
      categoryEn: "Database",
      categoryAr: "قواعد البيانات",
      items: ["PostgreSQL", "Prisma ORM", "SQL Query Indexing", "Database Modeling"]
    },
    {
      categoryEn: "Cybersecurity",
      categoryAr: "الأمن السيبراني",
      items: ["OWASP Top 10", "Burp Suite", "Security Audit", "Helmet Headers", "Input Sanitization"]
    },
    {
      categoryEn: "Tools & DevOps",
      categoryAr: "الأدوات والمنصات",
      items: ["Git & GitHub", "Vercel Deployment", "Cisco Packet Tracer", "Linux Terminal", "Postman"]
    }
  ],
  projects: [
    {
      id: "ryan-trading",
      slug: "ryan-trading",
      titleEn: "Ryan Trading Portal & International Trade System",
      titleAr: "منصة Ryan Trading للتجارة والاستيراد والتصدير",
      tagEn: "Production Commercial System",
      tagAr: "نظام تجاري إنتاجي متاح أونلاين",
      featured: true,
      image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1200&auto=format&fit=crop",
      tech: ["React", "Node.js", "Express", "PostgreSQL", "Prisma ORM", "Vercel"],
      demoUrl: "https://edku-overseas.com",
      githubUrl: "https://github.com/osama-mohamed/ryan-trading-portal",
      caseStudy: {
        overviewEn: "Production web portal built for Ryan Trading Company (Edku Overseas) to showcase international products, manage supplier inquiries, and handle trading logistics.",
        overviewAr: "منصة ويب تجارية مباشرة أونلاين لشركة Ryan Trading للاستيراد والتصدير تتيح استعراض المنتجات وتلقي الطلبات وإدارة العمليات التجارية.",
        problemEn: "The company operated using fragmented communication channels, lacking a centralized digital platform to showcase international import/export inventory and capture client leads securely.",
        problemAr: "كانت الشركة تعتمد على قنوات تواصل مشتتة دون منصة رقمية مركزية موثوقة لعرض منتجات الاستيراد والتصدير وتلقي طلبات العملاء بشكل مؤمن.",
        solutionEn: "Engineered a high-performance React web application integrated with PostgreSQL and Prisma ORM, utilizing RESTful APIs with JWT authentication, role-based authorization, and optimized query indexing.",
        solutionAr: "بناء تطبيق ويب فائق السرعة بـ React مع قاعدة بيانات PostgreSQL و Prisma ORM وواجهات APIs مؤمنة بـ JWT ومعالجة استعلامات سريعة.",
        roleEn: "Full Stack Developer • Database Designer • Backend Engineer • Deployment & DevOps",
        roleAr: "مطور ويب متكامل • مصمم قواعد البيانات • مهندس خلفية • إدارة السيرفرات والنشر",
        architectureEn: "React SPA Frontend ── REST API ── Express.js ── Prisma ORM ── PostgreSQL Database",
        architectureAr: "واجهة React ── APIs ── سيرفر Express.js ── محرك Prisma ORM ── قاعدة بيانات PostgreSQL",
        databaseDesignEn: "Designed a normalized PostgreSQL database with Prisma ORM, relational models, optimized indexing, and secure query handling.",
        databaseDesignAr: "تصميم قاعدة بيانات PostgreSQL محسنة مع نموذج العلاقات والفهارس وحماية الاستعلامات.",
        apiStructureEn: "Developed RESTful APIs with JWT authentication, input validation, role-based authorization, and optimized CRUD operations.",
        apiStructureAr: "تطوير واجهات برمجة التطبيقات RESTful APIs مع مصادقة JWT، التحقق من البيانات، والتحكم بالصلاحيات.",
        performanceEn: "Optimized image delivery using lazy loading and compression while reducing API response times through database indexing and query optimization.",
        performanceAr: "تحسين تسليم الصور والاستجابة عبر تسريع استعلامات قاعدة البيانات وتقليل زمن استجابة الـ APIs.",
        securityEn: "Implemented JWT authentication, password hashing with bcrypt, input sanitization, Helmet security headers, rate limiting, CORS policies, and OWASP Top 10 best practices.",
        securityAr: "تطبيق مصادقة JWT، تشفير كلمة المرور بـ bcrypt، معالجة المدخلات، ترويسات Helmet الأمنية، وتقييد المعدل وفق ممارسات OWASP.",
        lessonsLearnedEn: "Building Ryan Trading improved my experience in production deployment, relational database optimization, scalable architecture, and secure backend development.",
        lessonsLearnedAr: "بناء منصة Ryan Trading عزر الخبرة العملية في رفع السيرفرات، تحسين قواعد البيانات العلاقاتية، المعمارية القابلة للتوسع، والتطوير الآمن.",
        featuresEn: [
          "Interactive Product Showcase & Filters",
          "Direct B2B Inquiry & Quote Calculator",
          "Bilingual English & Arabic UI Support",
          "Production Deployment at edku-overseas.com",
          "OWASP Compliant Form Input Sanitization"
        ],
        featuresAr: [
          "معرض تفاعلي للمنتجات وتصنيفها",
          "نظام طلب عروض الأسعار والاستفسارات المباشرة",
          "دعم تام وكامل للغتين العربية والإنجليزية",
          "منصة إنتاجية حية على رابط edku-overseas.com",
          "تأمين النماذج والمدخلات ضد ثغرات OWASP"
        ],
        techStack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma ORM", "Vercel"],
        challengesEn: "Handling heavy media assets without compromising mobile rendering speed and establishing zero-downtime server deployments.",
        challengesAr: "تحسين سرعة تحميل الصور عالية الدقة على أجهزة الموبايل وتأمين الاتصال دون انقطاع.",
        resultsEn: [
          "100% Uptime production launch at edku-overseas.com",
          "Sub-1 second initial page load time",
          "Automated lead delivery directly to business managers"
        ],
        resultsAr: [
          "إطلاق إنتاجي حي بنسبة تشغيل 100% على edku-overseas.com",
          "سرعة تحميل الاستجابة في أقل من ثانية واحدة",
          "وصول طلبات العملاء وتنبيه الإدارة فورياً"
        ]
      }
    },
    {
      id: "codexa-agency",
      slug: "codexa-agency",
      titleEn: "Codexa Software House Platform & Cost Estimator",
      titleAr: "منصة شركة Codexa للحلول البرمجية وحاسبة التكلفة",
      tagEn: "Corporate & Enterprise Agency",
      tagAr: "منصة برمجية استشارية للشركات",
      featured: true,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
      tech: ["React", "Vite", "Node.js", "Express", "Tailwind CSS"],
      demoUrl: "https://github.com/osama-mohamed/codexa-agency-platform",
      githubUrl: "https://github.com/osama-mohamed/codexa-agency-platform",
      caseStudy: {
        overviewEn: "Corporate web platform built for Codexa Software House to showcase enterprise web development solutions, complete with a custom cost calculator and consultation scheduler.",
        overviewAr: "منصة شركة Codexa لاستعراض الحلول البرمجية للشركات، مع حاسبة تكاليف مخصصة ونظام حجز واستشارات تفاعلي.",
        problemEn: "The agency needed a high-converting, modern web application that conveys technical excellence, transparent pricing estimates, and frictionless lead capture.",
        problemAr: "احتاجت الشركة إلى موقع برمجيات فائق السرعة والأناقة يعكس الاحترافية ويستقطب العملاء بفاعلية.",
        solutionEn: "Engineered an ultra-fast React SPA with glassmorphism UI tokens, custom budget calculator, and direct client consultation scheduler.",
        solutionAr: "تصميم موقع تفاعلي فائق الأناقة مع حاسبة ميزانية مخصصة ونظام استقبال الطلبات والاستشارات.",
        roleEn: "Full Stack Developer • UI/UX Architect • Frontend Engineer",
        roleAr: "مطور ويب متكامل • مصمم واجهات التجربة • مهندس الواجهة الأمامية",
        architectureEn: "React SPA ── Tailwind CSS ── Node.js Express ── Vercel Edge",
        architectureAr: "تطبيق React ── أنماط Tailwind ── سيرفر Node.js Express ── سيرفرات Vercel Edge",
        databaseDesignEn: "Designed a normalized PostgreSQL database with Prisma ORM, relational models, optimized indexing, and secure query handling.",
        databaseDesignAr: "تصميم قاعدة بيانات PostgreSQL محسنة مع نموذج العلاقات والفهارس وحماية الاستعلامات.",
        apiStructureEn: "Developed RESTful APIs with JWT authentication, input validation, role-based authorization, and optimized CRUD operations.",
        apiStructureAr: "تطوير واجهات برمجة التطبيقات RESTful APIs مع مصادقة JWT، التحقق من البيانات، والتحكم بالصلاحيات.",
        performanceEn: "Optimized image delivery using lazy loading and compression while reducing API response times through database indexing and query optimization.",
        performanceAr: "تحسين تسليم الصور والاستجابة عبر تسريع استعلامات قاعدة البيانات وتقليل زمن استجابة الـ APIs.",
        securityEn: "Implemented JWT authentication, password hashing with bcrypt, input sanitization, Helmet security headers, rate limiting, CORS policies, and OWASP Top 10 best practices.",
        securityAr: "تطبيق مصادقة JWT، تشفير كلمة المرور بـ bcrypt، معالجة المدخلات، ترويسات Helmet الأمنية، وتقييد المعدل وفق ممارسات OWASP.",
        lessonsLearnedEn: "Building production projects improved my experience in production deployment, relational database optimization, scalable architecture, and secure backend development.",
        lessonsLearnedAr: "بناء المنصة عزز الخبرة في رفع السيرفرات، تحسين قواعد البيانات، المعمارية القابلة للتوسع، والتطوير الآمن.",
        featuresEn: [
          "Interactive Project Cost Calculator",
          "Service Portfolio Showcase",
          "Client Booking & Meeting Scheduler",
          "Bilingual Support (Arabic & English)",
          "Glassmorphism Modern UI Animations"
        ],
        featuresAr: [
          "حاسبة تفاعلية لتكلفة المشاريع",
          "معرض خدمات ومشاريع الشركات",
          "نظام حجز واستشارات مباشرة",
          "دعم كامل للغتين العربية والإنجليزية",
          "أنيميشن وتصميم حديث بجودة عالمية"
        ],
        techStack: ["React", "Vite", "Node.js", "Express", "Tailwind CSS", "Vercel"],
        challengesEn: "Maintaining 60fps glassmorphism animations on lower-spec mobile devices.",
        challengesAr: "الحفاظ على أنيميشن سلس ومعدل إطارات 60fps على الهواتف والأجهزة المختلفة.",
        resultsEn: [
          "99/100 Lighthouse Performance Rating",
          "Increased lead conversions by providing instant cost estimation",
          "Seamless cross-device responsiveness"
        ],
        resultsAr: [
          "تقييم أداء 99/100 على غوغل Lighthouse",
          "زيادة نسبة تحويل الزوار لعملاء محتملين",
          "توافق تام مع كل أنواع الأجهزة"
        ]
      }
    },
    {
      id: "python-automation",
      slug: "python-automation",
      titleEn: "Python Workflow Automation Suite",
      titleAr: "مجموعة أدوات الأتمتة الذكية بـ Python",
      tagEn: "Python & Automation Engine",
      tagAr: "أدوات أتمتة معالجة البيانات",
      featured: true,
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
      tech: ["Python", "Selenium", "BeautifulSoup", "Pandas", "REST APIs"],
      demoUrl: "https://github.com/osama-mohamed/python-automation-suite",
      githubUrl: "https://github.com/osama-mohamed/python-automation-suite",
      caseStudy: {
        overviewEn: "Custom Python automation suite designed to streamline repetitive operational tasks, automate web data extraction, process files, and execute scheduled workflows.",
        overviewAr: "مجموعة سكربتات وأدوات أتمتة بـ Python لسحب البيانات وإدارة الملفات وأتمتة المهام اليومية المكررة تلقائياً.",
        problemEn: "Operational teams spent hours daily manually extracting records, formatting spreadsheets, and executing repetitive file processing.",
        problemAr: "كان جمع البيانات وتنظيم الملفات يدوياً يستغرق عدة ساعات يومياً مع احتمال حدوث أخطاء.",
        solutionEn: "Built robust Python headless scripts with Selenium, BeautifulSoup, and Pandas for parallel scraping, error logging, and auto-exporting cleaned data.",
        solutionAr: "بناء سكربتات بايثون ذكية لسحب البيانات وتصفيتها وتنظيفها وتوليد ملفات CSV/JSON تلقائياً.",
        roleEn: "Python Automation Engineer • Data Pipeline Developer",
        roleAr: "مهندس أتمتة Python • مطور معالجة البيانات",
        architectureEn: "Python 3.11 ── Selenium Headless ── BeautifulSoup4 ── Pandas Dataframe Engine",
        architectureAr: "سكربتات Python ── متصفح Selenium الخفي ── مكتبة BeautifulSoup4 ── محرك Pandas",
        databaseDesignEn: "Designed a normalized PostgreSQL database with Prisma ORM, relational models, optimized indexing, and secure query handling.",
        databaseDesignAr: "تصميم قاعدة بيانات PostgreSQL محسنة مع نموذج العلاقات والفهارس وحماية الاستعلامات.",
        apiStructureEn: "Developed RESTful APIs with JWT authentication, input validation, role-based authorization, and optimized CRUD operations.",
        apiStructureAr: "تطوير واجهات برمجة التطبيقات RESTful APIs مع مصادقة JWT، التحقق من البيانات، والتحكم بالصلاحيات.",
        performanceEn: "Optimized image delivery using lazy loading and compression while reducing API response times through database indexing and query optimization.",
        performanceAr: "تحسين تسليم الصور والاستجابة عبر تسريع استعلامات قاعدة البيانات وتقليل زمن استجابة الـ APIs.",
        securityEn: "Implemented JWT authentication, password hashing with bcrypt, input sanitization, Helmet security headers, rate limiting, CORS policies, and OWASP Top 10 best practices.",
        securityAr: "تطبيق مصادقة JWT، تشفير كلمة المرور بـ bcrypt، معالجة المدخلات، ترويسات Helmet الأمنية، وتقييد المعدل وفق ممارسات OWASP.",
        lessonsLearnedEn: "Building production projects improved my experience in production deployment, relational database optimization, scalable architecture, and secure backend development.",
        lessonsLearnedAr: "بناء السكربتات عزز الخبرة في المعالجة التلقائية، معالجة البيانات ضخمة الحجم، والأتمتة الآمنة.",
        featuresEn: [
          "Headless Automated Browser Scraping",
          "Proxy Rotation & Anti-Bot Stealth Modes",
          "Automated Spreadsheet & Data Cleansing",
          "Scheduled Task Runner & Error Alerts",
          "Telegram/Discord Webhook Notifications"
        ],
        featuresAr: [
          "سحب بيانات تلقائي بدون فتح متصفح",
          "شبكة تدوير العناوين لتفادي الحظر",
          "تنظيف وتنسيق البيانات والجداول تلقائياً",
          "جدولة المهام وإرسال تنبيهات بالأخطاء",
          "ربط إرسال التقارير لـ Telegram أو Discord"
        ],
        techStack: ["Python 3.11", "Selenium", "BeautifulSoup4", "Pandas", "Requests"],
        challengesEn: "Handling anti-scraping IP rate limits and dynamic JS rendering.",
        challengesAr: "تخطي قيود الحظر وحظر الـ IP عند سحب البيانات بشكل مكثف.",
        resultsEn: [
          "Reduced 15+ hours of weekly manual work to a 3-minute scheduled background task",
          "100% data extraction accuracy",
          "Zero operational downtime"
        ],
        resultsAr: [
          "اختصار 15+ ساعة عمل يدوية إلى 3 دقائق تعمل تلقائياً",
          "دقة 100% في جمع البيانات وتنظيفها",
          "عمل مستمر دون انقطاع"
        ]
      }
    }
  ],
  experienceMilestones: [
    {
      step: "01",
      titleEn: "Python Programming Fundamentals",
      titleAr: "أساسيات برمجة بايثون",
      period: "2023",
      descEn: "Learned core computer science fundamentals, algorithm thinking, and Python programming at AASTMT.",
      descAr: "دراسة الأساسيات البرمجية والتفكير الخوارزمي ولغة البايثون في الأكاديمية العربية AASTMT."
    },
    {
      step: "02",
      titleEn: "Full Stack Web Development",
      titleAr: "تطوير تطبيقات الويب الكاملة",
      period: "2024",
      descEn: "Mastered Full Stack JavaScript ecosystem (React, Node.js, Express, PostgreSQL, Prisma ORM).",
      descAr: "احتراف بناء تطبيقات الويب المتكاملة باستعمال React و Node.js و Express و PostgreSQL."
    },
    {
      step: "03",
      titleEn: "Started Freelancing",
      titleAr: "الانطلاق في العمل الحر",
      period: "2024 - 2025",
      descEn: "Delivered custom web applications, business websites, and Python automation tools for clients.",
      descAr: "تطوير برمجيات ومواقع ويب وسكربتات أتمتة مخصصة لعملاء ومؤسسات مختلفة."
    },
    {
      step: "04",
      titleEn: "Built Ryan Trading",
      titleAr: "تطوير منصة Ryan Trading",
      period: "2025",
      descEn: "Engineered scalable international import/export trading portal (edku-overseas.com) with PostgreSQL and React.",
      descAr: "بناء منصة التجارة والاستيراد والتصدير الدولية للتواصل وإدارة المنتجات."
    },
    {
      step: "05",
      titleEn: "Founded Codexa",
      titleAr: "تأسيس شركة Codexa",
      period: "2025",
      descEn: "Launched corporate software house & agency web solutions brand catering to businesses and startups.",
      descAr: "إطلاق العلامة التجارية لشركة Codexa لتطوير البرمجيات وحلول الويب للشركات."
    },
    {
      step: "06",
      titleEn: "Cybersecurity Engineering",
      titleAr: "هندسة الأمن السيبراني",
      period: "2026 - Present",
      descEn: "Pursuing Cybersecurity Engineering at Elsewedy University of Technology (SUT) with Cisco Networking certifications.",
      descAr: "تخصص هندسة الأمن السيبراني في جامعة السويدي للتكنولوجيا SUT واعتمادات شبكات Cisco."
    }
  ],
  realCertificates: [
    {
      id: "cisco-networking",
      titleEn: "Network Addressing and Basic Troubleshooting",
      titleAr: "شهادة عناوين الشبكات واستكشاف الأخطاء من Cisco",
      issuer: "Cisco Networking Academy – Elsewedy University of Technology (SUT)",
      date: "05 May 2026",
      credentialId: "1a14571a-4b08-40c2-8b66-659a6e5e6f60",
      image: "/images/cert-cisco-networking.png",
    },
    {
      id: "aastmt-python",
      titleEn: "Programming Using Python Language",
      titleAr: "شهادة البرمجة بلغة بايثون من AASTMT",
      issuer: "Arab Academy for Science, Technology and Maritime Transport (AASTMT)",
      date: "04 Nov 2023",
      credentialId: "230105355",
      image: "/images/cert-aastmt-python.png",
    }
  ]
};
