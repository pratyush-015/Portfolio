import { useState } from "react";
import TitleHeader from "../components/TitleHeader";

const resumes = [
  {
    id: "it",
    label: "IT / Software Résumé",
    sub: "AI/ML · Web Dev · DSA",
    emoji: "💻",
    color: "#4f8ef7",
    file: "/Pratyush_Resume.pdf",
    description:
      "Focused on AI/ML projects, full-stack development, Python, PyTorch, React and competitive programming.",
  },
  {
    id: "core",
    label: "Core / EE Résumé",
    sub: "Electrical · Embedded · Hardware",
    emoji: "⚡",
    color: "#f7a94f",
    file: "/Pratyush_Resume_C.pdf",
    description:
      "Focused on Internship experience, Arduino, MATLAB, Power systems and EE fundamentals.",
  },
];

const Resume = () => {
  const [activeResume, setActiveResume] = useState(null);

  const openResume = (resume) => setActiveResume(resume);
  const closeResume = () => setActiveResume(null);

  return (
    <>
      {/* Inject keyframes for ambient pulse */}
      <style>{`
        @keyframes ambientPulse {
          0%, 100% { opacity: 0.55; }
          50%       { opacity: 1; }
        }
        .resume-glow-ring {
          animation: ambientPulse 3s ease-in-out infinite;
        }
      `}</style>

      <section id="resume" className="flex-center section-padding">
        <div className="w-full h-full md:px-10 px-5">
          <TitleHeader
            title="My Résumé"
            sub="📄 Two tracks — pick the one that fits your role"
          />

          <div className="grid md:grid-cols-2 grid-cols-1 gap-8 mt-16 max-w-4xl mx-auto">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="relative rounded-xl p-8 flex flex-col items-center gap-6
                           text-center border border-white/10 bg-white/5 backdrop-blur-sm
                           transition-all duration-300"
                style={{ boxShadow: `0 0 0 0 ${resume.color}` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 32px 6px ${resume.color}50`;
                  e.currentTarget.style.borderColor = `${resume.color}70`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 0 0 ${resume.color}`;
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                }}
              >
                {/* Colored top accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
                  style={{ backgroundColor: resume.color }}
                />

                {/* Ambient pulsing glow ring behind the icon — unique to Resume */}
                <div className="relative flex items-center justify-center mt-1">
                  <div
                    className="resume-glow-ring absolute w-20 h-20 rounded-full"
                    style={{
                      background: `radial-gradient(circle, ${resume.color}55 0%, transparent 70%)`,
                      filter: "blur(8px)",
                    }}
                  />
                  <div
                    className="relative w-16 h-16 rounded-full flex items-center justify-center text-3xl z-10"
                    style={{
                      backgroundColor: `${resume.color}20`,
                      border: `2px solid ${resume.color}50`,
                    }}
                  >
                    {resume.emoji}
                  </div>
                </div>

                {/* Label */}
                <div>
                  <h3 className="text-xl font-semibold text-white">{resume.label}</h3>
                  <p className="text-sm mt-1 font-medium" style={{ color: resume.color }}>
                    {resume.sub}
                  </p>
                  <p className="text-white-50 text-sm mt-3 leading-relaxed">
                    {resume.description}
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3 w-full">
                  <button onClick={() => openResume(resume)} className="w-full">
                    <div className="cta-button group">
                      <div className="bg-circle" />
                      <p className="text">View Résumé</p>
                      <div className="arrow-wrapper">
                        <img src="/images/arrow-down.svg" alt="arrow" />
                      </div>
                    </div>
                  </button>

                  <a
                    href={resume.file}
                    download
                    className="w-full text-center py-2 rounded-lg border text-sm font-medium
                               transition-all duration-200 hover:bg-white/10"
                    style={{
                      borderColor: `${resume.color}50`,
                      color: resume.color,
                    }}
                  >
                    ⬇ Download PDF
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Modal ─────────────────────────────────────────────────────── */}
      {activeResume && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)" }}
          onClick={closeResume}
        >
          <div
            className="relative w-full max-w-4xl h-[90vh] rounded-2xl overflow-hidden
                       border bg-[#0d0d0d] flex flex-col"
            style={{ borderColor: `${activeResume.color}40` }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div
              className="flex items-center justify-between px-6 py-4 border-b"
              style={{
                backgroundColor: `${activeResume.color}12`,
                borderColor: `${activeResume.color}30`,
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{activeResume.emoji}</span>
                <div>
                  <p className="font-semibold text-white">{activeResume.label}</p>
                  <p className="text-xs text-white-50">{activeResume.sub}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={activeResume.file}
                  download
                  className="text-sm px-4 py-1.5 rounded-lg border transition-colors duration-200 hover:bg-white/10"
                  style={{
                    borderColor: `${activeResume.color}60`,
                    color: activeResume.color,
                  }}
                >
                  ⬇ Download
                </a>
                <button
                  onClick={closeResume}
                  className="w-8 h-8 rounded-full flex items-center justify-center
                             border border-white/20 text-white-50 hover:bg-white/10
                             transition-colors duration-200 text-lg cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* PDF viewer */}
            <iframe
              src={`${activeResume.file}#toolbar=0&navpanes=0&scrollbar=0`}
              className="w-full flex-1"
              title={activeResume.label}
              style={{ border: "none" }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Resume;