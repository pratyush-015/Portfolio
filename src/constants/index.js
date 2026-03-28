const navLinks = [
  { name: "Work", link: "#work" },
  { name: "Experience", link: "#experience" },
  { name: "Skills", link: "#skills" },
  { name: "Certifications", link: "#certifications" },
  { name: "Achievements", link: "#achievements" },
];

const words = [
  { text: "AI/ML", imgPath: "/images/ideas.svg" },
  { text: "Models", imgPath: "/images/concepts.svg" },
  { text: "Systems", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "AI/ML", imgPath: "/images/ideas.svg" },
  { text: "Models", imgPath: "/images/concepts.svg" },
  { text: "Systems", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 10, suffix: "+", label: "Projects Built" },
  { value: 600, suffix: "+", label: "DSA Problems Solved" },
  { value: 4, suffix: "", label: "Internships Completed" },
  { value: 25, suffix: "/9913", label: "KDAG Hackathon Rank" },
];

const logoIconsList = [
  { imgPath: "/images/logos/company-logo-1.png" },
  { imgPath: "/images/logos/company-logo-2.png" },
  { imgPath: "/images/logos/company-logo-3.png" },
  { imgPath: "/images/logos/company-logo-4.png" },
  { imgPath: "/images/logos/company-logo-5.png" },
  { imgPath: "/images/logos/company-logo-6.png" },
  { imgPath: "/images/logos/company-logo-7.png" },
  { imgPath: "/images/logos/company-logo-8.png" },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "AI/ML Engineering",
    desc: "Building deep learning pipelines, multimodal models, and predictive systems using PyTorch and scikit-learn.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Full-Stack Development",
    desc: "Developing end-to-end web applications with React, Node.js, Firebase, and Docker.",
  },
  {
    imgPath: "/images/time.png",
    title: "EE & Embedded Systems",
    desc: "Hands-on with Arduino, power systems, control systems, and defense electronics from real-world internships.",
  },
];

const techStackImgs = [
  { name: "Python", imgPath: "/images/logos/python.svg" },
  { name: "React", imgPath: "/images/logos/react.png" },
  { name: "Node.js", imgPath: "/images/logos/node.png" },
  { name: "Three.js", imgPath: "/images/logos/three.png" },
  { name: "Git", imgPath: "/images/logos/git.svg" },
];

const techStackIcons = [
  {
    name: "Python",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "React",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Node.js",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Three.js",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Git",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review: "",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo3.png",
    title: "SN BOSE Summer Intern",
    date: "June 2026 – July 2026",
    company: "NIT Silchar",
    responsibilities: [
      "Developed an AI-based predictive maintenance system for computer systems and IoT devices by designing a time-series data pipeline for real-time monitoring, preprocessing, and anomaly detection using system metrics and sensor data.",
      "Implemented and evaluated machine learning and deep learning models (Isolation Forest, LSTM, Autoencoders) to identify abnormal system behavior, optimize performance, and enable early fault prediction.",
      "Built a scalable monitoring platform with a web-based dashboard for real-time visualization, alert generation, and system health analysis, with a focus on research-oriented experimentation and model comparison.",
    ],
  },
  {
    review: "",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "Industrial Trainee",
    date: "May 2025 – July 2025",
    company: "Bharat Electronics Limited, Navi Mumbai",
    responsibilities: [
      "Gained end-to-end exposure to defense electronics manufacturing including Power, Data, and RF cable assembly, and EMI/EMC testing.",
      "Applied RF testing techniques — VSWR and insertion-loss measurement — using Spectrum Analyzer and Cable Harness Tester.",
      "Assisted in AutoCAD-based sub-assembly drawings and BOM preparation; leveraged SAP ERP for project data management.",
    ],
  },
  {
    review: "",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Winter Research Intern",
    date: "Dec 2024 – Jan 2025",
    company: "IEEE Silchar Subsection",
    responsibilities: [
      "Engineered a dual-axis solar tracking system using Arduino UNO, LDR sensor array, and PWM-controlled servo motors.",
      "Implemented real-time sensor feedback control, achieving 40–45% increase in energy output over static panels.",
      "Optimized tracking algorithms for improved angular precision and seasonal adaptability.",
    ],
  },
];

