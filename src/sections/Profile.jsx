import "./Achievements.css";
import { useState } from "react";
import {
  ExternalLink,
  Award,
  BarChart3,
  BrainCircuit,
  ChevronDown,
  Code2,
  Download,
  FileText,
  GitPullRequest,
  Medal,
  Server,
  Trophy,
} from "lucide-react";
import { asset } from "../media";
import { credentials } from "../credentials";
import { Heading, Tags } from "../components/Shared";

const skills = [
  [
    Code2,
    "Software Development",
    ["Python", "C/C++", "JavaScript", "React", "Node.js", "Express", "FastAPI", "REST APIs"],
  ],
  [
    BrainCircuit,
    "AI/ML Engineering",
    ["PyTorch", "TensorFlow", "scikit-learn", "LangChain", "FAISS", "RAG"],
  ],
  [
    BarChart3,
    "Data Analytics",
    ["SQL", "pandas", "NumPy", "Power BI", "Matplotlib", "PostgreSQL", "MySQL"],
  ],
  [Server, "Infrastructure & Tools", ["Docker", "Kubernetes", "Kafka", "Redis", "Linux", "Git", "Postman"]],
];

export function Skills() {
  return (
    <section id="skills" className="wrap block" aria-labelledby="skills-title">
      <Heading id="skills-title">My Tech Stack &amp; Skills</Heading>
      <div className="skill-grid">
        {skills.map(([Icon, label, list]) => (
          <article key={label}>
            <h3>
              <Icon size={24} />
              {label}
            </h3>
            <Tags items={list} />
          </article>
        ))}
      </div>
    </section>
  );
}

const tracks = ["All", "AI/ML & Data", "Development"];
const byTrack = {
  "AI/ML & Data": ["IBM SkillsBuild", "OneRoadmap", "Oracle University"],
  Development: [
    "Cisco Networking Academy",
    "Postman",
    "Code360 by CodingNinjas",
    "Harvard University",
    "Udemy",
  ],
};

export function Certifications() {
  const [track, setTrack] = useState("All");
  const [all, setAll] = useState(false);
  const filtered =
    track === "All" ? credentials : credentials.filter((c) => byTrack[track].includes(c.issuer));
  return (
    <section id="certifications" className="wrap block" aria-labelledby="certifications-title">
      <div className="section-head">
        <Heading id="certifications-title">Certifications &amp; Licenses</Heading>
        <div className="filters" role="group" aria-label="Filter certifications">
          {tracks.map((item) => (
            <button
              key={item}
              aria-pressed={item === track}
              onClick={() => {
                setTrack(item);
                setAll(false);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <ul className="credentials" id="credentials-list" aria-live="polite">
        {filtered.slice(0, all ? filtered.length : 6).map((c) => (
          <li key={c.title}>
            <Award aria-hidden="true" size={25} />
            <div>
              <h3>{c.title}</h3>
              <p>
                {c.issuer} · {c.date}
              </p>
            </div>
            {c.url && (
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${c.title} certificate`}
                title="View credential"
              >
                <ExternalLink size={19} />
              </a>
            )}
          </li>
        ))}
      </ul>
      {filtered.length > 6 && (
        <button
          className="link more"
          aria-expanded={all}
          aria-controls="credentials-list"
          onClick={() => {
            if (all) document.getElementById("certifications").scrollIntoView();
            setAll(!all);
          }}
        >
          {all ? "Show fewer" : `View all ${filtered.length} credentials`} <ChevronDown size={18} />
        </button>
      )}
    </section>
  );
}

const highlights = [
  [Trophy, "IIT Kharagpur Data Science Hackathon", "Ranked 25th out of 9,913 participants.", "2025"],
  [BarChart3, "International Quant Championship", "Placed in the top 10% of participants.", "2026"],
  [
    Medal,
    "IBM ANRF AISEHack",
    "Reached the top 10 on the geospatial AI leaderboard with a flood mapping model.",
    "2026",
  ],
  [Code2, "Competitive Programming", "Reached a peak LeetCode contest rating of 1,619.", "LeetCode"],
  [
    GitPullRequest,
    "Open Source Contributor",
    "Contributed through GirlScript Summer of Code and NxtWave Summer of Code.",
    "2025–26",
  ],
  [Award, "Postman API Hackathon 4.0", "Earned a top review for an API solution at BITS Pilani.", "2024"],
];

export function Achievements() {
  return (
    <section className="wrap block" id="achievements" aria-labelledby="achievements-title">
      <Heading id="achievements-title">Achievements &amp; Leadership</Heading>
      <ul className="achievements">
        {highlights.map(([Icon, title, subtitle, year]) => (
          <li key={title}>
            <div className="achievement-top">
              <div className="achievement-emblem" aria-hidden="true">
                <Icon size={23} />
              </div>
              <span>{year}</span>
            </div>
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Resume() {
  return (
    <section className="wrap block resume" id="resume" aria-labelledby="resume-title">
      <div>
        <Heading id="resume-title">My Résumé</Heading>
        <p>B.Tech · NIT Silchar · Class of 2027</p>
      </div>
      <div className="resume-actions">
        <a
          className="button"
          target="_blank"
          rel="noopener noreferrer"
          href={asset("/Pratyush_Resume.pdf")}
        >
          <FileText size={18} />
          View PDF
        </a>
        <a
          className="button primary"
          download="Pratyush_Deoghare_Resume.pdf"
          href={asset("/Pratyush_Resume.pdf")}
        >
          Download <Download size={18} />
        </a>
      </div>
    </section>
  );
}
