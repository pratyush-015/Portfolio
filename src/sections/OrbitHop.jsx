import { memo, useState, useEffect, useRef } from "react";
import { Gem, Heart, Pause, Play, Orbit, RotateCcw } from "lucide-react";
import "./orbit.css";

const goal = 12;
const step = Math.PI / 3;
const radius = [96, 140];
const recordKey = "portfolio.orbit.best";

// Six gates per lap. Each gate reappears behind the player for the next lap.
const routes = [
  [1, 0, 0, 1, 0, 1],
  [0, 1, 1, 0, 1, 0],
  [1, 1, 0, 0, 1, 0],
];
function gateAt(index) {
  return {
    lane: routes[Math.floor(index / 6) % routes.length][index % 6],
    mine: index >= 2 && index % 4 !== 3,
    hidden: false,
  };
}
function newRound() {
  return {
    angle: 0,
    distance: radius[1],
    lane: 1,
    index: 0,
    score: 0,
    lives: 3,
    seconds: 0,
    gates: Array.from({ length: 6 }, (_, i) => ({ ...gateAt(i), hidden: i === 5 })),
  };
}
function readBest() {
  try {
    const seconds = Number(localStorage.getItem(recordKey));
    return seconds > 0 && Number.isFinite(seconds) ? seconds : null;
  } catch {
    return null;
  }
}

// Static SVG artwork stays in place while a single ship moves around the two paths.
const Sky = memo(function Sky() {
  return (
    <>
      <defs>
        <radialGradient id="cosmos" cx=".50" cy=".58" r=".68">
          <stop stopColor="#512969" />
          <stop offset=".58" stopColor="#1e153d" />
          <stop offset="1" stopColor="#0b0a20" />
        </radialGradient>
        <linearGradient id="sunset" x1="0" x2=".24" y2="1">
          <stop stopColor="#ffdeac" />
          <stop offset=".24" stopColor="#ff7ca8" />
          <stop offset=".57" stopColor="#ae4fee" />
          <stop offset="1" stopColor="#39257e" />
        </linearGradient>
        <linearGradient id="belt">
          <stop stopColor="#bd7fff" />
          <stop offset=".55" stopColor="#ffeee4" />
          <stop offset="1" stopColor="#fe82c2" />
        </linearGradient>
        <clipPath id="sphere">
          <circle r="47" />
        </clipPath>
        <path id="star" d="M0 -5L1 -1L5 0L1 1L0 5L-1 1L-5 0L-1 -1Z" />
        <g id="ice">
          <circle r="15" fill="#4df7df" opacity=".14" />
          <path d="M0 -11L8 0L0 11L-8 0Z" fill="#22dcca" stroke="#a0fff4" strokeWidth="1.5" />
          <path d="M0 -10L-7 0H0Z" fill="#fff" />
          <path d="M0 10L7 0H0Z" fill="#197d97" />
          <path d="M0 -9L7 0H0Z" fill="#68ffea" />
        </g>
        <g id="mine" stroke="#ff6883" strokeWidth="3">
          <path d="M0-11V11M-11 0H11M-8-8L8 8M-8 8L8-8" />
          <circle r="7" fill="#a7174f" />
          <path d="M-3-2L3 2M-3 2L3-2" strokeWidth="2" stroke="#ffe5ea" />
        </g>
      </defs>
      <rect x="-240" y="-168" width="480" height="336" fill="url(#cosmos)" />
      {Array.from({ length: 105 }, (_, i) => (
        <circle
          key={i}
          cx={((i * 307) % 479) - 240}
          cy={((i * i * 17 + i * 61) % 331) - 165}
          r={i % 7 ? 0.9 : 1.4}
          fill={i % 3 ? "#9c91ed" : "#ffd2fb"}
          opacity={0.24 + (i % 6) * 0.09}
        />
      ))}
      <g fill="#ffd0f3" className="orbit-stars">
        <use href="#star" x="-199" y="-70" />
        <use href="#star" x="152" y="122" />
        <use href="#star" x="168" y="-44" />
        <use href="#star" x="-165" y="136" />
        <use href="#star" x="-69" y="-91" />
        <use href="#star" x="68" y="63" />
      </g>
      <circle
        r="153"
        fill="none"
        stroke="#d9b4ff"
        opacity=".24"
        strokeWidth="3"
        strokeDasharray="1 12.35"
      />
      {radius.map((r) => (
        <g key={r} fill="none">
          <circle r={r} stroke="#8465fb" strokeWidth="7" opacity=".13" />
          <circle r={r} stroke="#9e91fa" strokeWidth="1.6" opacity=".77" />
        </g>
      ))}
      <g transform="rotate(-18)" className="orbit-planet">
        <circle r="58" fill="#f163ef" opacity=".06" />
        <ellipse rx="75" ry="16" stroke="#ac73dd" strokeWidth="5" fill="none" />
        <circle r="47" fill="url(#sunset)" />
        <g clipPath="url(#sphere)">
          <path fill="#ffd2ab" opacity=".54" d="M-48-29H17V-26H-48ZM6-24H53V-21H6ZM-55-12H1V-9H-55Z" />
          <path fill="#8129be" opacity=".6" d="M-50-3H50V1H-50ZM-6 5H47V10H-6ZM-55 25H8V29H-55Z" />
          <path fill="#40187c" opacity=".52" d="M-7-51A44 44 0 1 1-50 3L-54 55H61V-55Z" />
          <path fill="#f0aaff" opacity=".55" d="M-51 17H-13V19H-51ZM-13 32H25V34H-13Z" />
        </g>
        <path d="M-75 0A75 16 0 0 0 75 0" fill="none" stroke="url(#belt)" strokeWidth="5" />
        <path d="M-79 0A79 20 0 0 0 79 0" fill="none" stroke="#c570eb" strokeWidth="1.5" />
      </g>
      <g className="satellite">
        <circle cx="-62" cy="42" r="8" opacity=".18" fill="#adeeff" />
        <circle cx="-62" cy="42" r="4" fill="#c7f0ff" />
        <path d="M-65 44a4 4 0 0 0 6-5a4 4 0 0 1-6 5" fill="#8b74d5" />
      </g>
    </>
  );
});