const expLogos = [
  { name: "logo1", imgPath: "/images/logo1.png" },
  { name: "logo2", imgPath: "/images/logo2.png" },
  { name: "logo3", imgPath: "/images/logo3.png" },
];

const projects = [
  {
    title: "Flood Detection & Localization",
    subtitle: "IBM ANRF AISEHack 2026 — Top 10 on Leaderboard",
    date: "Feb 2026 – Mar 2026",
    desc: "Deep learning pipeline to detect flood-affected regions from multispectral and SAR satellite imagery using IBM's Prithvi geospatial foundation model. Fine-tuned with TerraTorch and PyTorch on 512×512 multi-channel satellite patches.",
    tags: ["Python", "PyTorch", "TerraTorch", "Geospatial AI", "Remote Sensing"],
    link: "https://github.com/pratyush-015",
  },
  {
    title: "Smart Product Pricing",
    subtitle: "Multimodal Regression Pipeline",
    date: "Sept 2025 – Nov 2025",
    desc: "Multimodal deep learning model combining EfficientNet image encoder and GloVe-initialized GRU text embeddings to predict optimal product prices over 75K+ data points.",
    tags: ["Python", "PyTorch", "EfficientNet", "GloVe", "scikit-learn"],
    link: "https://github.com/pratyush-015",
  },
  {
    title: "MedVault",
    subtitle: "Full-Stack Healthcare Management System",
    date: "Dec 2024 – Jan 2025",
    desc: "Secure healthcare system with Firebase Auth, Firestore, and FHIR APIs improving multi-hospital scheduling efficiency by 40%. Dockerized with OpenMap API for location-based provider lookup.",
    tags: ["JavaScript", "React", "Firebase", "Docker", "FHIR APIs"],
    link: "https://github.com/pratyush-015",
  },
  // {
  //   title: "ManuSense AI",
  //   subtitle: "Predictive Maintenance Desktop App",
  //   date: "June 2025 – Present",
  //   desc: "Desktop application to monitor machine health and forecast Remaining Useful Life (RUL) using ML regression on NASA's Turbofan Engine Dataset with real-time visualization.",
  //   tags: ["Python", "Tkinter", "scikit-learn", "Pandas", "Matplotlib"],
  //   link: "https://github.com/pratyush-015",
  // },
];

