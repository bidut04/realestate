import gsap from "gsap";
export function setupGallery() {
  const section = document.querySelector("#gallery")!;
  section.classList.add("scroll-zoom");
  gsap.fromTo(
    "#gallery .frame",
    { scale: 70 / 90 },
    {
      scale: 1,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        end: "top 10%",
        scrub: 0.3,
        invalidateOnRefresh: true,
      },
    },
  );
  return () => section.classList.remove("scroll-zoom");
}
