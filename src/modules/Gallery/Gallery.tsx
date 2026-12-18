import { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
const labels = ["Interiors", "Landscape", "Architecture"];
export function Gallery() {
  const [index, setIndex] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const items = Array.from(frame.current!.children);
    const tween = gsap.to(items, {
      opacity: (i) => (i === index ? 1 : 0),
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 0.65,
      ease: "sine.inOut",
      overwrite: true,
    });
    return () => {
      tween.kill();
    };
  }, [index]);
  return (
    <>
      <section id="gallery" aria-label="Photo gallery">
        <div className="gallery-stage">
          <div className="frame" ref={frame}>
            <img
              aria-hidden={index !== 0}
              alt="Sunlit living room"
              src="assets/1600210492486-724fe5c67fb0.jpg"
            />
            <img
              aria-hidden={index !== 1}
              alt="Mountain lake"
              src="assets/1470770841072-f978cf4d019e.jpg"
              style={{ opacity: 0 }}
            />
            <div
              className="villa"
              aria-hidden={index !== 2}
              role="img"
              aria-label="Villa exterior"
              style={{ opacity: 0 }}
            ></div>
          </div>
          <div className="controls">
            <small aria-live="polite">
              0{index + 1} / 03 — {labels[index]}
            </small>
            <button
              onClick={() => setIndex((index + 2) % 3)}
              aria-label="Previous image"
              className="round"
            >
              ←
            </button>
            <button
              onClick={() => setIndex((index + 1) % 3)}
              aria-label="Next image"
              className="round"
            >
              →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
