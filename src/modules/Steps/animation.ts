import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";
export function setupSteps(smooth: Lenis) {
  const root = document.querySelector<HTMLElement>(".journey")!;
  root.classList.add("live");
  const cards = [...root.querySelectorAll("li")];
  const photos = [...root.querySelectorAll(".views .view")];
  const keys = [...root.querySelectorAll("button")];
  let active = -1;
  const select = (i: number) => {
    if (active === i) return;
    active = i;
    cards.forEach((card, j) => {
      card.inert = i !== j;
      keys[j].setAttribute("aria-current", String(i === j));
    });
  };
  select(0);
  photos.slice(1).forEach((photo, j) => {
    gsap.fromTo(
      photo,
      { opacity: 0 },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: cards[j + 1],
          start: "center 129%",
          end: "center 76%",
          scrub: true,
        },
      },
    );
  });
  cards.forEach((card) =>
    gsap.from(card.children, {
      opacity: 0,
      y: 15,
      stagger: 0.06,
      duration: 0.5,
      scrollTrigger: {
        trigger: card,
        start: "top 96%",
        toggleActions: "play none none reverse",
      },
    }),
  );
  const st = ScrollTrigger.create({
    trigger: root,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => select(Math.round(self.progress * 3)),
  });
  gsap.from(".journey .line", {
    scaleX: 0.025,
    ease: "none",
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });
  keys.forEach((key, i) => {
    key.onclick = () => {
      const top = st.start + ((st.end - st.start) * i) / 3;
      if (smooth) smooth.scrollTo(top, { duration: 0.85 });
      else window.scrollTo({ top, behavior: "smooth" });
    };
  });
  ScrollTrigger.refresh();
  return () => {
    root.classList.remove("live");
    cards.forEach((c) => (c.inert = false));
    keys.forEach((k) => (k.onclick = null));
  };
}
