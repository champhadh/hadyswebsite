// Central content for the site. Edit these arrays to update the pages.

export const experience = [
  {
    role: "Founder & Software Engineer",
    company: "CramyAI",
    date: "Feb. 2026 - May 2026 · Markham, ON",
    logo: "/images/cramyai.png",
    description:
      "Built and launched an AI study-prep app on the App Store with Next.js, React Native, SwiftUI, Supabase, and the OpenAI API.",
  },
  {
    role: "Jr. Security Analyst",
    company: "Zartek Global Cybersecurity Network",
    date: "May 2023 - Aug. 2023 · Toronto, ON",
    logo: "/images/company.png",
    description:
      "Ran vulnerability assessments and SIEM monitoring, automating log parsing in Python to cut analysis time 40%.",
  },
];

export const education = [
  {
    role: "B.Sc. Computer Science",
    company: "Wilfrid Laurier University — Waterloo, ON",
    date: "Graduated",
    logo: "/images/Laurier_univ_ca_seal.png",
  },
];

export const certifications = [
  {
    role: "Google Cybersecurity Certificate",
    company: "Coursera",
    date: "2024",
    href: "https://coursera.org/share/e4a7a989f3af4de30c261fea455edd3b",
  },
];

export const projects = [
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
