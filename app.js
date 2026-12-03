import {
  BUSINESS,
  ALL_BOOKABLE_ITEMS,
  GALLERY_ITEMS,
  LEGAL_POLICIES,
  VERIFIED_GOOGLE_REVIEWS
} from "/spa-data.js";

(() => {
  const qs = (selector, root = document) => root.querySelector(selector);
  const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);

  const getTodayIST = () => {
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(new Date());
    } catch {
      const now = new Date();
      return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
      ].join("-");
    }
  };

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isSaveDataEnabled = () =>
    Boolean(navigator.connection && navigator.connection.saveData);

  const findBookableItem = (id) =>
    ALL_BOOKABLE_ITEMS.find((item) => item.id === id) || null;

  /* ------------------------------------------------------------------------
     1. Footer Year & Graceful Image Error Fallback
     ------------------------------------------------------------------------ */
  const yearEl = qs("#copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  qsa(".media-fallback img").forEach((img) => {
    const handleImgError = () => {
      const wrapper = img.closest(".media-fallback");
      if (wrapper) wrapper.classList.add("is-img-error");
    };
    if (img.complete && img.naturalWidth === 0) {
      handleImgError();
    } else {
      img.addEventListener("error", handleImgError, { once: true });
    }
  });

  /* ------------------------------------------------------------------------
     2. Accessible Mobile Navigation Drawer (inert + Escape + resize cleanup)
     ------------------------------------------------------------------------ */
  const menuToggle = qs("#menu-toggle");
  const mobileDrawer = qs("#mobile-nav");

  const setDrawerState = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.inert = !open;
  };

  if (menuToggle && mobileDrawer) {
    setDrawerState(false);

    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerState(!currentlyOpen);
    });

    qsa("a", mobileDrawer).forEach((link) => {
      link.addEventListener("click", () => setDrawerState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setDrawerState(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820 && menuToggle.getAttribute("aria-expanded") === "true") {
        setDrawerState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Treatment Menu Category Filter (Progressive Enhancement on Static DOM)
     ------------------------------------------------------------------------ */
  const filterButtons = qsa(".filter-btn");
  const treatmentCards = qsa(".treatment-card");

  const applyCategoryFilter = (category) => {
    treatmentCards.forEach((card) => {
      const matches = category === "all" || card.dataset.category === category;
      card.hidden = !matches;
    });
  };

  filterButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter || "all";
      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      applyCategoryFilter(category);
    });

    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (index + direction + filterButtons.length) % filterButtons.length;
      filterButtons[nextIndex].focus();
      filterButtons[nextIndex].click();
    });
  });

  /* ------------------------------------------------------------------------
     4. Booking Calculator (Hard Logic for per_person vs per_couple)
     ------------------------------------------------------------------------ */
  const bookingForm = qs("#booking-form");
  const serviceSelect = qs("#booking-service");
  const durationButtons = qsa(".duration-btn");
  const durationInput = qs("#booking-duration");
  const durationHint = qs("#duration-hint");
  const dateInput = qs("#booking-date");
  const slotSelect = qs("#booking-slot");
  const nameInput = qs("#booking-name");
  const phoneInput = qs("#booking-phone");
  const noteInput = qs("#booking-note");
  const priceEstimateEl = qs("#price-estimate");
  const priceBreakdownEl = qs("#price-breakdown");
  const formStatusEl = qs("#form-status");
  const guestRadios = qsa('input[name="guestType"]');

  const todayIST = getTodayIST();
  if (dateInput) {
    dateInput.min = todayIST;
    dateInput.value = todayIST;
  }

  const state = {
    guestType: "solo",
    serviceId: "",
    durationMins: 60
  };

  const getSelectedGuestType = () => {
    const checked = qs('input[name="guestType"]:checked');
    return checked ? checked.value : "solo";
  };

  const setGuestRadio = (value) => {
    const radio = qs(`input[name="guestType"][value="${value}"]`);
    if (radio) {
      radio.checked = true;
      state.guestType = value;
    }
  };

  const setDurationSelection = (mins) => {
    state.durationMins = Number(mins);
    if (durationInput) durationInput.value = String(state.durationMins);
    durationButtons.forEach((btn) => {
      const selected = Number(btn.dataset.mins) === state.durationMins && !btn.disabled;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });
  };

  const syncDurationControls = (item) => {
    if (!item) {
      durationButtons.forEach((btn) => {
        btn.disabled = false;
        btn.removeAttribute("aria-disabled");
      });
      setDurationSelection(state.durationMins || 60);
      if (durationHint) {
        durationHint.textContent =
          state.serviceId === "help"
            ? "Select your preferred session length; our therapist will recommend the ideal ritual."
            : "Choose a treatment to see available durations.";
      }
      return;
    }

    const availableMins = item.durations.map((d) => d.mins);
    const isFixedSingle = availableMins.length === 1;

    durationButtons.forEach((btn) => {
      const mins = Number(btn.dataset.mins);
      const allowed = availableMins.includes(mins);
      btn.disabled = !allowed;
      if (allowed) {
        btn.removeAttribute("aria-disabled");
      } else {
        btn.setAttribute("aria-disabled", "true");
      }
    });

    const targetMins = availableMins.includes(state.durationMins)
      ? state.durationMins
      : availableMins[0];
    setDurationSelection(targetMins);

    if (durationHint) {
      durationHint.textContent = isFixedSingle
        ? `Fixed duration: ${availableMins[0]} min for ${item.name}.`
        : `Available durations for ${item.name}: ${availableMins.map((m) => `${m} min`).join(" or ")}.`;
    }
  };

  const computeEstimate = () => {
    const guestType = getSelectedGuestType();
    state.guestType = guestType;
    const item = findBookableItem(state.serviceId);

    if (state.serviceId === "help") {
      return {
        headline: "Our therapist will recommend & confirm price on WhatsApp",
        breakdown: "Share any tension areas or preferences below so we can tailor your session.",
        whatsappSummaryPrice: "Therapist recommendation (to be confirmed on WhatsApp)"
      };
    }

    if (!item) {
      return {
        headline: "Select a treatment to calculate",
        breakdown: "No online payment required. Pay at the spa via UPI, Card, or Cash.",
        whatsappSummaryPrice: "To be confirmed"
      };
    }

    const durationEntry =
      item.durations.find((d) => d.mins === state.durationMins) || item.durations[0];

    // CRITICAL PRICING RULE: per_couple is NEVER multiplied by 2
    if (item.pricingModel === "per_couple") {
      const formattedTotal = formatINR(durationEntry.price);
      return {
        headline: `${formattedTotal} (Total for 2 guests)`,
        breakdown:
          "Couple Suite package rate for two guests — includes private couple suite, aromatic setup, herbal infusion & attached shower access.",
        whatsappSummaryPrice: `${formattedTotal} (Total for 2 guests)`
      };
    }

    // per_person pricing model
    if (guestType === "couple") {
      const unitFormatted = formatINR(durationEntry.price);
      const totalFormatted = formatINR(durationEntry.price * 2);
      return {
        headline: `${unitFormatted} × 2 guests = ${totalFormatted}`,
        breakdown: `${item.name} (${durationEntry.mins} min) for 2 guests. Couple suite availability confirmed on WhatsApp.`,
        whatsappSummaryPrice: `${unitFormatted} × 2 guests = ${totalFormatted}`
      };
    }

    const soloFormatted = formatINR(durationEntry.price);
    return {
      headline: soloFormatted,
      breakdown: `1 guest · ${durationEntry.mins} min · Private AC suite · Pay at spa via UPI, Card, or Cash.`,
      whatsappSummaryPrice: `${soloFormatted} (Solo · 1 guest)`
    };
  };

  const renderEstimate = () => {
    const result = computeEstimate();
    if (priceEstimateEl) priceEstimateEl.textContent = result.headline;
    if (priceBreakdownEl) priceBreakdownEl.textContent = result.breakdown;
  };

  const setFieldError = (inputEl, errorId, message) => {
    const errorEl = qs(`#${errorId}`);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) {
      if (message) {
        inputEl.setAttribute("aria-invalid", "true");
      } else {
        inputEl.removeAttribute("aria-invalid");
      }
    }
  };

  const clearAllErrors = () => {
    setFieldError(serviceSelect, "service-error", "");
    setFieldError(dateInput, "date-error", "");
    setFieldError(slotSelect, "slot-error", "");
    setFieldError(nameInput, "name-error", "");
    setFieldError(phoneInput, "phone-error", "");
  };

  if (serviceSelect) {
    serviceSelect.addEventListener("change", () => {
      state.serviceId = serviceSelect.value;
      const item = findBookableItem(state.serviceId);

      // Auto-select Couple when Couples Serene Escape is chosen
      if (item && item.pricingModel === "per_couple") {
        setGuestRadio("couple");
      }

      syncDurationControls(item);
      renderEstimate();
      setFieldError(serviceSelect, "service-error", "");
    });
  }

  guestRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      state.guestType = getSelectedGuestType();
      renderEstimate();
    });
  });

  durationButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      setDurationSelection(Number(btn.dataset.mins));
      renderEstimate();
    });
  });

  [dateInput, slotSelect, nameInput, phoneInput].forEach((input) => {
    if (!input) return;
    input.addEventListener("input", () => {
      const errorId = input.getAttribute("aria-describedby");
      if (errorId) setFieldError(input, errorId, "");
    });
  });

  // Select buttons throughout menu & packages
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-select-item]");
    if (!trigger || !serviceSelect) return;

    const itemId = trigger.dataset.selectItem;
    const forceCouple = trigger.dataset.forceCouple === "true";

    serviceSelect.value = itemId;
    state.serviceId = itemId;

    const item = findBookableItem(itemId);
    if (forceCouple || (item && item.pricingModel === "per_couple")) {
      setGuestRadio("couple");
    }

    syncDurationControls(item);
    renderEstimate();
    setFieldError(serviceSelect, "service-error", "");

    const bookingSection = qs("#booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start"
      });
    }

    if (slotSelect) {
      window.setTimeout(() => slotSelect.focus({ preventScroll: true }), 320);
    }
  });

  // Form Submission -> Validation + WhatsApp URL Builder
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearAllErrors();

      const serviceValue = serviceSelect ? serviceSelect.value.trim() : "";
      const dateValue = dateInput ? dateInput.value.trim() : "";
      const slotValue = slotSelect ? slotSelect.value.trim() : "";
      const nameValue = nameInput ? nameInput.value.trim() : "";
      const rawPhone = phoneInput ? phoneInput.value.replace(/\D/g, "") : "";
      const noteValue = noteInput ? noteInput.value.trim() : "";

      let firstInvalid = null;

      if (!serviceValue) {
        setFieldError(serviceSelect, "service-error", "Please select a treatment, package, or therapist recommendation.");
        firstInvalid = firstInvalid || serviceSelect;
      }

      if (!dateValue) {
        setFieldError(dateInput, "date-error", "Please choose your preferred visit date.");
        firstInvalid = firstInvalid || dateInput;
      } else if (dateValue < todayIST) {
        setFieldError(dateInput, "date-error", "Please select today or an upcoming date (IST).");
        firstInvalid = firstInvalid || dateInput;
      }

      if (!slotValue) {
        setFieldError(slotSelect, "slot-error", "Please choose an available time window.");
        firstInvalid = firstInvalid || slotSelect;
      }

      if (!nameValue || nameValue.length < 2) {
        setFieldError(nameInput, "name-error", "Please enter your full name.");
        firstInvalid = firstInvalid || nameInput;
      }

      if (!/^[6-9]\d{9}$/.test(rawPhone)) {
        setFieldError(
          phoneInput,
          "phone-error",
          "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
        );
        firstInvalid = firstInvalid || phoneInput;
      }

      if (firstInvalid) {
        if (formStatusEl) {
          formStatusEl.className = "form-status is-error";
          formStatusEl.textContent = "Please review the highlighted fields above before opening WhatsApp.";
        }
        firstInvalid.focus();
        return;
      }

      const item = findBookableItem(serviceValue);
      const guestLabel =
        (item && item.pricingModel === "per_couple") || state.guestType === "couple"
          ? "Couple (2 guests)"
          : "Solo (1 guest)";
      const treatmentLabel =
        serviceValue === "help"
          ? "Not sure — please help me choose"
          : item
            ? item.name
            : serviceValue;
      const estimate = computeEstimate();

      const lines = [
        `Hello ${BUSINESS.brandName}, I would like to request an appointment:`,
        `• Guests: ${guestLabel}`,
        `• Treatment: ${treatmentLabel}`,
        `• Duration: ${state.durationMins} minutes`,
        `• Estimated Total: ${estimate.whatsappSummaryPrice}`,
        `• Preferred Date: ${dateValue}`,
        `• Time Window: ${slotValue}`,
        `• Name: ${nameValue}`,
        `• Mobile: +91 ${rawPhone}`,
        `• Preferences / Notes: ${noteValue || "None specified"}`
      ];

      const whatsappUrl = `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(lines.join("\n"))}`;

      if (formStatusEl) {
        formStatusEl.className = "form-status is-success";
        formStatusEl.replaceChildren();
        const msg = document.createElement("span");
        msg.textContent =
          "Your WhatsApp booking summary is ready. Our front desk will manually confirm suite availability. ";
        const link = document.createElement("a");
        link.href = whatsappUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Open WhatsApp Request Now";
        formStatusEl.append(msg, link);
      }

      // Trigger anchor navigation cleanly without using window.alert
      const tempLink = document.createElement("a");
      tempLink.href = whatsappUrl;
      tempLink.target = "_blank";
      tempLink.rel = "noopener noreferrer";
      tempLink.click();
    });
  }

  /* ------------------------------------------------------------------------
     5. Accessible Legal Policy Modal (<dialog>)
     ------------------------------------------------------------------------ */
  const policyDialog = qs("#policy-dialog");
  const policyTitle = qs("#policy-dialog-title");
  const policyBody = qs("#policy-dialog-body");
  const policyClose = qs("#policy-close");
  let lastPolicyTrigger = null;

  const openPolicyModal = (key, triggerEl) => {
    const policy = LEGAL_POLICIES[key];
    if (!policyDialog || !policy) return;
    lastPolicyTrigger = triggerEl || null;
    if (policyTitle) policyTitle.textContent = policy.title;
    if (policyBody) policyBody.innerHTML = policy.bodyHtml;
    document.body.classList.add("dialog-open");
    policyDialog.showModal();
  };

  const closePolicyModal = () => {
    if (!policyDialog || !policyDialog.open) return;
    policyDialog.close();
  };

  qsa("[data-open-policy]").forEach((btn) => {
    btn.addEventListener("click", () => openPolicyModal(btn.dataset.openPolicy, btn));
  });

  if (policyClose) {
    policyClose.addEventListener("click", closePolicyModal);
  }

  if (policyDialog) {
    policyDialog.addEventListener("click", (event) => {
      if (event.target === policyDialog) closePolicyModal();
    });
    policyDialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
      if (lastPolicyTrigger) lastPolicyTrigger.focus();
    });
  }

  /* ------------------------------------------------------------------------
     6. Accessible Sanctuary Lightbox (<dialog>, zero empty <img src="">)
     ------------------------------------------------------------------------ */
  const lightboxDialog = qs("#lightbox-dialog");
  const lightboxMedia = qs("#lightbox-media");
  const lightboxCaption = qs("#lightbox-caption");
  const lightboxClose = qs("#lightbox-close");
  const lightboxPrev = qs("#lightbox-prev");
  const lightboxNext = qs("#lightbox-next");
  let activeGalleryIndex = 0;
  let lastLightboxTrigger = null;

  const renderLightboxSlide = (index) => {
    if (!lightboxMedia || !GALLERY_ITEMS.length) return;
    activeGalleryIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[activeGalleryIndex];

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt;
    img.width = item.width;
    img.height = item.height;
    img.referrerPolicy = "no-referrer";

    lightboxMedia.replaceChildren(img);
    if (lightboxCaption) {
      lightboxCaption.textContent = `${activeGalleryIndex + 1} / ${GALLERY_ITEMS.length} · ${item.caption}`;
    }
  };

  const openLightbox = (index, triggerEl) => {
    if (!lightboxDialog) return;
    lastLightboxTrigger = triggerEl || null;
    renderLightboxSlide(index);
    document.body.classList.add("dialog-open");
    lightboxDialog.showModal();
  };

  qsa("[data-lightbox-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(Number(btn.dataset.lightboxIndex) || 0, btn);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", () => lightboxDialog && lightboxDialog.close());
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => renderLightboxSlide(activeGalleryIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => renderLightboxSlide(activeGalleryIndex + 1));
  }

  if (lightboxDialog) {
    lightboxDialog.addEventListener("click", (event) => {
      if (event.target === lightboxDialog) lightboxDialog.close();
    });
    lightboxDialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderLightboxSlide(activeGalleryIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        renderLightboxSlide(activeGalleryIndex + 1);
      }
    });
    lightboxDialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
      if (lightboxMedia) lightboxMedia.replaceChildren();
      if (lastLightboxTrigger) lastLightboxTrigger.focus();
    });
  }

  /* ------------------------------------------------------------------------
     7. Lazy Ambient Film Controller (Respects Reduced Motion & Save-Data)
     ------------------------------------------------------------------------ */
  const filmContainer = qs("#film-container");
  const ambientVideo = qs("#ambient-video");
  const filmToggle = qs("#film-toggle");
  let videoLoaded = false;
  let userPaused = false;

  const loadVideoSource = () => {
    if (videoLoaded || !filmContainer || !ambientVideo) return;
    const src = filmContainer.dataset.videoSrc;
    if (!src) return;
    const source = document.createElement("source");
    source.src = src;
    source.type = "video/mp4";
    ambientVideo.appendChild(source);
    ambientVideo.load();
    videoLoaded = true;
  };

  const setFilmPlayingUI = (playing) => {
    if (filmContainer) filmContainer.classList.toggle("is-playing", playing);
    if (filmToggle) {
      filmToggle.setAttribute("aria-pressed", String(playing));
      filmToggle.textContent = playing ? "Pause Ambient Film" : "Play Ambient Film";
    }
  };

  const playAmbientFilm = async () => {
    if (!ambientVideo) return;
    loadVideoSource();
    try {
      await ambientVideo.play();
      setFilmPlayingUI(true);
    } catch {
      setFilmPlayingUI(false);
    }
  };

  const pauseAmbientFilm = () => {
    if (!ambientVideo) return;
    ambientVideo.pause();
    setFilmPlayingUI(false);
  };

  if (ambientVideo) {
    ambientVideo.addEventListener("error", () => {
      setFilmPlayingUI(false);
    });
  }

  if (filmToggle) {
    filmToggle.addEventListener("click", () => {
      const isPlaying = filmToggle.getAttribute("aria-pressed") === "true";
      if (isPlaying) {
        userPaused = true;
        pauseAmbientFilm();
      } else {
        userPaused = false;
        playAmbientFilm();
      }
    });
  }

  if (filmContainer && ambientVideo && "IntersectionObserver" in window) {
    const filmObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!userPaused && !prefersReducedMotion() && !isSaveDataEnabled()) {
              playAmbientFilm();
            }
          } else if (!ambientVideo.paused) {
            pauseAmbientFilm();
          }
        });
      },
      { threshold: 0.35 }
    );
    filmObserver.observe(filmContainer);
  }

  /* ------------------------------------------------------------------------
     8. Verified Google Reviews Slot (Renders only real verified entries)
     ------------------------------------------------------------------------ */
  const reviewsSlot = qs("#verified-reviews-slot");
  if (reviewsSlot && Array.isArray(VERIFIED_GOOGLE_REVIEWS) && VERIFIED_GOOGLE_REVIEWS.length > 0) {
    const fragment = document.createDocumentFragment();
    VERIFIED_GOOGLE_REVIEWS.forEach((review) => {
      const figure = document.createElement("figure");
      figure.className = "verified-review-card";

      const quote = document.createElement("blockquote");
      quote.textContent = `“${review.text}”`;

      const caption = document.createElement("figcaption");
      caption.textContent = `${review.author} · ${review.dateLabel || "Verified Google Review"}`;

      figure.append(quote, caption);
      fragment.appendChild(figure);
    });
    reviewsSlot.replaceChildren(fragment);
    reviewsSlot.hidden = false;
  }

  /* ------------------------------------------------------------------------
     9. Progressive Scroll Reveals (Zero Invisible Content Trap)
     ------------------------------------------------------------------------ */
  const revealNodes = qsa("[data-reveal]");
  if (revealNodes.length && "IntersectionObserver" in window && !prefersReducedMotion()) {
    document.documentElement.classList.add("js-ready");

    const viewportBottom = window.innerHeight || 900;
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    revealNodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < viewportBottom * 0.95) {
        node.setAttribute("data-reveal", "visible");
      } else {
        node.setAttribute("data-reveal", "pending");
        revealObserver.observe(node);
      }
    });
  }
})();