// ─── CERTIFICATIONS ───────────────────────────────────────────────────────────
const certifications = [
  // DSA / Dev Track
  {
    title: "Harvard University CS50x 2026",
    issuer: "Harvard University, Massachusetts",
    date: "May 2026",
    category: "DSA/Dev",
    color: "#A41034",
    emoji: "🎓",
    verifyLink: "https://ninjasfiles.s3.amazonaws.com/certificate-802926-7bcba59e2c0d480f91d49d0498adfcb6.pdf",
  },
  {
    title: "PHP and MySQL for Web Application & Web Development",
    issuer: "Udemy",
    date: "Apr 2026",
    category: "DSA/Dev",
    color: "#A435F0",
    emoji: "🐬",
    verifyLink: "https://ninjasfiles.s3.amazonaws.com/certificate-802926-7bcba59e2c0d480f91d49d0498adfcb6.pdf",
  },
  {
    title: "Foundations of Web Development",
    issuer: "Udemy",
    date: "Apr 2026",
    category: "DSA/Dev",
    color: "#A435F0",
    emoji: "🛜",
    verifyLink: "https://ninjasfiles.s3.amazonaws.com/certificate-802926-7bcba59e2c0d480f91d49d0498adfcb6.pdf",
  },
  {
    title: "OOPs in C++ Guided Path",
    issuer: "Code360 by CodingNinjas",
    date: "Apr 2025",
    category: "DSA/Dev",
    color: "#F5A623",
    emoji: "💻",
    verifyLink: "https://ninjasfiles.s3.amazonaws.com/certificate-802926-7bcba59e2c0d480f91d49d0498adfcb6.pdf",
  },
  // AI/ML Track
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "Sept 2025",
    category: "AI/ML",
    color: "#054ADA",
    emoji: "🤖",
    verifyLink: "https://www.credly.com/badges/e7332a6b-9299-4afb-ab39-6ed21304b157",
  },
  {
    title: "OCI 2025 Certified Data Science Professional",
    issuer: "Oracle University",
    date: "Aug 2025",
    category: "AI/ML",
    color: "#C74634",
    emoji: "☁️",
    verifyLink: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=E12A4C3BA10CCB72B71516486B243925CC69FB8109D8FD932AAF79D9F952FD25",
  },
  {
    title: "Data Analyst Certification",
    issuer: "OneRoadmap",
    date: "Oct 2025",
    category: "AI/ML",
    color: "#6C3FC5",
    emoji: "📊",
    verifyLink: "https://oneroadmap.io/skills/da/certificate/CERT-2EFEDDEC",
  },
  {
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    date: "Mar 2025",
    category: "AI/ML",
    color: "#FF6C37",
    emoji: "🔌",
    verifyLink: "https://badges.parchment.com/public/assertions/Rhz82VcbR9O-J0JZ2Ue4mg?identity__email=pratyushdeoghare48%40gmail.com",
  },
  // Core / EE Track
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "Mar 2026",
    category: "Core/EE",
    color: "#1BA0D7",
    emoji: "🌐",
    verifyLink: "https://www.credly.com/badges/800cd1aa-92f7-4acb-92d4-301664015cdc/public_url",
  },
  {
    title: "MATLAB Onramp",
    issuer: "MathWorks",
    date: "Mar 2026",
    category: "Core/EE",
    color: "#0076A8",
    emoji: "⚙️",
    verifyLink: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=8c3b8c3d-c940-433e-a922-241a8de74b9a&",
  },
  {
    title: "MATLAB Coding Practices for Efficiency & Performance",
    issuer: "MathWorks",
    date: "Apr 2025",
    category: "Core/EE",
    color: "#0076A8",
    emoji: "📐",
    verifyLink: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=c0943c72-f80b-4710-90c8-ed2ed08e45d2&",
  },
  {
    title: "Introduction to Linear Algebra with MATLAB",
    issuer: "MathWorks",
    date: "Apr 2025",
    category: "Core/EE",
    color: "#0076A8",
    emoji: "📈",
    verifyLink: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=eeb985ad-1266-4678-a4a0-c44638a2c24e&",
  },

];

// ─── ACHIEVEMENTS ─────────────────────────────────────────────────────────────
const achievements = [
  {
    type: "achievement",
    icon: "🏆",
    title: "KDAG Data Science Hackathon",
    subtitle: "IIT Kharagpur — AIR 25 / 9,913 participants",
    year: "2025",
    color: "#f59e0b",
  },
  {
    type: "achievement",
    icon: "🥇",
    title: "Postman API Hackathon 4.0",
    subtitle: "BITS Pilani — Top-reviewed solution",
    year: "2024",
    color: "#FF6C37",
  },
  {
    type: "achievement",
    icon: "🎯",
    title: "MathWorks Cody Challenge",
    subtitle: "Finalist — Completed 6 advanced MATLAB challenges",
    year: "2025",
    color: "#0076A8",
  },
  {
    type: "achievement",
    icon: "💻",
    title: "500+ DSA Problems",
    subtitle: "LeetCode & competitive programming platforms",
    year: "2023–Present",
    color: "#22c55e",
  },
  {
    type: "achievement",
    icon: "🤖",
    title: "IBM AISEHack 2026",
    subtitle: "Top 10 on Leaderboard — Geospatial AI track",
    year: "2026",
    color: "#054ADA",
  },
  {
    type: "leadership",
    icon: "⚡",
    title: "RoboSoccer — Team Lead",
    subtitle: "Technoesis, NIT Silchar — Led 6-member bot design team",
    year: "2025–2026",
    color: "#8338ec",
  },
];

const socialImgs = [
  {
    name: "github",
    imgPath: "/images/github.png",
    link: "https://github.com/pratyush-015",
  },
  {
    name: "leetcode",
    imgPath: "/images/leetcode.png",
    link: "https://leetcode.com/u/pratyush_0098",
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
    link: "https://www.linkedin.com/in/pratyush-deoghare",
  },
  {
    name: "email",
    imgPath: "/images/email.png",
    link: "mailto:pratyushdeoghare48@gmail.com",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  projects,
  certifications,
  achievements,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};