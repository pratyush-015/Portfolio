import { useState, useEffect, useRef } from "react";
import { Mail, Menu, X } from "lucide-react";

import { asset } from "../media";

const links = ["Work", "Skills", "Certifications", "Achievements", "Résumé"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll("main > section");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-14% 0px -65% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const escape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    };
    const outside = (event) => {
      if (!event.target.closest(".navbar")) setOpen(false);
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <header className="navbar">
      <div
        className="wrap nav-inner"
        onClick={(e) => {
          if (e.target.closest("a")) setOpen(false);
        }}
      >
        <a className="brand" href="#hero" aria-label="Pratyush Deoghare, back to top">
          <img src={asset("/pixel.svg")} width="36" height="34" alt="" />
          <span>
            Pratyush<span className="accent">_</span>
          </span>
        </a>
        <button
          ref={toggle}
          className="nav-toggle"
          type="button"
          aria-controls="site-links"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-links" className={open ? "open" : ""} aria-label="Main">
          {links.map((name) => {
            const id = name === "Résumé" ? "resume" : name.toLowerCase();
            return (
              <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
                {name}
              </a>
            );
          })}
        </nav>
        <a href="#contact" className="contact-link">
          <Mail size={16} /> Contact me
        </a>
      </div>
    </header>
  );
}
