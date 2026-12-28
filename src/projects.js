// Each story is ordered by relevance. The first frame is the supplied project cover.
export const projects = [
  {
    id: "pulse",
    name: "Pulse",
    field: "Predictive maintenance",
    categories: ["AI/ML", "Software"],
    question: "How many alerts should one CPU spike trigger?",
    summary:
      "A device reporting every five seconds can flood a dashboard with the same warning. I built Pulse to group repeated readings into one incident and show what changed before it started.",
    result:
      "On synthetic telemetry, a random forest classified faults with 97.2% accuracy across 8,000 test readings.",
    tools: ["Python", "FastAPI", "scikit-learn", "WebSockets"],
    repo: "predictive-maintenance-system",
    demo: "https://predictivemaintenancesystemone.vercel.app/login",
    demoLabel: "Live demo (login)",
    slides: [
      ["cover", "Pulse monitors computer health and flags unusual behavior."],
      [
        "device-telemetry",
        "CPU usage climbed to 96% while memory stayed close to 58%. The trace helps isolate the bottleneck.",
      ],
      [
        "alert-grouping",
        "Ten consecutive threshold breaches from one device create one incident. It closes when the readings recover.",
      ],
      [
        "model-comparison",
        "I compared five models on synthetic data, measuring precision, recall, and inference time alongside accuracy.",
      ],
    ],
  },
  {
    id: "retail-insights",
    name: "Retail Insights",
    field: "Retail customer platform",
    categories: ["Analytics"],
    question: "Who’s likely to stop buying, and what’s at stake?",
    summary:
      "A month between orders is normal for some customers and a warning for others. I built a dashboard that compares each buyer’s recent activity with their own ordering history.",
    result:
      "Across 1.07 million transaction lines, the top customer segment accounted for 71.4% of revenue linked to known customers.",
    tools: ["SQL", "Python", "React", "PostgreSQL"],
    repo: "retail-customer-platform",
    demo: "https://retail-customer-platform.onrender.com/",
    slides: [
      [
        "cover",
        "Retail Insights connects sales trends with buying habits and the risk of losing repeat customers.",
      ],
      [
        "monthly-sales",
        "The monthly view separates sales from cancellations and marks the partial final month in Online Retail II.",
      ],
      [
        "customer-segments",
        "I grouped customers by recency, frequency, and spending. The top group generated £11.63M of the £16.29M linked to customer IDs.",
      ],
      [
        "churn-risk",
        "I combined churn probability with customer value to estimate revenue at risk. The model reached a ROC AUC of 0.807.",
      ],
    ],
  },
  {
    id: "perch",
    name: "Perch",
    field: "Drone security agent",
    categories: ["Software"],
    question: "Did the blue pickup come back?",
    summary:
      "The same truck appears in fifteen patrol frames. I built a browser-based analyst that follows a vehicle across captioned frames and ties each answer to the evidence in a simulated logistics park.",
    result:
      "Perch reconstructs two visits, with a confirmed exit between them. Every sighting stays searchable.",
    tools: ["TypeScript", "React", "IndexedDB", "Node.js"],
    repo: "drone_security_agent",
    demo: "https://drone-security-analyst.netlify.app/",
    slides: [
      ["cover", "Perch turns a simulated patrol into a searchable timeline of events."],
      [
        "night-patrol",
        "The replay connects each alert in the activity feed to its supporting frame and timestamp.",
      ],
      [
        "vehicle-history",
        "The truck enters, leaves, and returns. Perch links all three events so a reviewer can check the sequence.",
      ],
      [
        "safety-alerts",
        "A frame caption reports smoke and flames. Perch surfaces a possible fire for a human reviewer to investigate.",
      ],
    ],
  },
  {
    id: "veriquery",
    name: "VeriQuery",
    field: "Document search & Q&A",
    categories: ["AI/ML", "Software"],
    question: "Which sentence in a policy answers my question?",
    summary:
      "People ask about rescheduling. A policy might call it a booking change. I built a search tool that matches questions to passages by meaning and shows the source next to the answer.",
    result: "The search index covers over 10,000 pages and retrieves passages in under a second.",
    tools: ["Python", "LangChain", "FAISS", "FastAPI"],
    repo: "VeriQuery",
    slides: [
      ["cover", "VeriQuery brings a plain-language question and its supporting document together."],
      [
        "document-upload",
        "The parser breaks a sample policy into five passages while keeping the clause headings intact.",
      ],
      [
        "semantic-search",
        "A question about rescheduling retrieves the booking changes clause, even though the wording differs.",
      ],
      [
        "answer-evidence",
        "The sample answer gives the 48-hour notice period alongside the passage that establishes it.",
      ],
    ],
  },
  {
    id: "sentinelai",
    name: "SentinelAI",
    field: "Multi-agent incident analysis",
    categories: ["AI/ML", "Software", "Analytics"],
    question: "Checkout is slow. What should the on-call engineer check first?",
    summary:
      "I built a reliability copilot that compares logs and metrics with runbooks and past incidents. Five agents rank possible causes, cite the evidence, and leave remediation decisions to the engineer.",
    result:
      "In 54 held-out scenarios, the correct cause ranked first 49 times and appeared in the top three 53 times.",
    tools: ["Python", "LangGraph", "Qdrant", "scikit-learn"],
    repo: "multiagent_RCA_copilot",
    slides: [
      [
        "cover",
        "SentinelAI helps on-call engineers investigate incidents and evaluate likely root causes.",
      ],
      [
        "incident-triage",
        "In a simulated checkout incident, latency rises as the database connection pool fills up.",
      ],
      [
        "ranked-diagnosis",
        "The copilot ranks connection pool exhaustion first and links to a mitigation runbook. The engineer must approve any action.",
      ],
      [
        "benchmark",
        "I tested the copilot on 36 synthetic incidents and 18 scenarios adapted from public postmortems. One case fell outside the top three.",
      ],
    ],
  },
];
