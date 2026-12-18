import gsap from "gsap";
export function setupStories() {
  const cards = gsap.utils.toArray<HTMLElement>("#stories .column > *");
  cards.sort(
    (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top,
  );
  gsap.from(cards, {
    opacity: 0,
    y: 24,
    stagger: 0.065,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#testimonials",
      start: "top 90%",
      toggleActions: "play none none reverse",
    },
  });
}
