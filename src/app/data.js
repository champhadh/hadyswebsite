// Central content for the site. Edit these arrays to update the pages.

export const experience = [
  {
    role: "Freelance Full Stack Developer",
    company: "Clipstar",
    date: "Aug. 2026 to Aug. 2026 · Remote, Canada",
    logo: "/images/clipstar-icon.png",
    description:
      "Worked on a live Next.js, TypeScript, Supabase, and PostgreSQL creator marketplace across frontend, backend, authentication, integrations, production reliability, and internal product workflows. Implemented Google OAuth and creator account flows, TikTok and multi-platform verification, and production work that improved anonymous pages by up to 63 percent and authenticated dashboards by 20 percent.",
  },
  {
    role: "Software Developer",
    company: "ZARTEK Global Network",
    date: "Sep. 2024 to Aug. 2025 · Toronto, ON",
    logo: "/images/company.png",
    description:
      "Translated cybersecurity, compliance, and business requirements into Python services, REST APIs, database integrations, validation workflows, logging, retries, access controls, and failure handling for internal technology systems.",
  },
  {
    role: "Resident Services Representative",
    company: "Canadian Student Living",
    date: "Aug. 2023 to Mar. 2024 · Waterloo, ON",
    logo: "/images/canadian-student-living.webp",
    description:
      "Served as a primary resident contact at a 500 plus unit student housing property, handling resident requests, maintaining accurate records, coordinating with staff and vendors, and resolving or escalating operational issues.",
  },
];

// Personal product shown on the Experience page under "projects"
export const productProjects = [
  {
    role: "Founder & Full Stack Developer",
    company: "PreMoss",
    date: "Sep. 2025 to Present",
    logo: "/images/premoss-icon.png",
    href: "https://premoss.com",
    description:
      "Built and currently maintain a production headless ecommerce platform using Next.js 16, React 19, TypeScript, Shopify APIs, Upstash Redis, and Netlify, with custom storefront, checkout, customer account, subscription, analytics, fulfillment, and backend workflows. Includes Shopify Storefront, Admin, and Customer Account API integrations, OAuth and protected account routes, custom cart and subscription logic, HMAC-verified order webhooks, Meta Pixel and Conversions API, Redis-backed sessions and rate limiting, and production deploys on Netlify.",
  },
  {
    role: "Founder & Software Engineer",
    company: "CramyAI",
    date: "Feb. 2026 to May 2026",
    logo: "/images/cramyai.png",
    description:
      "Built and launched a study application across web and mobile using Next.js, React Native, TypeScript, Python, PostgreSQL, Supabase, authentication, REST APIs, and production release workflows, reaching more than 50 active users and shipping to the Apple App Store.",
  },
];

export const education = [
  {
    role: "B.Sc. Computer Science",
    company: "Wilfrid Laurier University — Waterloo, ON",
    date: "Graduated June 2026",
    logo: "/images/Laurier_univ_ca_seal.png",
  },
];

export const certifications = [
  {
    role: "Google Cybersecurity Professional Certificate",
    company: "Coursera",
    date: "Jul. 2024",
    href: "https://coursera.org/share/e4a7a989f3af4de30c261fea455edd3b",
  },
];

export const projects = [
  {
    title: "CramyAI",
    category: "Full-Stack · AI Product",
    description:
      "AI study-preparation app with Python/PostgreSQL backend, REST APIs, authentication, role-based access, and web/mobile clients — launched with real users.",
    tech: "Python · Next.js · React Native · SwiftUI · PostgreSQL · Supabase · Docker",
    gitUrl: "",
    previewUrl: "",
  },
  {
    title: "Pathfinder",
    category: "Graph Algorithms",
    description:
      "An interactive pathfinding visualizer for BFS, DFS, Dijkstra's, and A* — place walls, set start/end nodes, and watch the algorithms run step by step.",
    tech: "Next.js · TypeScript · Tailwind",
    gitUrl: "https://github.com/champhadh/pathfinder",
    previewUrl: "",
  },
  {
    title: "Credit Card Fraud Detection",
    category: "Machine Learning",
    description:
      "A fraud detection API that returns a fraud probability and prediction for credit card transactions, served from a trained ML model via FastAPI and Docker.",
    tech: "Python · Scikit-learn · FastAPI · Docker",
    gitUrl: "https://github.com/champhadh/credit_card_fraud_detection",
    previewUrl: "",
  },
  {
    title: "JunoC",
    category: "Compilers",
    description:
      "A Java 1.3 to machine code compiler written in Java and C++, covering lexing, parsing, and code generation down to assembly.",
    tech: "Java · C++ · Assembly",
    gitUrl: "https://github.com/champhadh/JunoC",
    previewUrl: "",
  },
  {
    title: "Bone Fracture Detection (X-Ray)",
    category: "Computer Vision",
    description:
      "A deep learning model that detects bone fractures from X-ray images, trained to classify and localize fractures to assist medical diagnosis.",
    tech: "Jupyter Notebook · Python",
    gitUrl: "https://github.com/wlu-labs/course-project-group-18",
    previewUrl: "",
  },
];

export const posts = [
  // Add posts here, e.g.:
  // { date: "June 2026", title: "Building my portfolio with Next.js", href: "/" },
];
