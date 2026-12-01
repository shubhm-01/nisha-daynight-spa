(() => {
  const q = (selector, scope = document) => scope.querySelector(selector);
  const qa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const toggle = q(".menu-toggle");
  const mobileNav = q("#mobile-nav");
  const closeNav = () => {
    if (!toggle || !mobileNav) return;
    mobileNav.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  };

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      mobileNav.hidden = isOpen;
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    });
    qa("a", mobileNav).forEach(link => link.addEventListener("click", closeNav));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeNav();
    });
  }

  qa(".year").forEach(node => { node.textContent = String(new Date().getFullYear()); });

  const dateInput = q("#guest-date");
  if (dateInput) {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateInput.min = localDate;
  }

  qa("[data-experience]").forEach(link => {
    link.addEventListener("click", () => {
      const select = q("#guest-treatment");
      if (select) select.value = link.getAttribute("data-experience");
    });
  });

  const bookingForm = q("#booking-form");
  const formError = q("#form-error");
  if (bookingForm) {
    bookingForm.addEventListener("submit", event => {
      event.preventDefault();
      if (formError) formError.textContent = "";
      if (!bookingForm.reportValidity()) return;
      const data = new FormData(bookingForm);
      const phone = String(data.get("phone") || "").trim();
      if (phone.replace(/\D/g, "").length < 8) {
        if (formError) formError.textContent = "Please enter a valid phone number.";
        q("#guest-phone").focus();
        return;
      }
      const lines = [
        "Hello Nisha Daynight Spa, I would like to request an appointment.",
        "",
        "Name: " + String(data.get("name") || ""),
        "Phone: " + phone,
        "Treatment / experience: " + String(data.get("treatment") || ""),
        "Preferred date: " + String(data.get("date") || ""),
        "Preferred time: " + String(data.get("time") || ""),
        "Additional note: " + String(data.get("note") || "—"),
        "",
        "Please confirm availability, duration and final price."
      ];
      const url = "https://wa.me/917304948239?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  if (!window.gsap || !window.ScrollTrigger) {
    qa(".promise-line > span").forEach(node => { node.style.transform = "none"; });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  const motionTweens = [];

  media.add("(prefers-reduced-motion: no-preference)", () => {
    const heroImage = q(".hero-image");
    const heroCopy = q(".hero-copy");
    const rings = qa(".focus-ring");
    const captions = qa(".focus-caption");

    if (heroImage) {
      const heroFilm = gsap.to(heroImage, {
        scale: 1.19,
        y: -42,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-shell",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.1
        }
      });
      motionTweens.push(heroFilm);
    }
    if (heroCopy) {
      const copyExit = gsap.to(heroCopy, {
        y: -100,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-shell",
          start: "top top",
          end: "65% top",
          scrub: 1
        }
      });
      motionTweens.push(copyExit);
    }
    rings.forEach((ring, index) => {
      const ringTween = gsap.to(ring, {
        scale: 1.18 + index * 0.05,
        rotation: index % 2 ? -24 : 24,
        autoAlpha: .7,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-shell",
          start: "top top",
          end: "bottom bottom",
          scrub: 1
        }
      });
      motionTweens.push(ringTween);
    });
    captions.forEach((caption, index) => {
      const captionTween = gsap.to(caption, {
        y: index ? 22 : -18,
        autoAlpha: 0,
        scrollTrigger: {
          trigger: ".hero-shell",
          start: "top top",
          end: "65% top",
          scrub: 1
        }
      });
      motionTweens.push(captionTween);
    });

    qa(".reveal").forEach(element => {
      const revealTween = gsap.from(element, {
        y: 38,
        autoAlpha: 0,
        duration: .9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true
        }
      });
      motionTweens.push(revealTween);
    });

    const promiseWords = qa(".promise-line > span");
    if (promiseWords.length) {
      const promiseTween = gsap.to(promiseWords, {
        yPercent: 0,
        duration: 1.05,
        stagger: .14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".promise-section",
          start: "top 68%",
          once: true
        }
      });
      motionTweens.push(promiseTween);
    }

    return () => {
      motionTweens.splice(0).forEach(tween => {
        if (tween && typeof tween.kill === "function") tween.kill();
      });
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  });

  media.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
    const stage = q(".hero-stage");
    const rings = qa(".focus-ring");
    if (!stage || !rings.length) return;
    let pointerTween = null;
    const moveFocus = event => {
      const rect = stage.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - .5) * 26;
      const y = ((event.clientY - rect.top) / rect.height - .5) * 26;
      if (pointerTween) pointerTween.kill();
      pointerTween = gsap.to(rings, {
        x: index => x * (index % 2 ? .62 : 1),
        y: index => y * (index % 2 ? .7 : 1),
        duration: .65,
        ease: "power3.out",
        stagger: .025
      });
    };
    stage.addEventListener("pointermove", moveFocus);
    return () => {
      stage.removeEventListener("pointermove", moveFocus);
      if (pointerTween) pointerTween.kill();
      gsap.set(rings, { x: 0, y: 0 });
    };
  });

  media.add("(prefers-reduced-motion: reduce)", () => {
    qa(".promise-line > span").forEach(node => { node.style.transform = "none"; });
    qa(".reveal").forEach(node => { node.style.visibility = "visible"; node.style.opacity = "1"; });
  });

  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
})();