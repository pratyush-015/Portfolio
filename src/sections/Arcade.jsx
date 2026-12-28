import { useEffect, useRef, useState } from "react";
import {
  Gamepad2,
  Rocket,
  Bug,
  CodeXml,
  Database,
  Terminal,
  GitBranch,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import OrbitHop from "./OrbitHop";
import Modal from "../components/Modal";
import "./arcade.css";

const tiles = [
  ["Rocket", Rocket, "#e59eff"],
  ["Bug", Bug, "#ff658e"],
  ["Code", CodeXml, "#68e9d7"],
  ["Database", Database, "#ffd473"],
  ["Terminal", Terminal, "#90b7ff"],
  ["Branch", GitBranch, "#99ec8b"],
];

function deck() {
  const cards = tiles.flatMap((_, i) => [i, i]);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

function Match() {
  const [cards, setCards] = useState(deck);
  const [shown, setShown] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const finished = matched.length === tiles.length;
  useEffect(() => {
    if (shown.length !== 2) return;
    const timer = setTimeout(() => setShown([]), 800);
    return () => clearTimeout(timer);
  }, [shown]);

  function pick(i) {
    if (shown.length === 2 || shown.includes(i) || matched.includes(cards[i])) return;
    if (!shown.length) {
      setShown([i]);
      return;
    }
    setMoves((m) => m + 1);
    if (cards[i] === cards[shown[0]]) {
      setMatched((m) => [...m, cards[i]]);
      setShown([]);
    } else setShown([shown[0], i]);
  }
  function reset() {
    setCards(deck());
    setShown([]);
    setMatched([]);
    setMoves(0);
  }
  return (
    <section aria-label="Cache Match">
      <p>Flip two tiles at a time to find all six matching pairs.</p>
      <div className="game-score" role="status">
        <span>{finished ? "Cache complete!" : `Pairs ${matched.length}/6`}</span>
        <span>Moves {moves}</span>
        <button onClick={reset} title="Shuffle and restart">
          <RotateCcw size={17} />
          New game
        </button>
      </div>
      <div className="memory-grid">
        {cards.map((card, i) => {
          const [name, Icon, color] = tiles[card];
          const solved = matched.includes(card);
          const visible = shown.includes(i) || solved;
          return (
            <button
              className="tile"
              key={i}
              aria-label={`Tile ${i + 1}, ${visible ? name : "hidden"}${solved ? ", matched" : ""}`}
              aria-disabled={visible}
              data-shown={visible}
              data-matched={solved}
              onClick={() => pick(i)}
              style={{ "--ink": color }}
            >
              {visible ? <Icon size={30} aria-hidden="true" /> : <span aria-hidden="true">?</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}

const sprites = {
  player: [
    "  #     #  ",
    "   #   #   ",
    "  #######  ",
    " ##.###.## ",
    "###########",
    "# ####### #",
    "# #     # #",
    "   ## ##   ",
  ],
  data: [" ###### ", "##    ##", "## ## ##", "## ## ##", "##    ##", " ###### "],
  bug: ["#     #", " ##### ", "## # ##", "#######", " # # # ", "#  #  #"],
};
function sprite(c, key, x, y, color, size) {
  const pixels = sprites[key];
  c.fillStyle = color;
  for (let row = 0; row < pixels.length; row++)
    for (let col = 0; col < pixels[row].length; col++) {
      if (pixels[row][col] === "#")
        c.fillRect(
          Math.round(x) + (col - pixels[row].length / 2) * size,
          Math.round(y) + (row - pixels.length / 2) * size,
          size,
          size,
        );
    }
}

function startRound() {
  return { score: 0, lives: 3, time: 30, player: 240, target: 240, items: [], next: 0.25, hit: 0 };
}
function draw(c, round) {
  c.fillStyle = "#0b0b21";
  c.fillRect(0, 0, 480, 270);
  for (let i = 0; i < 65; i++) {
    c.fillStyle = i % 4 ? "#554278" : "#ab98db";
    c.fillRect((i * 137) % 480, (i * i * 13 + 10) % 211, 2, 2);
  }
  for (let i = 0; i < 24; i++) {
    const height = 18 + ((i * i * 17) % 38);
    c.fillStyle = "#201840";
    c.fillRect(i * 20, 256 - height, 18, height);
    c.fillStyle = "#634387";
    for (let j = 0; j < 3; j++) c.fillRect(i * 20 + 4, 260 - height + j * 7, 4, 3);
  }
  c.fillStyle = "#473467";
  c.fillRect(0, 256, 480, 2);
  for (const item of round.items)
    sprite(c, item.type, item.x, item.y, item.type === "data" ? "#67f9df" : "#ff617d", 3);
  sprite(c, "player", round.player, 238, round.hit > 0 ? "#fff" : "#fe428e", 4);
}

function Catch() {
  const canvas = useRef(null);
  const game = useRef(null);
  const [mode, setMode] = useState("ready");
  const [stats, setStats] = useState({ score: 0, lives: 3, time: 30 });
  const playing = mode === "playing";
  useEffect(() => {
    const node = canvas.current;
    const context = node.getContext("2d", { alpha: false });
    const round = (game.current ??= startRound());
    draw(context, round);
    if (!playing) return;
    const held = new Set();
    let last, raf;
    function tick(now) {
      const dt = Math.min(0.05, (now - (last ?? now)) / 1000);
      last = now;
      const previous = [round.score, round.lives, Math.ceil(round.time)];
      round.time = Math.max(0, round.time - dt);
      round.next -= dt;
      round.hit -= dt;
      const direction = Number(held.has("ArrowRight")) - Number(held.has("ArrowLeft"));
      if (direction) round.target = round.player + direction * 370 * dt;
      round.target = Math.max(22, Math.min(458, round.target));
      round.player += Math.max(-540 * dt, Math.min(540 * dt, round.target - round.player));
      if (round.next <= 0) {
        round.items.push({
          x: 20 + Math.random() * 440,
          y: -12,
          type: Math.random() < 0.25 ? "bug" : "data",
        });
        round.next = 0.34 + round.time * 0.012;
      }
      for (const item of round.items) {
        item.y += dt * (125 + (30 - round.time) * 3.4);
        if (Math.abs(item.y - 238) < 22 && Math.abs(item.x - round.player) < 31) {
          if (item.type === "bug") {
            round.lives = Math.max(0, round.lives - 1);
            round.hit = 0.2;
          } else round.score += 10;
          item.y = 300;
        }
      }
      round.items = round.items.filter((item) => item.y < 285);
      draw(context, round);
      const time = Math.ceil(round.time);
      if (previous[0] !== round.score || previous[1] !== round.lives || previous[2] !== time) {
        setStats({ score: round.score, lives: round.lives, time });
      }
      if (round.time <= 0 || round.lives === 0) {
        setMode("over");
        return;
      }
      raf = requestAnimationFrame(tick);
    }
    const pause = () => setMode("paused");
    function key(e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        if (e.type === "keydown") held.add(e.key);
        else {
          held.delete(e.key);
          round.target = round.player;
        }
      }
    }
    raf = requestAnimationFrame(tick);
    window.addEventListener("keydown", key);
    window.addEventListener("keyup", key);
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", pause);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", key);
      window.removeEventListener("keyup", key);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [playing]);

  function play() {
    if (mode !== "paused") {
      game.current = startRound();
      setStats({ score: 0, lives: 3, time: 30 });
    }
    setMode("playing");
  }
  function steer(e) {
    if (!playing) return;
    const bounds = e.currentTarget.getBoundingClientRect();
    game.current.target = ((e.clientX - bounds.left) * 480) / bounds.width;
  }
  return (
    <section aria-label="Packet Rush">
      <p>
        Catch the <span className="safe">mint packets</span> and dodge the{" "}
        <span className="danger">red bugs</span>. Use the arrow keys, move your pointer, or drag to steer.
      </p>
      <div className="game-score">
        <span>Score {stats.score}</span>
        <span>
          {stats.lives} {stats.lives === 1 ? "life" : "lives"}
        </span>
        <span>{stats.time}s</span>
        {playing && (
          <button aria-label="Pause game" onClick={() => setMode("paused")}>
            <Pause size={16} /> Pause
          </button>
        )}
      </div>
      <div className="playfield">
        <canvas
          width="480"
          height="270"
          ref={canvas}
          aria-label="Move the pink pixel player left or right to collect packets."
          onPointerMove={steer}
          onPointerDown={steer}
        />
        {!playing && (
          <div className="overlay">
            <strong role="status">
              {mode === "ready"
                ? "Packet Rush"
                : mode === "paused"
                  ? "Paused"
                  : `Final score · ${stats.score}`}
            </strong>
            <button className="button primary" onClick={play}>
              <Play size={17} />
              {mode === "paused" ? "Resume" : mode === "over" ? "Play again" : "Start game"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Arcade({ onClose }) {
  const [game, setGame] = useState("Orbit Hop");
  return (
    <Modal className="arcade" name="Arcade" onClose={onClose}>
      <div className="arcade-title">
        <Gamepad2 size={26} /> Arcade
      </div>
      <div className="filters" role="group" aria-label="Select game">
        {["Orbit Hop", "Cache Match", "Packet Rush"].map((name) => (
          <button key={name} onClick={() => setGame(name)} aria-pressed={game === name}>
            {name}
          </button>
        ))}
      </div>
      {game === "Orbit Hop" ? <OrbitHop /> : game === "Cache Match" ? <Match /> : <Catch />}
    </Modal>
  );
}
