import { SPA_DATA } from "./src/data/spaData.js";
import { IMAGES } from "./src/data/images.js";
import { REVIEWS } from "./src/data/reviews.js";

(() => {
  const q = (selector, scope = document) => scope.querySelector(selector);
  const qa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const money = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  const formatDuration = (minutes) => minutes + " min";
  const serviceById = (id) => SPA_DATA.services.find((service) => service.id === id);
  const packageById = (id) => SPA_DATA.packages.find((item) => item.id === id);
  const categoryName = (id) => (SPA_DATA.categories.find((category) => category.id === id) || {}).label || id;
  const selectedState = { service: null, duration: 60, slot: "" };

  const hoursLabel = SPA_DATA.operatingHours.label;
  qa("[data-hours-label]").forEach((node) => { node.textContent = hoursLabel; });
  qa("[data-hours-full]").forEach((node) => { node.textContent = SPA_DATA.operatingHours.display; });
  const yearNode = q("#copyright-year");
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());

  const mapUrl = SPA_DATA.directionsUrl;
  const map = q(".map-frame iframe");
  if (map) map.src = "https://www.google.com/maps?q=" + encodeURIComponent(SPA_DATA.mapQuery) + "&output=embed";
  qa(".map-open, .location-actions a[href*='maps']").forEach((link) => { link.href = mapUrl; });

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["DaySpa", "HealthAndBeautyBusiness"],
    name: SPA_DATA.brandName,
    telephone: SPA_DATA.phoneTel,
    priceRange: "₹699 - ₹5,499",
    address: {
      "@type": "PostalAddress",
      streetAddress: "254, 14th Main Rd, Sector 5, 7th Sector, HSR Layout",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560102",
      addressCountry: "IN"
    },
    hasMap: mapUrl,
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: SPA_DATA.operatingHours.open, closes: "23:59" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: SPA_DATA.operatingHours.close }
    ]
  };
  const schemaNode = q("#business-schema");
  if (schemaNode) schemaNode.textContent = JSON.stringify(businessSchema);

  const galleryImages = IMAGES.gallery || [];
  const imageEls = qa("img");
  const knownAssets = Object.values(IMAGES).filter((item) => item && typeof item === "object" && !Array.isArray(item) && item.src);
  const resolveImageAsset = (key) => {
    if (key && key.startsWith("gallery-")) return (IMAGES.gallery || [])[Number(key.split("-")[1])];
    return IMAGES[key];
  };
  imageEls.forEach((img) => {
    const sourceAsset = resolveImageAsset(img.dataset.asset);
    const matching = sourceAsset || knownAssets.find((asset) => asset.src === img.getAttribute("src"));
    if (matching) {
      img.src = matching.src;
      img.dataset.fallback = matching.fallback || "";
      if (!img.alt) img.alt = matching.alt || "";
    }
    if (!img.dataset.fallback && IMAGES.hero) img.dataset.fallback = IMAGES.hero.fallback;
    addImageFallback(img);
  });

  const heroImg = q(".hero-image");
  if (heroImg && IMAGES.hero) {
    heroImg.src = IMAGES.hero.src;
    heroImg.dataset.fallback = IMAGES.hero.fallback;
    heroImg.alt = IMAGES.hero.alt;
  }
  const filmVideo = q(".film-video");
  if (filmVideo && IMAGES.filmPoster) filmVideo.poster = IMAGES.filmPoster;
  if (filmVideo) {
    filmVideo.addEventListener("error", () => filmVideo.classList.add("video-unavailable"));
  }

  const menuList = q("#treatment-list");
  const renderTreatmentRows = (filter = "all") => {
    if (!menuList) return;
    const filtered = SPA_DATA.services.filter((service) => filter === "all" || service.category === filter);
    menuList.innerHTML = filtered.map((service) => {
      const first = service.durations[0];
      const photo = IMAGES[service.imageKey] || IMAGES.hero;
      const range = service.durations.length > 1
        ? money(first.price) + " – " + money(service.durations[service.durations.length - 1].price)
        : money(first.price);
      const durationText = service.durations.map((item) => item.minutes + " min").join(" / ");
      return '<article class="treatment-row"><img class="treatment-thumb" src="' + escapeHtml(photo.src) + '" data-fallback="' + escapeHtml(photo.fallback || "") + '" alt="' + escapeHtml(photo.alt || service.name) + '" loading="lazy">' +
        '<div class="treatment-main"><h3>' + escapeHtml(service.name) + (service.recommended ? '<span class="recommended-tag">Prior booking recommended</span>' : "") + '</h3>' +
        '<p>' + escapeHtml(service.description) + '</p><div class="treatment-meta">' + escapeHtml(categoryName(service.category)) + ' · ' + escapeHtml(durationText) + '</div></div>' +
        '<div class="treatment-action"><span class="treatment-price">' + range + '</span><button type="button" data-book-service="' + escapeHtml(service.id) + '">Select & book ↗</button></div></article>';
    }).join("");
    qa(".treatment-thumb", menuList).forEach(addImageFallback);
  };
  renderTreatmentRows();

  qa(".filter-tab").forEach((tab) => tab.addEventListener("click", () => {
    qa(".filter-tab").forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });
    renderTreatmentRows(tab.dataset.filter || "all");
  }));

  const packageGrid = q("#package-grid");
  if (packageGrid) {
    packageGrid.innerHTML = SPA_DATA.packages.map((item, index) => {
      const photo = IMAGES[item.imageKey] || IMAGES.hero;
      return '<article class="package-card"><div class="package-photo"><img src="' + escapeHtml(photo.src) + '" data-fallback="' + escapeHtml(photo.fallback || "") + '" alt="' + escapeHtml(photo.alt || item.name) + '" loading="lazy"></div>' +
        '<div class="package-body"><div class="package-topline"><span>SPA JOURNEY ' + String(index + 1).padStart(2, "0") + '</span><span>' + formatDuration(item.duration) + (item.forTwo ? ' · FOR TWO' : '') + '</span></div>' +
        '<h3>' + escapeHtml(item.name) + (item.recommended ? '<span class="recommended-tag">Prior booking recommended</span>' : '') + '</h3><p>' + escapeHtml(item.description) + '</p>' +
        '<div class="package-includes">' + item.includes.map((text) => '<span>' + escapeHtml(text) + '</span>').join("") + '</div>' +
        '<div class="package-footer"><strong>' + money(item.price) + (item.forTwo ? '<small>for two guests</small>' : '') + '</strong><button type="button" data-book-package="' + escapeHtml(item.id) + '">Book package ↗</button></div></div></article>';
    }).join("");
    qa(".package-photo img").forEach(addImageFallback);
  }

  function addImageFallback(img) {
    if (!img || img.dataset.fallbackReady) return;
    img.dataset.fallbackReady = "true";
    img.addEventListener("error", () => {
      if (!img.dataset.fallbackUsed && img.dataset.fallback) {
        img.dataset.fallbackUsed = "true";
        img.src = img.dataset.fallback;
      } else {
        img.classList.add("image-failed");
        img.removeAttribute("src");
      }
    });
  }

  qa(".signature-image img").forEach(addImageFallback);
  qa(".facility-card img, .gallery-item img").forEach(addImageFallback);

  const serviceSelect = q("#booking-service");
  const durationWrap = q("#duration-options");
  const durationInput = q("#booking-duration");
  const estimate = q("#price-estimate");
  const formFeedback = q("#form-feedback");
  const guestRadios = qa('input[name="guestType"]');
  const getGuestType = () => (q('input[name="guestType"]:checked') || {}).value || "Solo";
  const isCouple = () => getGuestType().startsWith("Couple");
  const getCurrentItem = () => {
    if (!selectedState.service) return null;
    if (selectedState.service.startsWith("package:")) return packageById(selectedState.service.slice(8));
    return serviceById(selectedState.service);
  };
  const getPriceForDuration = (item, duration) => {
    if (!item) return null;
    if (item.durations) return item.durations.find((entry) => entry.minutes === duration) || item.durations[0] || null;
    return { minutes: item.duration, price: item.price, forTwo: !!item.forTwo };
  };
  const getSelectedPrice = () => {
    const item = getCurrentItem();
    if (!item) return null;
    const entry = getPriceForDuration(item, selectedState.duration);
    if (!entry) return null;
    const forTwo = !!entry.forTwo || (!!item.forTwo);
    return { item, entry, forTwo, total: entry.price * (isCouple() && !forTwo ? 2 : 1) };
  };
  const setDuration = (minutes) => {
    selectedState.duration = Number(minutes);
    if (durationInput) durationInput.value = String(minutes);
    qa(".duration-pill").forEach((button) => button.classList.toggle("is-selected", Number(button.dataset.duration) === Number(minutes)));
    updateEstimate();
  };
  const setDurationChoices = (item) => {
    if (!durationWrap) return;
    const choices = item ? (item.durations ? item.durations.map((entry) => entry.minutes) : [item.duration]) : [30,45,60,90,120];
    durationWrap.innerHTML = choices.map((minutes, index) => '<button type="button" class="duration-pill' + (index === 0 ? ' is-selected' : '') + '" data-duration="' + minutes + '">' + minutes + ' min</button>').join("");
    durationWrap.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => setDuration(button.dataset.duration)));
    setDuration(choices[0]);
  };
  const updateEstimate = () => {
    if (!estimate) return;
    const result = getSelectedPrice();
    if (!result) {
      estimate.textContent = selectedState.service === "help" ? "We’ll help you choose" : "Choose a treatment";
      return;
    }
    estimate.textContent = money(result.total) + (result.forTwo ? " · for two" : isCouple() ? " · for two guests" : "");
  };

  if (serviceSelect) {
    serviceSelect.innerHTML = '<option value="">Choose a treatment</option><option value="help">Not sure — help me choose</option>' +
      SPA_DATA.categories.map((category) => '<optgroup label="' + escapeHtml(category.label) + '">' +
        SPA_DATA.services.filter((service) => service.category === category.id).map((service) => {
          const prices = service.durations.map((entry) => entry.minutes + ' min ' + money(entry.price)).join(" / ");
          return '<option value="' + escapeHtml(service.id) + '">' + escapeHtml(service.name + " — " + prices) + '</option>';
        }).join("") + '</optgroup>').join("") +
      '<optgroup label="Curated packages">' + SPA_DATA.packages.map((item) => '<option value="package:' + escapeHtml(item.id) + '">' + escapeHtml(item.name + " — " + item.duration + " min " + money(item.price)) + '</option>').join("") + '</optgroup>';
    serviceSelect.addEventListener("change", () => {
      selectedState.service = serviceSelect.value;
      const item = getCurrentItem();
      setDurationChoices(item);
      updateEstimate();
      if (formFeedback) formFeedback.textContent = selectedState.service === "help" ? "Tell us what kind of experience you are looking for; our team will guide you." : "Your date and time are a request. Our team will confirm availability on WhatsApp.";
    });
  }

  guestRadios.forEach((radio) => radio.addEventListener("change", updateEstimate));
  qa(".slot-pill").forEach((button) => button.addEventListener("click", () => {
    selectedState.slot = button.dataset.slot;
    const slotInput = q("#booking-slot");
    if (slotInput) slotInput.value = selectedState.slot;
    qa(".slot-pill").forEach((item) => item.classList.toggle("is-selected", item === button));
  }));

  const dateInput = q("#booking-date");
  const today = new Date();
  const localIsoDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
  if (dateInput) { dateInput.min = localIsoDate; dateInput.value = localIsoDate; }

  const selectItem = (type, id, guests) => {
    const value = type === "package" ? "package:" + id : id;
    if (serviceSelect) {
      serviceSelect.value = value;
      selectedState.service = value;
      setDurationChoices(getCurrentItem());
      const selectedPackage = type === "package" ? packageById(id) : null;
      if (guests === "couple" || (selectedPackage && selectedPackage.forTwo)) {
        const coupleRadio = q('input[name="guestType"][value^="Couple"]');
        if (coupleRadio) coupleRadio.checked = true;
      }
      updateEstimate();
    }
    const booking = q("#booking");
    if (booking) booking.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    const nameField = q('input[name="name"]');
    if (nameField) window.setTimeout(() => nameField.focus({ preventScroll: true }), 500);
  };

  document.addEventListener("click", (event) => {
    const serviceButton = event.target.closest("[data-book-service]");
    const packageButton = event.target.closest("[data-book-package]");
    if (serviceButton) selectItem("service", serviceButton.dataset.bookService, serviceButton.dataset.guests);
    if (packageButton) selectItem("package", packageButton.dataset.bookPackage, null);
  });

  const bookingForm = q("#booking-form");
  if (bookingForm) bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(bookingForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").replace(/\D/g, "");
    const date = String(formData.get("date") || "");
    const slot = String(formData.get("slot") || "");
    const serviceValue = String(formData.get("service") || "");
    const duration = String(formData.get("duration") || "");
    const note = String(formData.get("note") || "").trim();
    const feedback = formFeedback;
    if (!name || !/^[6-9]\d{9}$/.test(phone) || !date || !slot || !serviceValue || !duration) {
      if (feedback) feedback.textContent = "Please add your name, valid 10-digit mobile number, treatment, date and preferred time window.";
      const invalid = bookingForm.querySelector(":invalid");
      if (invalid) invalid.focus();
      return;
    }
    if (date < localIsoDate) {
      if (feedback) feedback.textContent = "Please choose today or a future date.";
      if (dateInput) dateInput.focus();
      return;
    }
    const selected = getCurrentItem();
    const selectionName = serviceValue === "help" ? "Not sure — please help me choose" : (selected && selected.name) || serviceValue;
    const result = getSelectedPrice();
    const preference = note || "No additional preferences";
    const message = [
      "Hello Aqua Serene Spa (HSR Layout), I would like to book an appointment:",
      "• Name: " + name,
      "• Mobile: " + phone,
      "• Guests: " + getGuestType(),
      "• Treatment: " + selectionName,
      "• Duration: " + duration + " minutes",
      "• Estimated price: " + (result ? money(result.total) : "Please advise"),
      "• Date & Slot: " + date + " · " + slot,
      "• Preferences: " + preference
    ].join("\n");
    const waUrl = SPA_DATA.whatsappUrl + "?text=" + encodeURIComponent(message);
    if (feedback) feedback.textContent = "Opening WhatsApp with your request. The spa team will confirm availability directly.";
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  const policyContent = {
    privacy: '<h3>Information you share</h3><p>Your name, mobile number, preferred treatment and appointment details are used only to respond to your booking request and coordinate your visit.</p><h3>WhatsApp communication</h3><p>When you send a booking request, the information is transferred to WhatsApp so you can contact Aqua Serene Spa. This website does not store payment details or take online payments.</p><h3>Your choices</h3><p>You may contact the spa at +91 87970 67041 to ask about the information shared in your enquiry.</p>',
    booking: '<h3>Appointment requests</h3><p>Submitting the website form opens WhatsApp with your requested details. It does not itself confirm a booking. Your appointment is confirmed only after the team replies and checks the suite and therapist schedule.</p><h3>Changes and cancellations</h3><p>Please message or call +91 87970 67041 as early as possible if you need to change or cancel a visit. The team will explain any applicable cancellation terms when confirming your appointment.</p><h3>Arrival</h3><p>Please arrive a little before your session so the team can discuss pressure preferences and comfort. Late arrival may affect the available session time.</p>',
    hygiene: '<h3>Professional wellness setting</h3><p>Aqua Serene Spa is positioned as a professional, hygienic therapeutic wellness sanctuary. All services are delivered as wellness and relaxation experiences by professional spa staff.</p><h3>Guest preparation</h3><p>Fresh linens and guest essentials are prepared for each appointment. Treatment surfaces and guest touchpoints are cleaned between sessions, and oils and products are handled with care.</p><h3>Comfort and consent</h3><p>Pressure, draping and treatment preferences are discussed before the session. Guests may ask for an adjustment or pause at any time. Services are non-medical and are not a substitute for diagnosis, physiotherapy or medical care.</p>'
  };
  const modal = q("#policy-modal");
  const modalTitle = q("#policy-title");
  const policyBody = q("#policy-content");
  let returnFocus = null;
  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (returnFocus) returnFocus.focus();
  };
  qa("[data-policy]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.policy;
    const labels = {privacy:"Privacy Policy",booking:"Booking & Cancellation Policy",hygiene:"Professional Wellness & Hygiene Standards"};
    if (!modal || !policyBody) return;
    returnFocus = button;
    modalTitle.textContent = labels[key] || "Guest information";
    policyBody.innerHTML = policyContent[key] || "";
    modal.hidden = false;
    document.body.classList.add("modal-open");
    q(".modal-close", modal).focus();
  }));
  if (modal) {
    q(".modal-close", modal).addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
  }

  const galleryButtons = qa("[data-lightbox]");
  const lightbox = q("#lightbox");
  const lightboxImage = q("#lightbox-image");
  const lightboxCaption = q("#lightbox-caption");
  let galleryIndex = 0;
  const openGallery = (index) => {
    if (!lightbox || !galleryImages.length) return;
    galleryIndex = (index + galleryImages.length) % galleryImages.length;
    const item = galleryImages[galleryIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxImage.onerror = () => {
      if (!lightboxImage.dataset.fallbackUsed) { lightboxImage.dataset.fallbackUsed = "true"; lightboxImage.src = item.fallback; }
      else lightboxImage.removeAttribute("src");
    };
    lightboxImage.dataset.fallbackUsed = "";
    lightboxCaption.textContent = item.alt;
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    q(".lightbox-close").focus();
  };
  const closeGallery = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
  };
  galleryButtons.forEach((button) => button.addEventListener("click", () => openGallery(Number(button.dataset.lightbox))));
  if (lightbox) {
    q(".lightbox-close").addEventListener("click", closeGallery);
    q(".lightbox-prev").addEventListener("click", () => openGallery(galleryIndex - 1));
    q(".lightbox-next").addEventListener("click", () => openGallery(galleryIndex + 1));
    lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeGallery(); });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") { closeModal(); closeGallery(); }
    if (lightbox && !lightbox.hidden && event.key === "ArrowRight") openGallery(galleryIndex + 1);
    if (lightbox && !lightbox.hidden && event.key === "ArrowLeft") openGallery(galleryIndex - 1);
  });

  const navToggle = q(".menu-toggle");
  const mobileNav = q("#mobile-nav");
  const closeNav = () => {
    if (!navToggle || !mobileNav) return;
    mobileNav.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  };
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      mobileNav.hidden = isOpen;
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    });
    qa("a", mobileNav).forEach((link) => link.addEventListener("click", closeNav));
    window.addEventListener("resize", () => { if (window.innerWidth > 820) closeNav(); });
  }

  if (REVIEWS.length) {
    const reviewCard = q(".review-card");
    if (reviewCard) {
      reviewCard.innerHTML = REVIEWS.slice(0, 6).map((review) =>
        '<article><p class="review-card-title">“' + escapeHtml(review.text) + '”</p><div class="review-card-bottom"><span>' + escapeHtml(review.author) + '</span><span>GOOGLE REVIEW</span></div></article>'
      ).join("");
    }
  }

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    const media = window.gsap.matchMedia();
    const revealTweens = [];
    media.add({
      reduce: "(prefers-reduced-motion: reduce)",
      wide: "(min-width: 768px)"
    }, (context) => {
      if (context.conditions.reduce) return;
      const revealTargets = window.gsap.utils.toArray(".intro-grid, .inclusion-strip, .facility-card, .signature-card, .treatment-row, .package-card, .gallery-item, .review-card, .booking-card, .location-layout, .faq-list details");
      revealTargets.forEach((target) => {
        const tween = window.gsap.fromTo(target,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: context.conditions.wide ? .72 : .52, ease: "power2.out", scrollTrigger: { trigger: target, start: "top 91%", once: true } }
        );
        revealTweens.push(tween);
      });
      return () => revealTweens.forEach((tween) => tween.kill());
    });
  }
})();