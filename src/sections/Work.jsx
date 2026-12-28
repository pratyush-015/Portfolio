import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Github, Maximize2, Images } from "lucide-react";
import { Heading, Tags } from "../components/Shared";
import Modal from "../components/Modal";
import { projects } from "../projects";
import { asset } from "../media";
import "./work.css";

const categories = ["All", "AI/ML", "Software", "Analytics"];

function frame(project, index) {
  return asset(`/projects/${project.id}-0${index + 1}-${project.slides[index][0]}.webp`);
}

function ProjectLinks({ project }) {
  return (
    <div className="outbound">
      {project.demo && (
        <a href={project.demo} className="link" target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} />
          {project.demoLabel || "Live demo"}
        </a>
      )}
      <a
        className="link"
        href={`https://github.com/pratyush-015/${project.repo}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.name} on GitHub`}
      >
        <Github size={17} /> GitHub
      </a>
    </div>
  );
}

function Gallery({ project, onClose, initial }) {
  const [slide, setSlide] = useState(initial);
  const [zoomed, setZoomed] = useState(false);
  const gesture = useRef(null);
  const touchHandled = useRef(false);
  const media = useRef(null);
  const focusPoint = useRef(null);
  const drag = useRef(null);
  const total = project.slides.length;

  // Keep the part of a dashboard the visitor clicked in view as it expands.
  useLayoutEffect(() => {
    const view = media.current;
    if (!zoomed) {
      view.scrollTo(0, 0);
      return;
    }
    const { x, y } = focusPoint.current;
    view.scrollTo(
      x * view.scrollWidth - view.clientWidth / 2,
      y * view.scrollHeight - view.clientHeight / 2,
    );
  }, [zoomed]);

  function toggleZoom(point) {
    const rect = media.current.getBoundingClientRect();
    focusPoint.current = point
      ? { x: (point.clientX - rect.left) / rect.width, y: (point.clientY - rect.top) / rect.height }
      : { x: 0.5, y: 0.5 };
    setZoomed(!zoomed);
  }
  function startDrag(e) {
    touchHandled.current = false;
    drag.current = null;
    if (!zoomed || e.pointerType !== "mouse" || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const view = media.current;
    drag.current = { x: e.clientX, y: e.clientY, left: view.scrollLeft, top: view.scrollTop };
  }
  function pan(e) {
    const initial = drag.current;
    if (!initial || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - initial.x,
      dy = e.clientY - initial.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) initial.moved = true;
    if (initial.moved) media.current.scrollTo(initial.left - dx, initial.top - dy);
  }
  function change(next) {
    setZoomed(false);
    setSlide((next + total) % total);
  }
  const onKey = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      change(slide + (e.key === "ArrowRight" ? 1 : -1));
    }
  };
  return (
    <Modal className="gallery" name={project.name + " gallery"} onKeyDown={onKey} onClose={onClose}>
      <h3>
        {project.name}
        <span>{project.field}</span>
      </h3>
      <div
        className="gallery-media"
        ref={media}
        data-zoomed={zoomed}
        onTouchStart={(e) => {
          gesture.current = e.touches.length === 1 ? e.touches[0] : null;
        }}
        onTouchCancel={() => {
          gesture.current = null;
        }}
        onTouchEnd={(e) => {
          if (!gesture.current || e.touches.length) return;
          // Some mobile browsers swallow a synthetic click just after a swipe.
          // Handle taps here, while leaving pinch and native pan gestures alone.
          touchHandled.current = true;
          const point = e.changedTouches[0];
          const dx = point.clientX - gesture.current.clientX;
          const dy = point.clientY - gesture.current.clientY;
          gesture.current = null;
          if (Math.hypot(dx, dy) < 8) toggleZoom(point);
          else if (!zoomed && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5)
            change(slide + (dx < 0 ? 1 : -1));
        }}
      >
        <button
          type="button"
          aria-label={zoomed ? "Fit image" : "Zoom in"}
          className={zoomed ? "zoomed" : ""}
          onPointerDown={startDrag}
          onPointerMove={pan}
          onClick={(e) => {
            if (e.detail && (touchHandled.current || drag.current?.moved)) return;
            toggleZoom(e.detail ? e : null);
          }}
        >
          <img
            draggable="false"
            src={frame(project, slide)}
            width="1920"
            height="1080"
            alt={project.slides[slide][1]}
          />
        </button>
      </div>
      <div className="gallery-bottom">
        <div className="gallery-nav">
          <button aria-label="Previous image" onClick={() => change(slide - 1)}>
            <ChevronLeft />
          </button>
          {project.slides.map(([key], i) => (
            <button
              className="thumb"
              aria-label={`Show ${key.replaceAll("-", " ")}`}
              aria-pressed={slide === i}
              key={key}
              onClick={() => change(i)}
            >
              <img
                src={
                  i === 0
                    ? asset(`/projects/${project.id}-small.webp`)
                    : asset(`/projects/${project.id}-0${i + 1}-thumb.webp`)
                }
                width="86"
                height="48"
                alt=""
              />
            </button>
          ))}
          <button aria-label="Next image" onClick={() => change(slide + 1)}>
            <ChevronRight />
          </button>
        </div>
        <p className="gallery-caption" aria-live="polite">
          <span>
            {slide + 1} / {total}
          </span>
          {project.slides[slide][1]}
        </p>
        <ProjectLinks project={project} />
      </div>
    </Modal>
  );
}

