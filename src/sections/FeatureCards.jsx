import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { abilities } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const FeatureCards = () => {
  const cardRefs = useRef([]);

  // ── Scroll-triggered entry animation (same pattern as TechStack) ──
  useGSAP(() => {
    gsap.fromTo(
      ".ability-card",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".ability-grid",
          start: "top 80%",
        },
      }
    );
  });

  // ── Rotating glow — same math as GlowCard ──
  const handleMouseMove = (index) => (e) => {
    const card = cardRefs.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    let angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI);
    angle = (angle + 360) % 360;
    card.style.setProperty("--start", angle + 60);
  };

  return (
    <div className="w-full padding-x-lg">
      <div className="ability-grid mx-auto grid-3-cols">
        {abilities.map(({ imgPath, title, desc }, index) => (
          <div
            key={title}
            ref={(el) => (cardRefs.current[index] = el)}
            onMouseMove={handleMouseMove(index)}
            className="ability-card card card-border rounded-xl p-8 flex flex-col gap-4"
          >
            {/* Rotating glow layer — identical to GlowCard's <div className="glow"> */}
            <div className="glow" />

            <div className="size-14 flex items-center justify-center rounded-full bg-white/5">
              <img src={imgPath} alt={title} />
            </div>
            <h3 className="text-white text-2xl font-semibold mt-2">{title}</h3>
            <p className="text-white-50 text-lg">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureCards;