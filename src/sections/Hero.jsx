import { useRef, useState, useEffect } from "react";
import { Layers, FileText, Gamepad2 } from "lucide-react";
import Arcade from "./Arcade";
import { asset } from "../media";
import { Socials } from "../components/Shared";
import Highlights from "../components/Highlights";

function SoundButton() {
  const audio = useRef(null);
  const [state, setState] = useState("off");

  async function toggle() {
    const player = audio.current;
    if (!player.paused) {
      player.pause();
      return;
    }
    player.volume = 0.38;
    setState("loading");
    try {
      await player.play();
    } catch (error) {
      if (error.name !== "AbortError") setState("error");
    }
  }

  return (
    <>
      <audio
        ref={audio}
        src={asset("/night.mp3")}
        loop
        preload="none"
        onPlaying={() => setState("on")}
        onPause={() => setState("off")}
      />
      <button className="sound" aria-pressed={state === "on"} title="Toggle lo-fi music" onClick={toggle}>
        <span className="equalizer" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <span aria-live="polite">
          {{ off: "Sound off", on: "Sound on", loading: "Loading", error: "Retry audio" }[state]}
        </span>
      </button>
    </>
  );
}

function Scene() {
  const [hearts, setHearts] = useState(0);
  return (
    <div className="scene">
      <img src={asset("/art/studio.webp")} fetchPriority="high" alt="" width="1536" height="1024" />
      <div className="sky" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <button className="cat" onClick={() => setHearts((v) => v + 1)} aria-label="Pet the cat">
        {hearts > 0 && (
          <svg
            key={hearts}
            viewBox="0 0 11 9"
            fill="#ff559b"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <path d="M1 0h3v1h1v1h1V1h1V0h3v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1V4H0V1h1z" />
            <path d="M2 1h2v1H2z" fill="#fff" />
          </svg>
        )}
        <span className="sr-only" role="status">
          {hearts ? "Purr! " + hearts + (hearts === 1 ? " heart" : " hearts") : ""}
        </span>
      </button>
    </div>
  );
}

export default function Hero() {
  const container = useRef(null);
  const [arcade, setArcade] = useState(false);

  useEffect(() => {
    const intro = container.current;
    const observer = new IntersectionObserver(([entry]) => {
      intro.classList.toggle("offscreen", !entry.isIntersecting);
    });
    observer.observe(intro);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" aria-labelledby="hero-title">
      <div ref={container} className="intro">
        <Scene />
        <div className="wrap hero-inner">
          <div className="intro-copy">
            <div className="availability">
              <i />
              Open to opportunities
            </div>
            <h1 id="hero-title">
              Pratyush
              <br />
              Deoghare<span className="period">.</span>
              <span className="words">
                <span className="sr-only">Software developer, machine learning and data analytics</span>
                {["Software Developer", "ML Engineer", "Data Scientist", "Data Analyst"].map((role) => (
                  <span key={role} aria-hidden="true">
                    {role}
                  </span>
                ))}
              </span>
            </h1>
            <p>
              I’m a student at <strong>NIT Silchar</strong> building software to catch system failures,
              trace incidents, and understand customer churn.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">
                <Layers size={18} /> See My Work
              </a>
              <a className="button" href="#resume">
                <FileText size={18} /> Résumé
              </a>
            </div>
            <Socials />
          </div>
          <div className="scene-actions">
            <button className="arcade-launch" aria-haspopup="dialog" onClick={() => setArcade(true)}>
              <Gamepad2 size={20} />
              Play games
            </button>
            <SoundButton />
          </div>
        </div>
      </div>
      <Highlights />
      {arcade && <Arcade onClose={() => setArcade(false)} />}
    </section>
  );
}
