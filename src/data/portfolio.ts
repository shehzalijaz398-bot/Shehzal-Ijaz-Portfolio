import {
  PersonalInfo,
  NavItem,
  SkillCategory,
  ServiceItem,
  ProjectItem,
  ExperienceItem,
  EducationItem,
  InternshipOfferItem,
  TestimonialItem,
  ContactInfo,
} from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Shehzal Ijaz",
  title: "Senior Full Stack Web Developer | AI-Native Engineer | Team Lead",
  tagline:
    "Building modern, scalable, and high-performance digital solutions through full stack architecture and AI-powered engineering workflows.",
  bio: [
    "I am a motivated and results-driven Full Stack Web Developer and AI-Native Engineer with a passion for building modern, scalable, and high-performance digital solutions.",
    "I specialize in frontend and backend development, AI-powered engineering workflows, API integration, and modern web technologies. I leverage advanced AI coding tools to accelerate development, solve complex technical challenges, automate repetitive tasks, and deliver high-quality applications efficiently.",
    "Currently working as a Senior Full Stack Web Developer and Team Lead at DORLD (Private) Limited, where I contribute to end-to-end product development, technical decision-making, team collaboration, and scalable software solutions.",
    "I believe in continuous learning, smart engineering, innovation, and turning ideas into real-world digital products.",
  ],
  location: "Baldia Town, Karachi, Pakistan",
  email: "shehzalijaz398@gmail.com",
  phone: "+92 329 2231430",
  whatsappUrl: "https://wa.me/923292231430",
  languages: ["Urdu", "English"],
  availability: "Available for Projects",
  resumeUrl: "/documents/Shehzal-Ijaz-CV.pdf",
  socials: [
    {
      platform: "Email",
      url: "mailto:shehzalijaz398@gmail.com",
      username: "shehzalijaz398@gmail.com",
      iconName: "Mail",
    },
    {
      platform: "WhatsApp",
      url: "https://wa.me/923292231430",
      username: "+92 329 2231430",
      iconName: "MessageCircle",
    },
    {
      platform: "Phone",
      url: "tel:+923292231430",
      username: "+92 329 2231430",
      iconName: "Phone",
    },
  ],
};

export const navigationItems: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects", badge: "Work" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    description:
      "Crafting responsive, semantic, and interactive user interfaces with clean structure and modern styling.",
    skills: [
      {
        name: "HTML5",
        category: "Frontend Development",
        description: "Semantic markup, accessible document structure, and SEO-friendly web foundations.",
        isPrimary: true,
      },
      {
        name: "CSS3",
        category: "Frontend Development",
        description: "Responsive Grid/Flexbox layouts, modern animations, and custom visual systems.",
        isPrimary: true,
      },
      {
        name: "JavaScript",
        category: "Frontend Development",
        description: "Dynamic DOM interactivity, ES6+ modules, async API handling, and client logic.",
        isPrimary: true,
      },
      {
        name: "Bootstrap",
        category: "Frontend Development",
        description: "Rapid mobile-first grid systems, utility styling, and responsive UI components.",
      },
    ],
  },
  {
    title: "CMS & E-commerce",
    description:
      "Building customizable content platforms, visual landing pages, and scalable online storefronts.",
    skills: [
      {
        name: "WordPress",
        category: "CMS & E-commerce",
        description: "Custom themes, dynamic content architectures, and full-featured business websites.",
        isPrimary: true,
      },
      {
        name: "Elementor",
        category: "CMS & E-commerce",
        description: "Pixel-accurate visual page building, reusable templates, and responsive layouts.",
      },
      {
        name: "Shopify",
        category: "CMS & E-commerce",
        description: "High-converting e-commerce storefronts, theme customization, and store setup.",
      },
    ],
  },
  {
    title: "Programming & Backend",
    description:
      "Engineering server-side logic, API integrations, and structured backend web applications.",
    skills: [
      {
        name: "Python",
        category: "Programming & Backend",
        description: "Clean scripting, automation workflows, and versatile backend problem solving.",
      },
      {
        name: "PHP",
        category: "Programming & Backend",
        description: "Server-side web application logic, dynamic templating, and database connectivity.",
        isPrimary: true,
      },
      {
        name: "Laravel",
        category: "Programming & Backend",
        description: "MVC web architecture, RESTful APIs, routing, and structured backend engineering.",
        isPrimary: true,
      },
    ],
  },
  {
    title: "AI-Native Engineering",
    description:
      "Accelerating software delivery and automating complex workflows with modern AI-powered development tools.",
    skills: [
      {
        name: "AI Coding Tools",
        category: "AI-Native Engineering",
        description: "Leveraging intelligent coding assistants for rapid iteration, refactoring, and debugging.",
        isPrimary: true,
      },
      {
        name: "Cursor",
        category: "AI-Native Engineering",
        description: "AI-first code editing, multi-file context engineering, and accelerated feature delivery.",
        isPrimary: true,
      },
      {
        name: "Google Antigravity",
        category: "AI-Native Engineering",
        description: "Agentic AI engineering workflows for full stack architecture and task automation.",
        isPrimary: true,
      },
    ],
  },
  {
    title: "Development Tools",
    description:
      "Version control, branching discipline, and collaborative software delivery across engineering teams.",
    skills: [
      {
        name: "Git",
        category: "Development Tools",
        description: "Clean commit history, feature branching, conflict resolution, and version control.",
        isPrimary: true,
      },
      {
        name: "GitHub",
        category: "Development Tools",
        description: "Pull request workflows, code reviews, team collaboration, and repository management.",
        isPrimary: true,
      },
    ],
  },
];

