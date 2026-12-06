/* Aqua Serene Parlour — responsive GSAP motion layer.
   Transforms use GSAP aliases, visibility uses autoAlpha, and all tween refs
   are retained so they can be killed cleanly when a media query changes. */
(() => {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (!gsap || !ScrollTrigger) return;

  const heroVideo = document.querySelector(".hero-video");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const smallScreen = window.matchMedia("(max-width: 767px)").matches;

  if (heroVideo && (reduceMotion || saveData || smallScreen)) {
    heroVideo.pause();
    heroVideo.removeAttribute("autoplay");
    heroVideo.preload = "none";
    heroVideo.querySelectorAll("source").forEach((source) => source.remove());
    heroVideo.load();
  }

  gsap.registerPlugin(ScrollTrigger);

  const media = gsap.matchMedia();
  const tweenRefs = [];

  const buildHeroTimeline = () => {
    const heroContent = document.querySelector(".hero-content");
    if (!heroContent) return;

    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline
      .fromTo(".hero-meta", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 })
      .fromTo(".hero-title", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85 }, "-=0.2")
      .fromTo(".hero-lead", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65 }, "-=0.34")
      .fromTo(".hero-actions", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 }, "-=0.3");
    tweenRefs.push(timeline);
  };

  const buildRevealMotion = (distance, duration) => {
    gsap.utils.toArray("[data-gsap-reveal]").forEach((target) => {
      const tween = gsap.fromTo(
        target,
        { y: distance, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration,
          ease: "power3.out",
          scrollTrigger: {
            trigger: target,
            start: "top 88%",
            toggleActions: "play none none reverse"
          }
        }
      );
      tweenRefs.push(tween);
    });
  };

  const cleanup = () => {
    tweenRefs.forEach((tween) => tween.kill());
    tweenRefs.length = 0;
  };

  media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    buildHeroTimeline();
    buildRevealMotion(34, 0.85);
    return cleanup;
  });

  media.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
    buildHeroTimeline();
    buildRevealMotion(20, 0.68);
    return cleanup;
  });

  media.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set("[data-gsap-reveal]", { y: 0, autoAlpha: 1 });
  });
})();