function Ship({ ship }) {
  return (
    <g ref={ship} transform="translate(0 -140)">
      <path d="M-8 -4L-30 0L-8 4Z" fill="#ff418b" opacity=".58" />
      <path d="M-8 -3L-22 0L-8 3Z" fill="#ffbd80" />
      <path d="M3-4L-12-12L-9 0L-12 12L3 4Z" fill="#ff438a" stroke="#ffc8eb" strokeWidth="1" />
      <path d="M-9 -5Q8 -7 16 0Q8 7 -9 5Z" fill="#fff" />
      <circle cx="4" r="3.4" fill="#8b48d5" />
      <circle cx="5" cy="-1" r="1.2" fill="#e5d9ff" />
    </g>
  );
}

export default function OrbitHop() {
  const [mode, setMode] = useState("ready");
  const [round, setRound] = useState(newRound);
  const [best, setBest] = useState(readBest);
  const [feedback, setFeedback] = useState(null);
  const ship = useRef(null);
  const field = useRef(null);
  const simulation = useRef(null);
  const playing = mode === "playing";
  const finished = mode === "won" || mode === "lost";

  useEffect(() => {
    field.current.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!playing) return;
    const state = simulation.current;
    const player = ship.current;
    let frame, last;
    const pause = () => setMode("paused");
    function draw(time) {
      const dt = Math.min(0.05, (time - (last ?? time)) / 1000);
      last = time;
      state.seconds += dt;
      state.angle += dt * (1.04 + state.score * 0.046);
      const delta = radius[state.lane] - state.distance;
      state.distance += Math.sign(delta) * Math.min(Math.abs(delta), dt * 365);
      player.setAttribute(
        "transform",
        "rotate(" + (state.angle * 180) / Math.PI + ") translate(0 " + -state.distance + ")",
      );

      const slot = state.index % 6;
      const prev = (slot + 5) % 6;
      if (state.gates[prev].hidden && state.angle > step * state.index + 0.68) {
        state.gates[prev] = gateAt(state.index + 5);
        setRound({ ...state, gates: state.gates.slice() });
      }
      if (state.angle >= step * (state.index + 1)) {
        const gate = state.gates[slot];
        const caught = (state.distance > 118 ? 1 : 0) === gate.lane;
        if (caught) state.score++;
        else if (gate.mine) state.lives--;
        state.gates[slot] = { ...gate, hidden: true };
        state.index++;
        setRound({ ...state, gates: state.gates.slice() });
        setFeedback({
          key: state.index,
          text: caught ? "+1" : gate.mine ? "−1 life" : "Miss",
          bad: !caught,
        });
        if (state.score === goal || state.lives === 0) {
          const won = state.score === goal;
          setMode(won ? "won" : "lost");
          if (won && (!best || state.seconds < best)) {
            setBest(state.seconds);
            try {
              localStorage.setItem(recordKey, String(state.seconds));
            } catch {
              /* No persistent storage. */
            }
          }
          return;
        }
      }
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", pause);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [playing, best]);

  function act() {
    if (playing) simulation.current.lane = 1 - simulation.current.lane;
    else {
      if (mode !== "paused") {
        const state = newRound();
        simulation.current = { ...state, gates: state.gates.slice() };
        setRound(state);
        setFeedback(null);
      }
      setMode("playing");
    }
    field.current.focus({ preventScroll: true });
  }
  const action =
    mode === "ready" ? "Start game" : playing ? "Switch orbit" : finished ? "Play again" : "Resume";
  const Icon = playing ? Orbit : finished ? RotateCcw : Play;
  return (
    <section aria-label="Orbit Hop" className="orbit-game">
      <p>
        Switch orbits to collect <span className="safe">12 crystals</span> and avoid{" "}
        <span className="danger">red mines</span>. Tap the sky or press Space.
      </p>
      <div className="game-score">
        <span className="orbit-score">
          <Gem size={17} />
          {round.score} / {goal}
        </span>
        <span
          className="orbit-hearts"
          role="img"
          aria-label={round.lives === 1 ? "1 life" : round.lives + " lives"}
        >
          {[0, 1, 2].map((i) => (
            <Heart
              key={i}
              size={16}
              fill={round.lives > i ? "currentColor" : "none"}
              opacity={round.lives > i ? 1 : 0.4}
            />
          ))}
        </span>
        {playing ? (
          <button onClick={() => setMode("paused")} aria-label="Pause game">
            <Pause size={16} />
            Pause
          </button>
        ) : (
          best && <small>Best {best.toFixed(1)}s</small>
        )}
      </div>
      <button
        className="orbit-field"
        data-mode={mode}
        ref={field}
        type="button"
        aria-label={action + " in Orbit Hop"}
        onClick={act}
        onKeyDown={(e) => {
          if (e.code === "Space" || e.key === "Enter") {
            e.preventDefault();
            if (!e.repeat) act();
          }
        }}
      >
        <svg viewBox="-240 -168 480 336" aria-hidden="true" focusable="false">
          <Sky />
          {round.gates.map((gate, i) => (
            <g transform={"rotate(" + (i + 1) * 60 + ")"} key={i} opacity={gate.hidden ? 0 : 1}>
              <use href="#ice" y={-radius[gate.lane]} />
              {gate.mine && <use href="#mine" y={-radius[1 - gate.lane]} />}
            </g>
          ))}
          <Ship ship={ship} />
        </svg>
        {playing && feedback && (
          <span key={feedback.key} className="orbit-feedback" data-bad={feedback.bad}>
            {feedback.text}
          </span>
        )}
        {(mode === "paused" || finished) && (
          <span role="status" className="orbit-message">
            <strong>{finished ? (mode === "won" ? "Orbit complete!" : "Out of lives") : "Paused"}</strong>
            {mode === "won"
              ? round.seconds.toFixed(1) + " seconds"
              : round.score + " of " + goal + " crystals"}
          </span>
        )}
      </button>
      <button className="button primary orbit-action" onClick={act}>
        <Icon size={18} />
        {action}
      </button>
      <div className="sr-only" role="status">
        {round.score} crystals collected, {round.lives} lives remaining
      </div>
    </section>
  );
}