function Project({ project, open }) {
  return (
    <article className="case" id={project.id}>
      <div className="case-text">
        <div className="field">{project.field}</div>
        <h3>{project.name}</h3>
        <h4>{project.question}</h4>
        <p>{project.summary}</p>
        <p className="result">{project.result}</p>
        <Tags items={project.tools} />
        <ProjectLinks project={project} />
      </div>
      <div className="showcase">
        <button
          className="cover"
          aria-label={`View ${project.name} gallery`}
          aria-haspopup="dialog"
          onClick={() => open(0)}
        >
          <img
            src={asset(`/projects/${project.id}-small.webp`)}
            loading="lazy"
            decoding="async"
            width="960"
            height="540"
            alt={project.slides[0][1]}
          />
          <span className="expand-view">
            <Maximize2 size={17} />
          </span>
        </button>
        <div className="frame-controls">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => open(1)}
            aria-label={`Explore screenshots for ${project.name}`}
          >
            <Images size={17} /> Explore screenshots
          </button>
          <div className="previews">
            {project.slides.slice(1).map(([key], i) => (
              <button
                key={key}
                type="button"
                onClick={() => open(i + 1)}
                aria-label={`Open ${project.name} ${key.replaceAll("-", " ")}`}
                aria-haspopup="dialog"
              >
                <img
                  alt=""
                  loading="lazy"
                  decoding="async"
                  src={asset(`/projects/${project.id}-0${i + 2}-thumb.webp`)}
                  width="64"
                  height="36"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [filter, setFilter] = useState("All");
  const [current, setCurrent] = useState(null);
  const list = useRef(null);
  const selected = projects.filter((p) => filter === "All" || p.categories.includes(filter));
  useEffect(() => {
    // Mark the project at reading height without pinning or intercepting scrolling.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("reading", entry.isIntersecting);
        }
      },
      { rootMargin: "-12% 0px -24% 0px" },
    );
    for (const card of list.current.children) observer.observe(card);
    return () => observer.disconnect();
  }, [filter]);

  return (
    <section id="work" className="wrap block" aria-labelledby="work-title">
      <div className="section-head">
        <Heading id="work-title">Selected Work</Heading>
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((category) => (
            <button key={category} onClick={() => setFilter(category)} aria-pressed={category === filter}>
              {category}
            </button>
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">
        {selected.length} projects
      </span>
      <div className="cases" ref={list}>
        {selected.map((project) => (
          <Project
            key={project.id}
            project={project}
            open={(initial) => setCurrent({ project, initial })}
          />
        ))}
      </div>
      {current && <Gallery {...current} onClose={() => setCurrent(null)} />}
    </section>
  );
}
