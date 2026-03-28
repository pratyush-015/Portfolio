import { useState } from "react";
import { certifications } from "../constants";
import TitleHeader from "../components/TitleHeader";

const categoryMeta = {
  "All": { label: "All"},
  "DSA/Dev": { label: "DSA / Dev"},
  "AI/ML": { label: "AI / ML"},
  "Core/EE": { label: "Core / EE"},
  
};

const Certifications = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? certifications
      : certifications.filter((c) => c.category === activeCategory);

  return (
    <section id="certifications" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Certifications & Licenses"
          sub="📜 Verified credentials across domains"
        />

        {/* Category filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {Object.entries(categoryMeta).map(([key, { label, emoji }]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 cursor-pointer
                ${
                  activeCategory === key
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-white-50 border-white/20 hover:border-white/50"
                }`}
            >
              {emoji} {label}
            </button>
          ))}
        </div>

        {/* Certification cards grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mt-10">
          {filtered.map((cert, index) => (
            <div
              key={index}
              className="relative rounded-xl p-5 border border-white/10 bg-white/5 backdrop-blur-sm
                         hover:border-white/30 hover:bg-white/10 transition-all duration-300 group"
              style={{
                boxShadow: `0 0 0 0 ${cert.color}`,
                transition: "box-shadow 0.3s ease, background 0.3s ease, border 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 20px 2px ${cert.color}40`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 0 0 0 ${cert.color}`;
              }}
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
                style={{ backgroundColor: cert.color }}
              />

              {/* Category badge */}
              <div className="flex items-center justify-between mb-4 mt-1">
                <span
                  className="text-xs px-2 py-1 rounded-full font-medium"
                  style={{
                    backgroundColor: `${cert.color}20`,
                    color: cert.color,
                    border: `1px solid ${cert.color}40`,
                  }}
                >
                  {cert.category}
                </span>
                <span className="text-xs text-white-50">{cert.date}</span>
              </div>

              {/* Emoji + Title */}
              <div className="flex items-start gap-3">
                <span className="text-3xl mt-0.5">{cert.emoji}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-base leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-white-50 text-sm mt-1">{cert.issuer}</p>
                </div>
              </div>

              {/* Verify link */}
              {cert.verifyLink && (
                <a
                  href={cert.verifyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium transition-colors duration-200"
                  style={{ color: cert.color }}
                >
                  <span>Verify credential</span>
                  <span>↗</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;