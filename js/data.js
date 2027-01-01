/* ==========================================================================
   PORTFOLIO DATA (js/data.js)
   ==========================================================================
   Edit ONLY this file to change text, links, projects, skills, tools,
   journey milestones, or contact details across the entire website.
   Save the file and refresh index.html to see your changes immediately.
   ========================================================================== */

const PORTFOLIO_DATA = {
  /* === BRAND & PERSONAL INFO === */
  brand: {
    monogram: "F.",
    name: "Fariz.",
    fullName: "Muhammad Fariz Nazarudin",
    greeting: "HI, I'M",
    tagline: "INVENTORY CONTROL, DATA ANALYSIS & PROCESS IMPROVEMENT.",
    intro:
      "I bridge manufacturing operations, data, and technology to improve business processes.",
    heroAside: "Turning inventory data into clearer operational decisions.",
    ctaText: "EXPLORE MY WORK",
    ctaHref: "#work",
    connectText: "LET'S CONNECT",
    connectHref: "#contact",
  },

  /* === NAVIGATION LINKS ===
     Keep href matching the section id in index.html (#home, #work, etc.). */
  navLinks: [
    { number: "01.", label: "HOME", href: "#home", target: "home" },
    { number: "02.", label: "WORK", href: "#work", target: "work" },
    { number: "03.", label: "ABOUT", href: "#about", target: "about" },
    { number: "04.", label: "JOURNEY", href: "#journey", target: "journey" },
    { number: "05.", label: "CONTACT", href: "#contact", target: "contact" },
  ],

  /* === SOCIAL LINKS ===
     Supported icon keys: "github", "linkedin", "email" */
  socials: [
    {
      name: "GitHub",
      icon: "github",
      url: "https://github.com/muhfarnaz",
      ariaLabel: "Visit Fariz on GitHub",
    },
    {
      name: "LinkedIn",
      icon: "linkedin",
      url: "https://www.linkedin.com/in/muhammad-fariz-nazarudin-599256309",
      ariaLabel: "Connect with Fariz on LinkedIn",
    },
    {
      name: "Email",
      icon: "email",
      url: "mailto:muhfarnaz@gmail.com",
      ariaLabel: "Send an email to Fariz",
    },
  ],

  /* === SELECTED WORK / PROJECTS SECTION (02.) ===
     Add or remove objects here to update the horizontal project slider.
     To use your own screenshot:
       1. Place the image inside /assets/images/ (example: inventory-model.jpg)
       2. Set image: "./assets/images/inventory-model.jpg"
     When image is empty (""), a built-in dark artwork matching visualType displays.
     Supported visualType values: "eclipse", "dashboard", "chat", "nodes", "pulse", "studio"
     NOTE: Work projects use company data — show methods only, never real
     material names, transaction data, internal formulas, or savings claims. */
  workSection: {
    number: "02.",
    titleLines: ["SELECTED", "WORK"],
    description:
      "Real problems from the shop floor and inventory system, approached with data, statistics, and structured problem solving.",
    viewAllText: "VIEW ALL PROJECTS",
  },

  projects: [
    {
      number: "01",
      title: "INVENTORY PLANNING MODEL",
      category: "SAFETY STOCK & ROP",
      description:
        "Alternative Safety Stock and Reorder Point models built from historical SAP data.",
      image: "",
      visualType: "dashboard",
      year: "2026",
      role: "Inventory Analysis & Mathematical Modeling",
      stack: ["Excel (Advanced)", "Power Query", "Statistics", "SAP ERP"],
      overview:
        "Developed and compared several Safety Stock and ROP approaches based on demand variability, lead-time uncertainty, service level, and operational risk assumptions, using historical SAP transaction data.",
      outcome:
        "In development — prepared as material for management discussion. Not yet implemented or validated through backtesting.",
      link: "",
      repo: "",
    },
    {
      number: "02",
      title: "MATERIAL TRACEABILITY",
      category: "A3 IMPROVEMENT",
      description:
        "Digital recording and reconciliation of material movement from Warehouse to Production.",
      image: "",
      visualType: "nodes",
      year: "2026",
      role: "A3 Project Leader (cross-functional team)",
      stack: ["A3 Problem Solving", "5 Whys", "Digital Recording", "Data Reconciliation"],
      overview:
        "Used an A3 report and 5 Whys analysis to find why material transfers between Warehouse and Production were hard to verify, then developed a digital recording approach to support cross-checking against SAP transactions.",
      outcome:
        "Supported traceability and the investigation of stock discrepancies; weekly verification continued during the observation period.",
      link: "",
      repo: "",
    },
    {
      number: "03",
      title: "BOM CONSUMPTION REVIEW",
      category: "STATISTICAL ANALYSIS",
      description:
        "Evaluating material consumption standards using Cycle Count data and IQR analysis.",
      image: "",
      visualType: "pulse",
      year: "2026",
      role: "Data Analysis & Improvement Proposal",
      stack: ["Cycle Count Data", "Quartile & IQR", "Excel", "SAP BOM"],
      overview:
        "Recurring gains in Cycle Count suggested that some BOM consumption standards were higher than actual usage. I analyzed weekly observations with quartiles and IQR as a basis for proposing parameter adjustments.",
      outcome:
        "One review was followed up with Product Costing and Master Data through to a BOM update.",
      link: "",
      repo: "",
    },
    {
      number: "04",
      title: "LIQUID MATERIAL MEASUREMENT",
      category: "APPLIED MATHEMATICS",
      description:
        "Estimating remaining liquid material in containers with solid geometry and density.",
      image: "",
      visualType: "eclipse",
      year: "2026",
      role: "Method Development",
      stack: ["Solid Geometry", "Liquid Density", "Volume-to-Weight", "Excel"],
      overview:
        "Evaluated earlier measurement formulas and developed a mathematical approach to estimate the volume and weight of material left in containers of varying dimensions.",
      outcome:
        "Method developed; field validation has not been claimed yet.",
      link: "",
      repo: "",
    },
    {
      number: "05",
      title: "PERSONAL PORTFOLIO",
      category: "WEB DEVELOPMENT",
      description:
        "This website — a lightweight portfolio built with plain HTML, CSS, and JavaScript.",
      image: "",
      visualType: "studio",
      year: "2027",
      role: "Design & Build (Editing AI Output)",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      overview:
        "A dark editorial portfolio with data-driven content, so every text, project, and skill can be edited from a single data file.",
      outcome: "Published on GitHub Pages.",
      link: "https://muhfarnaz.github.io/Landing-Page1",
      repo: "https://github.com/muhfarnaz/Landing-Page1",
    },
  ],

  /* === ABOUT ME SECTION (03.) === */
  about: {
    number: "03.",
    titleLines: ["ABOUT", "ME"],
    text: "I focus on solving real-world operational problems through data, analytical thinking, and technology. My work in Inventory Control and studies in Informatics Engineering allow me to connect manufacturing processes with data-driven approaches.",
    signatureText: "Fariz.",
    photo: "./assets/images/profile.png",
    photoAlt: "Portrait of Muhammad Fariz Nazarudin",
    quote: "Curiosity is my strongest superpower.",
    quoteAuthor: "FARIZ",
    badgeText: "LEARNING · ANALYZING · IMPROVING · ",
  },

  /* === SKILLS & TOOLS SECTION (04.) ===
     Supported icon keys: "brain", "python", "code", "design", "terminal", "react", "nextjs", "tailwind", "figma", "git" */
  skillsSection: {
    number: "04.",
    titleLines: ["SKILLS &", "TOOLS"],
    description:
      "The skills and tools I use to keep inventory accurate, analyze data, and improve processes.",
    ctaText: "EXPLORE JOURNEY",
    ctaHref: "#journey",
    centerMonogram: "F.",
  },

  skills: [
    {
      name: "Inventory Control",
      icon: "brain",
      note: "Stock Take, Cycle Count, reconciliation, Safety Stock & ROP.",
      ring: 3,
      angle: -90,
    },
    {
      name: "SAP ERP / EWM",
      icon: "terminal",
      note: "Material movement, BOM & yield checks, production variance.",
      ring: 2,
      angle: -6,
    },
    {
      name: "Data Analysis",
      icon: "python",
      note: "Statistical analysis, quartile & IQR, demand and lead-time analysis.",
      ring: 3,
      angle: 46,
    },
    {
      name: "Process Improvement",
      icon: "design",
      note: "A3 Problem Solving, Root Cause Analysis, 5 Whys.",
      ring: 2,
      angle: 132,
    },
    {
      name: "Web Development",
      icon: "code",
      note: "Basic web development with HTML, CSS, and JavaScript.",
      ring: 3,
      angle: 192,
    },
  ],

  /* === TOOLS LIST (1–4 dot proficiency level) ===
     Adjust levels honestly — be ready to explain them in an interview. */
  tools: [
    { name: "Microsoft Excel", icon: "terminal", level: 4 },
    { name: "Power Query", icon: "terminal", level: 3 },
    { name: "SAP ERP / EWM", icon: "code", level: 3 },
    { name: "VBA", icon: "code", level: 2 },
    { name: "Python", icon: "python", level: 2 },
    { name: "Power BI", icon: "brain", level: 1 },
    { name: "Git & GitHub", icon: "git", level: 2 },
  ],

  /* === JOURNEY TIMELINE SECTION (05.) === */
  journeySection: {
    number: "05.",
    titleLines: ["MY", "JOURNEY"],
    description:
      "From the workshop, to the production floor, to inventory control — learning at every step.",
  },

  journey: [
    {
      period: "APR 2026 — PRESENT",
      role: "Inventory Control Staff",
      place: "PT Corinthian Industries Indonesia",
      summary:
        "Managing Stock Take and Cycle Count, investigating differences between physical stock and SAP ERP/EWM, and analyzing material consumption, BOM, yield, and production variance.",
    },
    {
      period: "2025 — PRESENT",
      role: "Informatics Engineering Student (S1)",
      place: "Universitas Muhammadiyah Cirebon",
      summary:
        "Studying while working, with interest in data analytics, data management, and systems analysis. Member of the HIMA PDD division (design & publication).",
    },
    {
      period: "FEB 2024 — MAR 2026",
      role: "Production Operator",
      place: "PT Corinthian Industries Indonesia",
      summary:
        "Ran woodworking production processes by SOP, recorded material usage and output, and took part in Stock Opname.",
    },
    {
      period: "2020 — 2023",
      role: "High School (MIPA)",
      place: "SMA Negeri 1 Rajagaluh",
      summary:
        "Finished high school, then started working by helping at my brother's motorcycle workshop before my first formal job.",
    },
  ],

  /* === CONTACT SECTION (06.) === */
  contact: {
    number: "06.",
    titleLines: ["LET'S", "CONNECT"],
    headline: "Let's talk inventory, data, and improvement.",
    description:
      "I'm open to conversations about inventory control, supply chain analytics, ERP data, and process improvement — and to opportunities to keep learning.",
    email: "muhfarnaz@gmail.com",
    location: "Majalengka, West Java · Indonesia",
    availability: "Open to discussions & career opportunities",
    formSuccessTitle: "Message sent",
    formSuccessText:
      "Thank you — your message has been delivered. I'll get back to you soon.",
  },

  /* === SUPABASE CONFIG (Contact Form) === */
  supabase: {
    url: "https://tytgxbaarwhwcantwqwd.supabase.co",
    publishableKey: "sb_publishable_8PIv03szl2FIjKQPXkp8sw_MbDAysPd",
    table: "messages",
  },

  /* === FOOTER === */
  footer: {
    copyright: "© 2027 Muhammad Fariz Nazarudin. Built with curiosity.",
    backToTop: "BACK TO TOP",
  },
};
