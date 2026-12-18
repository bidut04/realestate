import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { animatePines } from "./modules/Hero/pines";
import { setupGallery } from "./modules/Gallery/animation";
import { setupSteps } from "./modules/Steps/animation";
import { setupStories } from "./modules/Stories/animation";
gsap.registerPlugin(ScrollTrigger);
const $ = (selector: string) => document.querySelector<HTMLElement>(selector)!;
export function setupMotion() {
  const controller = new AbortController();
  const { signal } = controller;
  if (
    location.hash ||
    scrollY ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    $("#loader").style.display = "none";
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const smooth = new Lenis({ anchors: true, duration: 1.2, lerp: 0 });
    smooth.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => smooth.raf(time * 1000);
    gsap.ticker.add(tick);
    const resetGallery = setupGallery();
    if (!location.hash && !scrollY) {
      const hero = new Image();
      hero.src = getComputedStyle($(".scene .villa")).backgroundImage.slice(
        5,
        -2,
      );
      const wait = (ms: number) =>
        new Promise((resolve) => setTimeout(resolve, ms));
      Promise.race([
        Promise.all([hero.decode().catch(() => {}), wait(850)]),
        wait(2600),
      ]).then(() => {
        if (signal.aborted) return;
        gsap.to("#loader", {
          opacity: 0,
          duration: 0.45,
          onComplete: () => void ($("#loader").style.display = "none"),
        });
        if (!scrollY) {
          gsap.from("nav,.headline p,.headline a", {
            opacity: 0,
            y: 18,
            stagger: 0.09,
            duration: 1,
            ease: "power3.out",
            clearProps: "opacity,transform",
          });
          gsap.from("h1 > span > span", {
            yPercent: 108,
            stagger: 0.17,
            duration: 1.18,
            ease: "power3.out",
            clearProps: "transform",
          });
        }
      });
    }
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".closing",
          start: "top 87%",
          toggleActions: "play none none reset",
        },
        defaults: { ease: "power3.out" },
      })
      .from(".land img", { scale: 1.055, duration: 2.1 }, 0)
      .from(
        ".thanks span span",
        { yPercent: 108, stagger: 0.17, duration: 1.18 },
        0.06,
      )
      .from(
        ".closing .comment,.closing .invitation",
        { y: 24, opacity: 0, duration: 0.92, stagger: 0.14 },
        0.48,
      );
    gsap.from(".credits span", {
      y: 18,
      opacity: 0,
      duration: 0.8,
      stagger: 0.09,
      scrollTrigger: {
        trigger: ".credits",
        start: "top 98%",
        toggleActions: "play none none reset",
      },
    });

    const meter = $(".meter");
    gsap.from(meter, {
      scaleX: 0,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true },
    });
    gsap.to(".scene", {
      yPercent: 14,
      ease: "none",
      scrollTrigger: {
        trigger: "header",
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
      },
    });
    function enter(el: Element, vars: gsap.TweenVars) {
      gsap.from(el, {
        duration: 0.95,
        ease: "power3.out",
        clearProps: "transform,opacity",
        ...vars,
        scrollTrigger: { trigger: el, start: "top 94%", once: true },
      });
    }
    document
      .querySelectorAll("h2:not(.thanks)")
      .forEach((el) => enter(el, { y: 24, opacity: 0 }));
    setupStories();
    document.querySelectorAll(".photo").forEach((el) => {
      enter(el, { y: 18, duration: 1.1, ease: "power2.out" });
      gsap.fromTo(
        el.querySelectorAll(".curtain i"),
        { scaleY: 1 },
        {
          scaleY: 0,
          stagger: 0.085,
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        },
      );
    });
    document
      .querySelectorAll("#life .pair>div,#pricing details,form")
      .forEach((el) => enter(el, { opacity: 0, y: 24 }));
    gsap.fromTo(
      ".retreat i",
      { scaleY: 1 },
      {
        scaleY: 0,
        stagger: 0.085,
        duration: 1.1,
        ease: "power3.inOut",
        scrollTrigger: { trigger: ".retreat", start: "top 90%", once: true },
      },
    );

    const resetSteps = setupSteps(smooth);
    const refresh = () => ScrollTrigger.refresh();
    document.addEventListener("toggle", refresh, true);
    window.addEventListener("load", refresh);
    return () => {
      resetSteps();
      resetGallery();
      smooth.destroy();
      gsap.ticker.remove(tick);
      document.removeEventListener("toggle", refresh, true);
      window.removeEventListener("load", refresh);
    };
  });
  if (location.hash)
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
  animatePines(signal);
  return () => {
    controller.abort();
    media.revert();
  };
}
