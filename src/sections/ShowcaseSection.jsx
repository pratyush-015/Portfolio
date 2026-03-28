import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);
  //const fourthRef = useRef(null);

  const cardRefs = [firstRef, secondRef, thirdRef];

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    cardRefs.forEach((ref, index) => {
      if (!ref.current) return;
      gsap.fromTo(
        ref.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  const [first, ...rest] = projects;

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          {/* Featured / first project */}
          <div ref={firstRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <img src="/images/project1.png" alt={first.title} />
            </div>
            <div className="text-content">
              <h2>{first.title}</h2>
              <p className="text-white-50 md:text-xl text-sm mt-2">
                {first.subtitle}
              </p>
              <p className="text-white-50 md:text-base text-xs mt-3">
                {first.desc}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {first.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 rounded-full bg-white/10 text-white-50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {first.link && (
                <a
                  href={first.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm text-blue-400 hover:underline"
                >
                  View on GitHub →
                </a>
              )}
            </div>
          </div>

          {/* Remaining projects */}
          <div className="project-list-wrapper overflow-hidden">
            {rest.map((project, index) => (
              <div
                key={project.title}
                className="project"
                ref={cardRefs[index + 1]}
              >
                <div className="image-wrapper bg-[#1a1a2e]">
                  <img
                    src={`/images/project${index + 2}.png`}
                    alt={project.title}
                  />
                </div>
                <div className="p-3">
                  <h2 className="font-semibold">{project.title}</h2>
                  <p className="text-white-50 text-xs mt-1">{project.subtitle}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white-50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs text-blue-400 hover:underline"
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;