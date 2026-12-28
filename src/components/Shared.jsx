import { Github, Linkedin, Mail } from "lucide-react";

const email = "pratyushdeoghare48@gmail.com";

function LeetCode() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2.4"
      aria-hidden="true"
    >
      <path d="M14 2 4.4 11.6a3.7 3.7 0 0 0 0 5.3l4.1 4.05a4 4 0 0 0 5.6 0l2-2M8.3 7.7a4 4 0 0 1 5.7 0l2.1 2.1M10.7 14.4h9.5" />
    </svg>
  );
}

const social = [
  ["GitHub", "https://github.com/pratyush-015", Github],
  ["LinkedIn", "https://www.linkedin.com/in/pratyush-deoghare", Linkedin],
  ["LeetCode", "https://leetcode.com/u/pratyush_0098/", LeetCode],
  ["Email", "mailto:" + email, Mail],
];

export function Socials() {
  return (
    <div className="socials">
      {social.map(([name, url, Icon]) => (
        <a
          key={name}
          href={url}
          aria-label={name}
          title={name}
          target={name === "Email" ? undefined : "_blank"}
          rel="noopener noreferrer"
        >
          <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function Heading({ children, id }) {
  return (
    <h2 id={id}>
      <span className="index" aria-hidden="true">
        {"//"}
      </span>
      {children}
    </h2>
  );
}

export function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
