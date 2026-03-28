import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import TitleHeader from "../components/TitleHeader";
import TechIconCardExperience from "../components/models/tech_logos/TechIconCardExperience";
import { techStackIcons, techStackImgs } from "../constants";

gsap.registerPlugin(ScrollTrigger);

// Static-only skills (everything beyond the 5 GLB models)
const staticSkills = [
  { name: "PyTorch",      imgPath: "/images/logos/pytorch.png" },
  { name: "TensorFlow",   imgPath: "/images/logos/tensorflow.png" },
  { name: "Scikit-learn", imgPath: "/images/logos/scikit.png" },
  { name: "Docker",       imgPath: "/images/logos/docker.png" },
  { name: "MySQL",        imgPath: "/images/logos/mysql.png" },
  { name: "Postman",      imgPath: "/images/logos/postman.png" },
  { name: "C/C++",        imgPath: "/images/logos/cpp.png" },
  { name: "C#",           imgPath: "/images/logos/chash.png" },
  { name: "MATLAB",       imgPath: "/images/logos/matlab.png" },
  { name: "Linux",        imgPath: "/images/logos/linux.png" },
];

const TechStack = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".tech-card",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.1,
        scrollTrigger: {
          trigger: "#skills",
          start: "top center",
        },
      }
    );
  });

  return (
    <div id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="My Tech Stack & Skills"
          sub="🛠️ Tools I work with across AI/ML, Web Dev & EE"
        />

        <div className="tech-grid">
          {/* ── 3D model cards — only the 5 GLB models ── */}
          {techStackIcons.map((techStackIcon) => (
            <div
              key={techStackIcon.name}
              className="card-border tech-card overflow-hidden group xl:rounded-full rounded-lg"
            >
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  <TechIconCardExperience model={techStackIcon} />
                </div>
                <div className="padding-x w-full">
                  <p>{techStackIcon.name}</p>
                </div>
              </div>
            </div>
          ))}

          {/* ── Static image cards — all remaining skills ── */}
          {staticSkills.map((skill, index) => (
            <div
              key={index}
              className="card-border tech-card overflow-hidden group xl:rounded-full rounded-lg"
            >
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  <img
                    src={skill.imgPath}
                    alt={skill.name}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="padding-x w-full">
                  <p>{skill.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;