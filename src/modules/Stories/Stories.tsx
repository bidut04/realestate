import { useState, useLayoutEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function Stories() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const previousHeight = useRef(0);
  useLayoutEffect(() => {
    const wall = panel.current!;
    const height = previousHeight.current;
    if (!height) return;
    wall.style.height = "";
    const end = wall.offsetHeight;
    if (!open && wall.getBoundingClientRect().top < 0)
      wall.closest("section")?.scrollIntoView();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ScrollTrigger.refresh();
      return;
    }
    const tl = gsap.timeline({ onComplete: () => ScrollTrigger.refresh() });
    tl.fromTo(
      wall,
      { height },
      {
        height: end,
        duration: 0.85,
        ease: "power3.inOut",
        clearProps: "height",
      },
    );
    if (open) {
      const top = wall.getBoundingClientRect().top;
      const extra = Array.from(wall.querySelectorAll(".column > *")).filter(
        (item) => item.getBoundingClientRect().top - top >= height * 0.8,
      );
      if (extra.length)
        tl.fromTo(
          extra,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.055,
            ease: "power3.out",
          },
          0.18,
        );
    }
    return () => {
      tl.kill();
    };
  }, [open]);
  return (
    <>
      <section
        className={open ? "open" : ""}
        id="stories"
        aria-labelledby="review-title"
      >
        <small>Resident stories &nbsp; / &nbsp; Sample reviews</small>
        <h2 id="review-title">They chose Oasis Village.</h2>
        <div className="window" id="testimonials" ref={panel}>
          <div className="mosaic">
            <div className="column">
              <figure>
                <div className="rating">
                  <span aria-label="Five stars">★★★★★</span> 5/5 &nbsp; · &nbsp;
                  Oasis Village
                </div>
                <blockquote>
                  “I work remotely, so the first thing I looked for was a quiet
                  spot for my desk. Now I can finish a call, step onto the
                  terrace and be among the pines in a minute.”
                </blockquote>
                <figcaption>
                  <i style={{ "--x": "0%" } as CSSProperties}>S</i>Serhii
                </figcaption>
              </figure>
              <figure>
                <div className="rating">
                  <span aria-label="Five stars">★★★★★</span> 5/5 &nbsp; · &nbsp;
                  Oasis Village
                </div>
                <blockquote>
                  “We used to spend our weekends driving to the trails. Now we
                  can start walking right after breakfast. Our favorite route
                  takes us along the ridge and back in time for lunch.”
                </blockquote>
                <figcaption>
                  <i style={{ "--x": "50%" } as CSSProperties}>A</i>Anna
                </figcaption>
              </figure>
              <img src="assets/step4.webp" alt="Evening by the fireplace" />
            </div>
            <div className="column">
              <img
                className="tall"
                src="assets/deck.webp"
                alt="Two people having coffee on the terrace"
              />
              <figure>
                <div className="rating">
                  <span aria-label="Five stars">★★★★★</span> 5/5 &nbsp; · &nbsp;
                  Oasis Village
                </div>
                <blockquote>
                  “The first thing we unpacked was the coffee maker. We spent
                  the rest of that morning outside watching the mist lift.”
                </blockquote>
                <figcaption>
                  <i style={{ "--x": "-1%" } as CSSProperties}>N</i>Nina
                </figcaption>
              </figure>
            </div>
            <div className="column">
              <img
                src="assets/step1.webp"
                alt="Timber chalet among the pines"
              />
              <figure>
                <div className="rating">
                  <span aria-label="Five stars">★★★★★</span> 5/5 &nbsp; · &nbsp;
                  Oasis Village
                </div>
                <blockquote>
                  “The terrace is where we spend our evenings. Even after a
                  year, we still sit outside to watch the light move across the
                  hills.”
                </blockquote>
                <figcaption>
                  <i style={{ "--x": "100%" } as CSSProperties}>I</i>Ivan
                </figcaption>
              </figure>
              <figure>
                <div className="rating">
                  <span aria-label="Five stars">★★★★★</span> 5/5 &nbsp; · &nbsp;
                  Oasis Village
                </div>
                <blockquote>
                  “Our family gathers around the dining table after a hike.
                  There’s space for everyone, even when friends drop by.”
                </blockquote>
                <figcaption>
                  <i style={{ "--x": "-1%" } as CSSProperties}>E</i>Elena
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
        <button
          className="pill"
          aria-expanded={open}
          onClick={() => {
            previousHeight.current = panel.current!.offsetHeight;
            setOpen(!open);
          }}
          aria-controls="testimonials"
        >
          {open ? "Show fewer testimonials" : "Discover more testimonials"}
        </button>
      </section>
    </>
  );
}
