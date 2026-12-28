// Drawn on a 16px grid to match the workstation artwork.
function PixelIcon({ children }) {
  return (
    <svg viewBox="0 0 16 16" width="40" height="40" shapeRendering="crispEdges" aria-hidden="true">
      {children}
    </svg>
  );
}

const highlights = [
  {
    label: "Projects Built",
    value: "20+",
    icon: (
      <PixelIcon>
        <path fill="#ee387c" d="M1 3h5v1h1v1h8v9H1z" />
        <path fill="#ff8cbd" d="M1 2h5v1h1v1h8v1H6V4H5V3H1zM0 3h1v10H0z" />
        <path fill="#a22065" d="M2 6h13v7H2z" />
        <path fill="#ff609f" d="M3 7h13v3h-1v3H2v-3h1z" />
        <path fill="#ffc7db" d="M3 7h13v1H3z" />
      </PixelIcon>
    ),
  },
  {
    label: "AI/ML Projects",
    value: "10+",
    icon: (
      <PixelIcon>
        <path fill="#8d55db" d="M2 2H14V3H15V13H1V3H2Z" />
        <path fill="#d0aaff" d="M2 2H14V3H2ZM1 3H2V12H1Z" />
        <path fill="#241940" d="M3 4H13V11H3Z" />
        <path fill="#be8eff" d="M0 12H16V14H0Z" />
        <path fill="#7850ba" d="M1 14H15V15H1ZM6 12H10V13H6Z" />
        <path
          fill="#f5e0ff"
          d="M0 12H6V13H0ZM10 12H16V13H10ZM8 4H9V6H11V7H12V8H11V9H9V11H8V9H6V8H5V7H6V6H8Z"
        />
        <path fill="#d99bff" d="M7 7H10V8H7Z" />
      </PixelIcon>
    ),
  },
  {
    label: "Live Applications",
    value: "7+",
    icon: (
      <PixelIcon>
        <path fill="#fa673e" d="M3 7V5H8V7ZM9 9H11V13H9ZM3 10H6V13H3V15H0V13H1V11H3Z" />
        <path fill="#ffce56" d="M4 9H7V12H5V13H3V14H2V12H3V11H4Z" />
        <path fill="#fff0b5" d="M4 10H6V12H4Z" />
        <path fill="#f59642" d="M4 8H5V6H7V4H9V3H12V6H14V8H12V10H10V11H8V12H7V11H6V10H5V9H4Z" />
        <path fill="#ffd88b" d="M4 8H5V6H7V4H8V3H10V2H14V6H13V8H11V9H10V10H8V11H7V10H6V9H5V8Z" />
        <path fill="#fff4d6" d="M5 7H6V6H7V4H8V3H10V2H13V3H11V4H9V5H8V6H7V7H6V8H5Z" />
        <path fill="#ff7740" d="M11 1H13V0H16V4H15V5H14V4H13V3H12V2H11Z" />
        <path fill="#57305f" d="M9 5H12V8H9Z" />
        <path fill="#85f6ed" d="M9 5H11V7H9Z" />
      </PixelIcon>
    ),
  },
  {
    label: "Int'l Quant Championship",
    value: "Top 10%",
    icon: (
      <PixelIcon>
        <path fill="#40dacf" d="M1 10h3v5H1zM6 7h3v8H6zM11 4h3v11h-3z" />
        <path
          fill="#9afef2"
          d="M1 10h3v1H1zM6 7h3v1H6zM11 4h3v1h-3zM11 0h4v3h-1V2h-1V1h-2zM9 2h2v1H9zM7 3h2v1H7zM5 4h2v1H5zM3 5h2v1H3zM1 6h2v1H1z"
        />
        <path fill="#1b8c9c" d="M3 11h1v4H3zM8 8h1v7H8zM13 5h1v10h-1z" />
      </PixelIcon>
    ),
  },
];

export default function Highlights() {
  return (
    <dl className="highlights wrap" id="counter" aria-label="Highlights">
      {highlights.map(({ label, value, icon }) => (
        <div className="stat" key={label}>
          <dt>
            {icon}
            {label}
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
