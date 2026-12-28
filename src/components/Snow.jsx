import "./snow.css";

// Stable positions and negative delays fill the entire view on the first frame.
// Animations run on the compositor without a JavaScript loop or scroll handler.
const flakes = Array.from({ length: 84 }, (_, i) => {
  const r = (n) => ((i + n) * 0.61803398875 * n) % 1;
  const crystal = i % 7 === 0;
  const sparkle = i % 4 === 1;
  const size = crystal ? 10 + r(5) * 6 : sparkle ? 6 + r(9) * 4 : 1.8 + r(11) * 2.5;
  const duration = 10 + 11 * r(13) - (crystal ? 2 : 0);
  const travel = (i % 3 ? 1 : -1) * (20 + 48 * r(19));
  return {
    kind: crystal ? "crystal" : sparkle ? "sparkle" : "speck",
    style: {
      "--rest": (r(17) * 100).toFixed(2) + "%",
      left: (r(1) * 100).toFixed(2) + "%",
      width: size.toFixed(1) + "px",
      opacity: (crystal ? 0.8 : 0.38 + 0.6 * r(23)).toFixed(2),
      "--drift": travel.toFixed(1) + "px",
      "--spin": (travel < 0 ? -1 : 1) * (crystal ? 330 : 160) + "deg",
      "--time": duration.toFixed(2) + "s",
      "--offset": (-r(17) * duration).toFixed(2) + "s",
    },
  };
});

export default function Snow() {
  return (
    <div className="flurry" aria-hidden="true">
      {flakes.map(({ kind, style }, i) => (
        <i key={i} className={kind} style={style} />
      ))}
    </div>
  );
}
