import { useState, useEffect } from "react";
export function Hero() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return (
    <>
      <div id="loader" role="status">
        <svg
          width="43"
          height="30"
          viewBox="0 0 44 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="14" cy="15" r="12" />
          <path d="M16 3L29 27 42 3" />
        </svg>
        <span>Oasis Village</span>
        <i></i>
      </div>
      <header id="home">
        <div className="scene">
          <div
            className="villa"
            role="img"
            aria-label="Timber and glass villa beneath pine trees"
          ></div>
        </div>
        <nav>
          <a href="#home" className="brand">
            <svg
              width="43"
              height="30"
              viewBox="0 0 44 30"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="14" cy="15" r="12" />
              <path d="M16 3L29 27 42 3" />
            </svg>
            Oasis Village
          </a>
          <a href="#gallery">Gallery</a>
          <a href="#homes">Homes</a>
          <a href="#steps">Buying guide</a>
          <a href="#stories">Reviews</a>
          <a className="pill" href="#contact">
            Plan a visit ↗
          </a>
          <button
            id="menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            aria-controls="links"
            aria-label="Menu"
          >
            {open ? "×" : "☰"}
          </button>
        </nav>
        <div id="links" hidden={!open} onClick={() => setOpen(false)}>
          <a href="#gallery">Gallery ↘</a>
          <a href="#homes">Homes ↘</a>
          <a href="#life">Lifestyle ↘</a>
          <a href="#steps">Buying guide ↘</a>
          <a href="#stories">Reviews ↘</a>
          <a href="#pricing">FAQ ↘</a>
          <a href="#contact">Plan a visit ↘</a>
        </div>
        <div className="headline">
          <h1>
            <span>
              <span>Oasis</span>
            </span>
            <span>
              <span>Village</span>
            </span>
          </h1>
          <p>
            A private residential experience shaped by mountains and quiet
            modern architecture.
          </p>
          <a href="#gallery" className="round" aria-label="Scroll to gallery">
            ↓
          </a>
        </div>
      </header>
    </>
  );
}
