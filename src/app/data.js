// Central content for the site. Edit these arrays to update the pages.

export const experience = [
  {
    role: "Freelance Full Stack Developer",
    company: "Clipstar",
    date: "Aug. 2026 to Aug. 2026 · Remote, Canada",
    logo: "/images/clipstar-icon.png",
    description:
      "Redesigned the entire platform UI/UX top to bottom, from the public site and brand system to the creator workspace, admin dashboard, and settings, for a platform that has tracked 28M+ views across 2,300+ clips from 88 creators. Built an automated payout system with PayPal (OAuth account linking) and USDC on Polygon through a crypto payments API. Integrated the Instagram, TikTok, and YouTube APIs to collect clip metrics for live view counts and earnings estimates. Built the notification system and automated email reminders. Cut response times by up to 63% by tracing redundant authorization checks and tightening Supabase queries.",
  },
  {
    role: "Software Developer",
    company: "Zartek Global Network",
    date: "Sep. 2024 to Aug. 2025 · Toronto, ON",
    logo: "/images/company.png",
    description:
      "Reduced manual security log review by 40% with Python scripts that cleaned records and surfaced patterns. Analyzed system events to separate anomalous activity from routine noise, used Python, REST APIs, and SQL to reconcile data between internal systems, and documented investigation steps so teammates could reproduce issues and confirm fixes.",
  },
  {
    role: "Resident Services Representative",
    company: "Canadian Student Living",
    date: "Aug. 2023 to Mar. 2024 · Waterloo, ON",
    logo: "/images/canadian-student-living.webp",
    description:
      "Resolved 20+ daily service requests at a 500+ unit property by verifying records and coordinating responses. Maintained 15+ active weekly cases in Entrata and summarized operational data in Excel and Power BI for staff without technical jargon.",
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
      "Built and run a headless ecommerce platform with custom checkout and subscriptions, generating sales. Integrated Shopify Storefront, Admin, and Customer Account APIs with OAuth and custom cart logic, secured orders with HMAC-verified webhooks, used Upstash Redis for sessions and rate limiting on Netlify, and added Meta Pixel and Conversions API tracking.",
  },
  {
    role: "Founder & Software Engineer",
    company: "CramyAI",
    date: "Feb. 2026 to Present",
    logo: "/images/cramyai.png",
    href: "https://cramyai.com",
    description:
      "Built an AI study app for web and mobile as sole engineer and shipped it to the Apple App Store, reaching 50+ active users. Generated 100+ study materials via the OpenAI API, stored in Supabase PostgreSQL with authentication. Currently rebuilding it with a new version in progress.",
  },
];

export const education = [
  {
    role: "Honours B.Sc. Computer Science",
    company: "Wilfrid Laurier University, Waterloo, ON",
    date: "Jun. 2026",
    logo: "/images/Laurier_univ_ca_seal.png",
  },
];

export const certifications = [
  {
    role: "Google Cybersecurity Professional Certificate",
    company: "Coursera",
    date: "Jul. 2024",
    href: "https://www.coursera.org/account/accomplishments/professional-cert/8GY7JHH4VJHH",
  },
];

export const projects = [
  {
    title: "CramyAI",
    category: "Full-Stack · AI Product · Feb. 2026 to Present",
    description:
      "AI study app for web and mobile. Shipped to the Apple App Store and reached 50+ active users. Generated 100+ study materials via the OpenAI API, stored in Supabase PostgreSQL with authentication. Now being rebuilt.",
    tech: "Next.js · React Native · TypeScript · Python · PostgreSQL · Supabase · OpenAI API",
    gitUrl: "",
    previewUrl: "https://cramyai.com",
  },
  {
    title: "PreMoss",
    category: "Full-Stack · Ecommerce · Sep. 2025 to Present",
    description:
      "Headless ecommerce platform with custom checkout and subscriptions. Shopify Storefront, Admin, and Customer Account APIs, HMAC-verified webhooks, Upstash Redis sessions and rate limiting on Netlify.",
    tech: "Next.js 16 · React 19 · TypeScript · Shopify APIs · Upstash Redis · Netlify",
    gitUrl: "",
    previewUrl: "https://premoss.com",
  },
  {
    title: "ClinicalInterviewIR",
    category: "Full-Stack · Information Retrieval · Feb. 2026 to Apr. 2026",
    description:
      "Team project: clinical interview retrieval system on FastAPI, n8n, Supabase, and a LiveKit frontend. Integrated Groq and Hugging Face models with ffmpeg audio processing, containerized with Docker Compose.",
    tech: "Python · FastAPI · n8n · Docker · Supabase · Groq · LiveKit",
    gitUrl: "https://github.com/lduncan1712/ClinicalInterviewIR",
    previewUrl: "",
  },
  {
    title: "Bone Fracture Detection",
    category: "Machine Learning · Jan. 2025 to Apr. 2025",
    description:
      "Team project: a convolutional neural network built in PyTorch that classifies medical images to detect bone fractures.",
    tech: "Python · PyTorch · CNN · Medical image classification",
    gitUrl: "https://github.com/wlu-labs/course-project-group-18/blob/master/reports/README.md",
    previewUrl: "",
  },
  {
    title: "Credit Card Fraud Detection API",
    category: "Machine Learning · Dec. 2024 to Feb. 2025",
    description:
      "Containerized FastAPI service that scores card transactions with a scikit-learn model at 0.95 ROC AUC.",
    tech: "Python · FastAPI · scikit-learn · Pandas · Docker",
    gitUrl: "https://github.com/champhadh/credit_card_fraud_detection",
    previewUrl: "",
  },
];

export const posts = [
  // Add posts here, e.g.:
  // { date: "June 2026", title: "Building my portfolio with Next.js", href: "/" },
];

// Shown on the home page. Keep to 3 so the section stays scannable.
export const featured = [
  {
    title: "CramyAI",
    metric: "Shipped to the App Store, 50+ users. Rebuilding now.",
    description:
      "AI study app for web and mobile. Sole engineer across Next.js, React Native, Supabase, and the release pipeline.",
    tech: "Next.js · React Native · TypeScript · Supabase · OpenAI API",
    logo: "/images/cramyai.png",
    links: [{ label: "cramyai.com", href: "https://cramyai.com" }],
  },
  {
    title: "PreMoss",
    metric: "Production ecommerce platform with real sales",
    description:
      "Headless Shopify storefront with custom checkout, subscriptions, HMAC verified webhooks, and Redis rate limiting.",
    tech: "Next.js 16 · React 19 · TypeScript · Shopify APIs · Upstash Redis",
    logo: "/images/premoss-icon.png",
    links: [{ label: "premoss.com", href: "https://premoss.com" }],
  },
  {
    title: "ClinicalInterviewIR",
    metric: "Team project, retrieval over clinical interviews",
    description:
      "FastAPI backend with an n8n workflow, Supabase storage, Groq and Hugging Face models, and a LiveKit frontend.",
    tech: "Python · FastAPI · n8n · Docker · Supabase · LiveKit",
    links: [
      {
        label: "github",
        href: "https://github.com/lduncan1712/ClinicalInterviewIR",
      },
    ],
  },
];