export const services: ServiceItem[] = [
  {
    id: "full-stack-web-development",
    number: "01",
    title: "Full-Stack Web Development",
    shortDescription:
      "Designing and engineering end-to-end web applications uniting responsive interfaces, structured backends, and reliable API integrations.",
    fullDescription:
      "Building complete web applications from frontend markup and client interactivity through PHP and Laravel backend architecture, Python scripting, and structured API integrations.",
    deliverables: [
      "Frontend development.",
      "Backend development.",
      "Responsive web applications.",
      "Modern user interfaces.",
      "API integration.",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP", "Laravel", "Python"],
    applications: [
      "Responsive multi-device web applications",
      "Server-side business logic and Laravel MVC architecture",
      "RESTful API integration and data handling",
      "Clean full-stack product delivery",
    ],
    accentColor: "#E85D2A",
    conceptIcon: "Layers",
    connectedIds: ["ui-ux-interactive-experiences", "software-engineering", "cms-ecommerce-solutions"],
  },
  {
    id: "cms-ecommerce-solutions",
    number: "02",
    title: "CMS & E-commerce Solutions",
    shortDescription:
      "Crafting tailored WordPress websites, Elementor layouts, and Shopify storefronts engineered for effortless content and store management.",
    fullDescription:
      "Delivering flexible CMS architectures and customizable online commerce platforms combining WordPress theme work, Elementor visual engineering, and Shopify store development.",
    deliverables: [
      "WordPress development.",
      "Elementor customization.",
      "Shopify store development.",
      "Website customization.",
      "E-commerce experiences.",
    ],
    techStack: ["WordPress", "Elementor", "Shopify", "PHP", "CSS3"],
    applications: [
      "Custom WordPress business and brand websites",
      "Pixel-accurate visual templates in Elementor",
      "Shopify online storefront setup and theme customization",
      "Flexible client-ready CMS editing workflows",
    ],
    accentColor: "#95BF47",
    conceptIcon: "ShoppingBag",
    connectedIds: ["full-stack-web-development", "ui-ux-interactive-experiences"],
  },
  {
    id: "ai-native-development",
    number: "03",
    title: "AI-Native Development",
    shortDescription:
      "Accelerating engineering delivery with AI-assisted coding workflows, intelligent problem-solving, and modern agentic development tools.",
    fullDescription:
      "Integrating Cursor, Google Antigravity, and AI coding workflows directly into day-to-day software engineering to ship cleaner code faster, automate repetitive tasks, and solve complex technical problems.",
    deliverables: [
      "AI-assisted coding.",
      "AI-powered development workflows.",
      "Using AI coding tools to accelerate development.",
      "AI-assisted problem-solving.",
      "Intelligent application development.",
    ],
    techStack: ["AI Coding Tools", "Cursor", "Google Antigravity", "Python", "JavaScript"],
    applications: [
      "Multi-file feature implementation with AI coding workflows",
      "Rapid prototyping, refactoring, and automated task pipelines",
      "AI-assisted root-cause debugging and technical exploration",
      "Building intelligent modern web experiences",
    ],
    accentColor: "#4285F4",
    conceptIcon: "Cpu",
    connectedIds: ["full-stack-web-development", "software-engineering", "technical-leadership-collaboration"],
  },
  {
    id: "ui-ux-interactive-experiences",
    number: "04",
    title: "UI/UX & Interactive Experiences",
    shortDescription:
      "Shaping intuitive visual interfaces, fluid motion systems, and mobile-first responsive layouts that make web products memorable.",
    fullDescription:
      "Translating product concepts into cohesive, accessible user interfaces with modern CSS architecture, smooth interactive transitions, and responsive cross-browser layouts.",
    deliverables: [
      "Responsive layouts.",
      "Modern visual interfaces.",
      "Interactive components.",
      "Smooth animations.",
      "User-friendly experiences.",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Elementor"],
    applications: [
      "Responsive mobile-first layout systems",
      "Interactive UI controls with smooth visual feedback",
      "Theme-consistent typography, spacing, and hierarchy",
      "Cross-device usability and interface polish",
    ],
    accentColor: "#33A9DC",
    conceptIcon: "Sparkles",
    connectedIds: ["full-stack-web-development", "cms-ecommerce-solutions"],
  },
  {
    id: "software-engineering",
    number: "05",
    title: "Software Engineering",
    shortDescription:
      "Applying clean architecture, disciplined Git and GitHub workflows, systematic debugging, and performance-focused optimization.",
    fullDescription:
      "Structuring maintainable codebases with sound separation of concerns, consistent version-control practices, thorough debugging, and continuous refinement for stability.",
    deliverables: [
      "Application architecture.",
      "Code organization.",
      "Debugging and problem-solving.",
      "Git and GitHub workflows.",
      "Development optimization.",
    ],
    techStack: ["Git", "GitHub", "Python", "Laravel", "PHP"],
    applications: [
      "Clean modular codebase and folder organization",
      "Feature-branch Git workflows and GitHub collaboration",
      "Root-cause debugging across frontend and backend stacks",
      "Code refactoring and practical performance improvements",
    ],
    accentColor: "#F05032",
    conceptIcon: "GitBranch",
    connectedIds: ["full-stack-web-development", "ai-native-development", "technical-leadership-collaboration"],
  },
  {
    id: "technical-leadership-collaboration",
    number: "06",
    title: "Technical Leadership & Collaboration",
    shortDescription:
      "Guiding engineering collaboration, technical decision-making, and quality-focused execution to deliver reliable software on schedule.",
    fullDescription:
      "Bridging engineering craft and team coordination as Senior Full Stack Web Developer and Team Lead—supporting developers, reviewing workflows, and keeping project delivery aligned.",
    deliverables: [
      "Development coordination.",
      "Team collaboration.",
      "Code quality awareness.",
      "Technical problem-solving.",
      "Project execution.",
    ],
    techStack: ["Git", "GitHub", "Google Antigravity", "Cursor", "WordPress"],
    applications: [
      "Coordinating team workflows and technical implementation steps",
      "Pull-request reviews and code quality consistency",
      "Unblocking complex engineering challenges collaboratively",
      "Keeping multi-stage web deliveries aligned and on track",
    ],
    accentColor: "#D6AE78",
    conceptIcon: "Users",
    connectedIds: ["software-engineering", "ai-native-development", "full-stack-web-development"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "dorld-private-limited",
    role: "Senior Full Stack Web Developer & Team Lead",
    company: "DORLD (PRIVATE) LIMITED",
    logo: "/images/dorld-logo.png",
    period: "2025 – Present",
    location: "Karachi, Pakistan",
    type: "Full-Time",
    description: [
      "Working as a Senior Full Stack Web Developer and Team Lead.",
      "Leading development teams and coordinating development workflows.",
      "Building scalable and high-performance web applications.",
      "Managing end-to-end product development.",
      "Working on frontend and backend architecture.",
      "API integration and database optimization.",
      "Application deployment and performance improvements.",
      "Using AI-powered coding tools to accelerate development.",
      "Solving complex technical problems and automating repetitive tasks.",
      "Mentoring developers and maintaining code quality.",
      "Making technical decisions and ensuring timely project delivery.",
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "WordPress",
      "Elementor",
      "Git",
      "GitHub",
      "AI Coding Tools",
      "Cursor",
      "Google Antigravity",
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    id: "ameer-chisty-school",
    institution: "AMEER CHISHTY PUBLIC HIGH SCHOOL",
    qualification: "Matric",
    marks: "75%",
    duration: "2022 – 2024",
    location: "Karachi, Pakistan",
  },
];

export const projects: ProjectItem[] = [
  {
    id: "uk-creation-studio",
    title: "MA Store — Smart Gadgets Storefront",
    category: "E-commerce & Shopify",
    tagline: "Modern gadget storefront showcasing categorized discovery, product spotlight cards, and seamless quick-buy flows.",
    description:
      "A clean, conversion-focused e-commerce storefront featuring a high-impact hero banner, Shop by Category cards (Kitchen Gadgets & Home Comfort), Gadgets in the Spotlight showcases, product catalog with quick-buy actions, recently viewed history, and newsletter capture.",
    featured: true,
    year: "2026",
    role: "Full Stack & E-commerce Developer",
    technologies: ["Shopify", "HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://ukcreationstudio.co.uk/",
    image: "/images/projects/uk-creation-studio.jpg",
    fullImage: "/images/projects/uk-creation-studio-full.jpg",
    video: "/videos/projects/uk-creation-studio.webm",
    features: [
      "Conversion hero showcase with Cash-on-Delivery & 24/7 WhatsApp support highlights",
      "Category discovery cards across Kitchen Gadgets and Home Comfort collections",
      "Spotlight product highlights alongside a full catalog with quick-buy actions",
      "Live quantity selectors, Add-to-Cart controls, wishlist & newsletter signup",
    ],
    isFullPageCapture: true,
  },
  {
    id: "aura-roastery",
    title: "AURA ROASTERY — Artisanal Coffee Sanctuary",
    category: "Interactive Web Experience",
    tagline: "Warm artisanal coffee website crafted with scroll-based parallax storytelling and atmospheric interactive sections.",
    description:
      "An artisanal coffee roastery showcase featuring Single-Estate Heirloom storytelling, Small-Batch Cast-Iron craft highlights, Signature Menu presentation, and smooth scroll-driven visual animations built with HTML5, CSS3, and JavaScript.",
    featured: true,
    year: "2026",
    role: "Frontend & Interactive UI Developer",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://coffe-shop-ws.netlify.app/",
    image: "/images/projects/aura-roastery.jpg",
    fullImage: "/images/projects/aura-roastery-full.jpg",
    video: "/videos/projects/aura-roastery.webm",
    features: [
      "Full-bleed specialty coffee hero with quick-access roast cards and brand stats",
      "Filterable Signature Menu displaying tasting notes, ratings & cart actions",
      "Interactive Sensory Flavor Compass sliders matching roast & acidity profiles",
      "Four Pillars roasting breakdown, sanctuary hours & verified guest reviews",
    ],
    isFullPageCapture: true,
  },
  {
    id: "ws-fastfood",
    title: "Pakistani Cuisine — Restaurant & Ordering UI",
    category: "Food & Hospitality Web App",
    tagline: "Editorial hospitality and food ordering storefront featuring dish discovery, dessert showcase, and seamless reservation flows.",
    description:
      "A rich hospitality and food ordering web experience featuring curated dish carousels, category browsing, signature feast showcases, dessert highlights, brand gastronomy storytelling, delivery steps, and interactive inquiry forms.",
    featured: true,
    year: "2026",
    role: "Full Stack & Frontend Developer",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://ws-fastfood.netlify.app/",
    image: "/images/projects/ws-fastfood.jpg",
    fullImage: "/images/projects/ws-fastfood-full.jpg",
    video: "/videos/projects/ws-fastfood.webm",
    features: [
      "Editorial Pakistani dining hero featuring live prep ratings & courier dispatch metrics",
      "Interactive category carousel, Signature Feast items & Royal Mithai desserts",
      "Exclusive bundle deals, 3-step ordering workflow & Chef Live Wok story",
      "Guest reviews slider, table reservation booking form & VIP club signup",
    ],
    isFullPageCapture: true,
  },
  {
    id: "luna-lane",
    title: "Lune & Lane — Apparel & Fashion Storefront",
    category: "Fashion & E-commerce UI",
    tagline: "Refined fashion e-commerce experience with category collections, curated seasonal editorials, and modern product discovery.",
    description:
      "A clean fashion & apparel storefront featuring menswear, womenswear, and kidswear category showcases, Best Sellers & New This Week product grids, seasonal collection spotlights, and newsletter signups.",
    featured: true,
    year: "2026",
    role: "Frontend & E-commerce UI Developer",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://luna-lane.netlify.app/",
    image: "/images/projects/luna-lane.jpg",
    fullImage: "/images/projects/luna-lane-full.jpg",
    video: "/videos/projects/luna-lane.webm",
    features: [
      "Minimalist Autumn/Winter campaign hero with customer trust metrics",
      "Fresh Essentials discovery grid spanning Men, Women, Kids & New Arrivals",
      "Best Sellers and New This Week product cards with badges & ratings",
      "Mid-page seasonal editorial lookbook, store guarantees & exclusive newsletter",
    ],
    isFullPageCapture: true,
  },
  {
    id: "uk-creations",
    title: "UK Creation — Next-Gen Digital Studio",
    category: "Digital Agency & Web Studio",
    tagline: "Dark futuristic digital studio platform showcasing engineering services, case studies, and interactive FAQs.",
    description:
      "A high-contrast dark digital studio website featuring interactive grid hero visuals, service architecture pillars, selected project showcases, engineering workflows, client trust grids, and expandable FAQ accordions.",
    featured: true,
    year: "2026",
    role: "Full Stack & Creative UI Developer",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://ukcreations.netlify.app/",
    image: "/images/projects/uk-creations.jpg",
    fullImage: "/images/projects/uk-creations-full.jpg",
    video: "/videos/projects/uk-creations.webm",
    features: [
      "High-contrast kinetic grid hero with Studio Branding & 3D Art highlights",
      "Six service capabilities covering Branding, Web Dev, Software, SEO & 3D",
      "Selected engineering case studies & 4-Step Delivery Framework breakdown",
      "Business maturity engagement tiers, client testimonials & interactive FAQ",
    ],
    isFullPageCapture: true,
  },
  {
    id: "hcm-lite",
    title: "HCM Lite — HR Management Platform",
    category: "SaaS & HR Web Application",
    tagline: "Streamlined HR workspace uniting employee records, attendance tracking, leave approvals, and monthly payslips.",
    description:
      "A practical HR management platform engineered for small businesses and startups, featuring Admin, HR, and Employee portals, attendance tracking, leave workflows, monthly payslip generation, and a rule-based Smart Helper built with Bootstrap 5 and client-side persistence.",
    featured: true,
    year: "2026",
    role: "Full Stack & UI Developer",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    liveUrl: "https://singular-otter-1e756e.netlify.app/",
    image: "/images/projects/hcm-lite.jpg",
    fullImage: "/images/projects/hcm-lite-full.jpg",
    video: "/videos/projects/hcm-lite.webm",
    features: [
      "Live HR dashboard snapshot tracking Total Staff, Attendance Rate & Leaves",
      "Role-isolated portals for Administrator, HR Operations & Self-Service Staff",
      "Automated attendance late flags, leave approvals & monthly payslip printing",
      "Interactive rule-based Smart Helper answering LocalStorage workforce queries",
    ],
    isFullPageCapture: true,
  },
  {
    id: "winterwear",
    title: "WINTERWEAR — Winter Fashion Storefront",
    category: "Apparel & E-commerce UI",
    tagline: "Editorial seasonal apparel storefront with asymmetric campaign visuals, category discovery, and outerwear lookbooks.",
    description:
      "A refined Autumn/Winter apparel e-commerce storefront featuring an editorial hero layout, Featured Winter Categories, Trending Winter Wears, Best Selling Jackets & Coats, Seasonal Outerwear Sale spotlights, Premium Hoodie Collections, and newsletter signup.",
    featured: true,
    year: "2026",
    role: "Frontend & E-commerce UI Developer",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://winterwares.netlify.app/",
    image: "/images/projects/winterwear.jpg",
    fullImage: "/images/projects/winterwear-full.jpg",
    video: "/videos/projects/winterwear.webm",
    features: [
      "Editorial winter campaign hero with spotlight coat & quick variant preview",
      "Featured Winter Categories & Trending Wears with fabric color swatches",
      "Best Selling Jackets & Coats, Seasonal Sale banners & Hoodie Lookbooks",
      "Cart/wishlist badges, nationwide COD policies & typographic watermark footer",
    ],
    isFullPageCapture: true,
  },
  {
    id: "seeno-wares",
    title: "SEENO WARES — Modern Fashion & Lifestyle Storefront",
    category: "Fashion & E-commerce UI",
    tagline: "Editorial shopping-street storefront featuring curated collections across Men, Women, Kids, Shoes, and Accessories.",
    description:
      "A modern fashion and lifestyle e-commerce storefront designed for Pakistan featuring an interactive 3-slide hero slider, search/account/wishlist/bag controls, 5-category discovery showcases (Men, Women, Kids, Shoes, Accessories), New & Noteworthy arrivals, The Men Edit & The Women Edit campaigns, store management portal links, and THE SEENO LETTER newsletter.",
    featured: true,
    year: "2026",
    role: "Full Stack & E-commerce UI Developer",
    technologies: ["HTML5", "CSS3", "JavaScript", "AI Coding Tools"],
    liveUrl: "https://seeno-wares-shopping-street.lovable.app/",
    image: "/images/projects/seeno-wares.jpg",
    fullImage: "/images/projects/seeno-wares-full.jpg",
    video: "/videos/projects/seeno-wares.webm",
    features: [
      "Editorial 3-slide seasonal campaign hero slider with search, account, wishlist & bag actions",
      "Five-category discovery grid spanning Men, Women, Kids, Shoes & Accessories collections",
      "Curated The Men Edit & The Women Edit showcases alongside New & Noteworthy arrivals",
      "Order tracking, Size Guide, Store Management links & THE SEENO LETTER newsletter signup",
    ],
    isFullPageCapture: true,
  },
  {
    id: "taskflow",
    title: "TaskFlow — Real-Time Workspace & Kanban SaaS",
    category: "Full-Stack SaaS Platform",
    tagline: "Multi-workspace project management platform uniting drag-and-drop Kanban boards, real-time team discussions, and analytics.",
    description:
      "A clean full-stack SaaS platform unifying multi-workspace project management, drag-and-drop Kanban & list boards, real-time @Mentions team discussions, workspace RBAC permissions, deadline calendars, and analytics export workflows.",
    featured: true,
    year: "2026",
    role: "Full Stack SaaS Developer",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://taskflowmangers.netlify.app/",
    image: "/images/projects/taskflow.jpg",
    video: "/videos/projects/taskflow.webm",
    features: [
      "Live interactive Kanban Board preview across To Do, In Progress & Completed",
      "Drag-and-drop task lanes with compact List View and checklist tracking",
      "Real-time Socket.io @Mentions discussions & role-based Workspace RBAC",
      "Deadline calendar views, workload analytics & CSV project export",
    ],
  },
  {
    id: "connectly",
    title: "Connectly — Social & Community Platform",
    category: "Full-Stack Social App",
    tagline: "Modern, distraction-free social platform for curated profiles, rich creator posts, and real-time direct conversations.",
    description:
      "A real-time full-stack social web platform featuring curated user profiles and following feeds, rich posts with threaded discussions, live notifications and direct messaging, and adaptive dark & light theme architecture.",
    featured: true,
    year: "2026",
    role: "Full Stack Social App Developer",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://connectlysocialapp.netlify.app/",
    image: "/images/projects/connectly.jpg",
    video: "/videos/projects/connectly.webm",
    features: [
      "Creator-first dark & light adaptive UI with featured live post cards",
      "Curated user profiles, custom bios & prioritized following community feeds",
      "Rich media posts supporting instant likes, bookmarks & threaded replies",
      "Real-time Socket.io alerts, direct messaging & Ctrl+K quick discovery",
    ],
  },
  {
    id: "studyflow",
    title: "StudyFlow — Daily Study Planner",
    category: "Productivity & Dashboard App",
    tagline: "Daily academic command center unifying study schedules, Pomodoro focus sessions, goal progress, and analytics.",
    description:
      "An interactive productivity dashboard for students featuring daily study goal tracking, weekly hours analytics charts, subject schedules, Pomodoro timer workflows, upcoming sessions management, and activity logs.",
    featured: true,
    year: "2026",
    role: "Frontend & Product UI Developer",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://studyflowmanager.netlify.app/",
    image: "/images/projects/studyflow.jpg",
    video: "/videos/projects/studyflow.webm",
    features: [
      "Daily academic command center with study streak & next-exam countdown",
      "Live KPI summary tracking Total Hours, Sessions & Daily Goal percentage",
      "Weekly Study Hours analytics bar chart & structured Today Timetable",
      "Integrated Pomodoro focus timer, Upcoming Sessions & recent activity log",
    ],
  },
  {
    id: "daily-routine-tasks",
    title: "TaskFlow — Daily Task Manager",
    category: "Daily Productivity & Workflow App",
    tagline: "Dark-first routine productivity dashboard uniting quick task capture, weekly completion charts, and priority deadlines.",
    description:
      "A sleek daily productivity and task management dashboard featuring My Day focus views, priority and category quick-add workflows, overdue & completion metrics, weekly task completion analytics charts, deadline lists, and theme switching.",
    featured: true,
    year: "2026",
    role: "Frontend & UI Developer",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://dailyrotine-tasks-manager.netlify.app/",
    image: "/images/projects/daily-routine-tasks.jpg",
    video: "/videos/projects/daily-routine-tasks.webm",
    features: [
      "Dark-first workspace banner showing overall completion & My Day progress",
      "Inline quick-add task creator with Due Date, Priority & Category dropdowns",
      "Live status counters for Total, Completed, Pending, Overdue & Today tasks",
      "7-day Completed vs Scheduled charts & inline editable Recent Tasks list",
    ],
  },
  {
    id: "finflow",
    title: "FinFlow — Personal Expense Tracker & Financial Dashboard",
    category: "FinTech & Analytics Dashboard",
    tagline: "Interactive personal finance dashboard uniting cashflow charts, budget tracking, category breakdowns, and CSV exports.",
    description:
      "A comprehensive personal expense tracker featuring balance/income/savings KPIs, 6-month Income vs Expenses bar charts, monthly spending trajectories, category distribution donuts, budget gauges, CSV export, and transaction ledger management.",
    featured: true,
    year: "2026",
    role: "Frontend & Analytics UI Developer",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://personal-expence-track.netlify.app/",
    image: "/images/projects/finflow.jpg",
    video: "/videos/projects/finflow.webm",
    features: [
      "Financial KPI cards tracking Total Balance, Income, Expenses & Savings rate",
      "6-month Income vs Expenses bar chart & daily monthly spending trajectory",
      "7-category Expense Donut breakdown paired with Monthly Budget usage gauge",
      "Multi-currency switcher, one-click CSV export & editable transaction ledger",
    ],
  },
];

export const internshipOffers: InternshipOfferItem[] = [
  {
    id: "logicveda-web-intern",
    company: "LogicVeda",
    companyTagline: "Talent & Internships",
    position: "Web Development Intern",
    domain: "Web Development",
    duration: "1 Month",
    issueDate: "8 December 2026",
    workMode: "Remote",
    referenceLabel: "Reference",
    referenceId: "LVWVQ5J6",
    location: "Pune, Maharashtra, India",
    signatory: "Ms. Tanya · Head of Talent & Internships",
    summary:
      "Electronically executed offer letter selecting Shehzal Ijaz for the Web Development Intern role working remotely on live engineering projects under mentor guidance.",
    documentUrl: "/documents/internships/logicveda-offer.pdf",
    previewImageUrl: "/documents/internships/logicveda-offer-preview.jpg",
    documentType: "pdf",
    downloadFilename: "LogicVeda-Internship-Offer-Shehzal-Ijaz.pdf",
    accentColor: "#2563EB",
    brandEmblem: "logicveda",
  },
  {
    id: "craftclash-web-intern",
    company: "CraftClash Tech",
    companyTagline: "December 2026 Cohort",
    position: "Web Development Intern",
    domain: "Virtual Web Development",
    duration: "1 Month",
    period: "December 1, 2026 – December 31, 2026",
    issueDate: "November 23, 2026",
    workMode: "Remote",
    referenceLabel: "Ref ID",
    referenceId: "CCT-OFR-2026-007",
    signatory: "Muhammad Usaid · Founder",
    summary:
      "Official internship offer for the December 2026 Cohort focused on practical, hands-on industry-relevant web projects.",
    documentUrl: "/documents/internships/craftclash-offer.pdf",
    previewImageUrl: "/documents/internships/craftclash-offer-preview.jpg",
    documentType: "pdf",
    downloadFilename: "CraftClash-Tech-Internship-Offer-Shehzal-Ijaz.pdf",
    accentColor: "#E85D2A",
    brandEmblem: "craftclash",
  },
  {
    id: "codealpha-fullstack-intern",
    company: "CodeAlpha",
    companyTagline: "Your Dream Our Passion",
    position: "Full Stack Development Intern",
    domain: "Full Stack Development",
    duration: "1 Month",
    period: "1st December 2026 – 30th December 2026",
    issueDate: "28th December 2026",
    workMode: "Virtual / Online",
    referenceLabel: "Student ID",
    referenceId: "CA/DF1/446454",
    location: "Lucknow, U.P",
    signatory: "Swati Srivastava · Co-Founder & CEO",
    summary:
      "Official internship offer selecting Shehzal Ijaz for the Virtual Full Stack Development Internship involving practical full stack assignments and projects.",
    documentUrl: "/documents/internships/codealpha-offer.jpg",
    previewImageUrl: "/documents/internships/codealpha-offer.jpg",
    documentType: "image",
    downloadFilename: "CodeAlpha-Internship-Offer-Shehzal-Ijaz.jpg",
    accentColor: "#0284C7",
    brandEmblem: "codealpha",
  },
];

export const contactInfo: ContactInfo = {
  email: "shehzalijaz398@gmail.com",
  phone: "+92 329 2231430",
  whatsappUrl: "https://wa.me/923292231430",
  location: "Baldia Town, Karachi, Pakistan",
  languages: ["Urdu", "English"],
  status:
    "Open to full stack development collaborations, AI-native engineering consulting, and leadership opportunities.",
  socials: personalInfo.socials,
};

export interface ResumeDocumentData {
  fullName: string;
  headline: string;
  pdfUrl: string;
  downloadFilename: string;
  fileSizeLabel: string;
  pageCount: number;
  pages: Array<{
    pageNumber: number;
    imageUrl: string;
    width: number;
    height: number;
  }>;
  aboutMe: string;
  contact: {
    phone: string;
    email: string;
    location: string;
  };
  skills: string[];
  languages: string[];
  education: {
    period: string;
    institution: string;
    degree: string;
    score: string;
  };
  experience: {
    period: string;
    role: string;
    company: string;
    description: string;
  };
}

export const resumeDocument: ResumeDocumentData = {
  fullName: "Shehzal Ijaz",
  headline: "Web Developer",
  pdfUrl: "/documents/Shehzal-Ijaz-CV.pdf",
  downloadFilename: "Shehzal-Ijaz-CV.pdf",
  fileSizeLabel: "253 KB",
  pageCount: 1,
  pages: [
    {
      pageNumber: 1,
      imageUrl: "/documents/shehzal-ijaz-cv-page-1.jpg",
      width: 1489,
      height: 2106,
    },
  ],
  aboutMe:
    "I am a motivated and hardworking professional with a passion for technology, problem-solving, and continuous learning. I am eager to apply my skills, contribute to a team, and grow professionally.",
  contact: {
    phone: "+923292231430",
    email: "shehzalijaz398@gmail.com",
    location: "Baldia Town , Karachi , Pakistan",
  },
  skills: [
    "JavaScript (ES6+)",
    "Wordpress",
    "HTML",
    "CSS",
    "AI-Native Engineering & AI Coding Tools",
    "Git & GitHub",
    "Bootstrap",
  ],
  languages: ["English", "Urdu"],
  education: {
    period: "(2022 -2024)",
    institution: "AMEER CHISHTY PUBLIC HIGH SCHOOL",
    degree: "Matric",
    score: "75%",
  },
  experience: {
    period: "(2025 -2026) Present",
    role: "SENIOR WEB DEVELOPMENT",
    company: "DORLD (PRIVATE) LIMITED",
    description:
      "Working as a Senior Full Stack Web Developer and Team Lead at Dorld Private Limited, leading development teams and building scalable, high-performance web applications. Responsible for end-to-end product development, system architecture, frontend and backend development, API integration, database optimization, and deployment. Actively leverage AI-powered coding tools to accelerate development, solve complex technical challenges, automate repetitive tasks, and deliver high-quality solutions in less time. Collaborate with cross-functional teams, mentor developers, make technical decisions, and ensure code quality, application performance, and timely project delivery.",
  },
};

/**
 * Client Testimonials / Reviews
 * Draft entries (`status: "draft"`) remain hidden from production builds automatically.
 * Once Raja Mubashir approves his final quote and rating, update:
 *   status: "approved",
 *   ratingStatus: "confirmed",
 */
export const testimonials: TestimonialItem[] = [
  {
    id: "raja-mubashir-ma-store",
    clientName: "Raja Mubashir",
    storeName: "MA Store",
    projectType: "Shopify Store Development",
    projectLabel: "Shopify E-commerce Store",
    websiteUrl: "https://ukcreationstudio.co.uk/",
    photoUrl: "/images/clients/raja-mubashir.jpg",
    proposedRating: 5,
    ratingStatus: "pending",
    status: "draft",
    quote:
      "Working with Shehzal was a great experience. He developed my Shopify store with a professional design and a smooth shopping experience. He understood my requirements and delivered a solution that matched my expectations. I appreciate his dedication, communication, and attention to detail.",
  },
  {
    id: "ch-sunain-haider-seeno-wares",
    clientName: "CH Sunain Haider",
    storeName: "Seeno Wears",
    projectType: "E-commerce Website Development",
    projectLabel: "E-commerce Storefront",
    websiteUrl: "https://seeno-wares-shopping-street.lovable.app/",
    photoUrl: "/images/clients/ch-sunain-haider.jpg",
    proposedRating: 5,
    ratingStatus: "pending",
    status: "draft",
    quote:
      "Working with Shehzal on my Seeno Wears e-commerce store was a great experience. He created a modern and user-friendly online shopping website with a professional design. I appreciate his effort, creativity, and dedication throughout the project.",
  },
  {
    id: "ch-waseem-ijaz-restaurant",
    clientName: "Ch Waseem Ijaz",
    storeName: "Your Name Restaurant",
    projectType: "Restaurant Website Development",
    projectLabel: "Restaurant Website",
    websiteUrl: "https://ws-fastfood.netlify.app/",
    photoUrl: "/images/clients/ch-waseem-ijaz.jpg",
    proposedRating: 5,
    ratingStatus: "pending",
    status: "draft",
    quote:
      "Shehzal did an excellent job developing the Your Name Restaurant website. The website has a modern design, smooth navigation, and a professional look that represents the restaurant well. I appreciate his creativity, hard work, and commitment to delivering a quality result.",
  },
];
