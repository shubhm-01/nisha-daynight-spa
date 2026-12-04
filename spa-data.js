/**
 * Aqua Serene Parlour - HSR Layout, Bengaluru
 * Single Source of Truth (v2)
 *
 * Update verified business fields marked [VERIFY] before custom domain cutover.
 * Keep index.html static markup and JSON-LD synchronized with this module.
 */

export const BUSINESS = {
  brandName: "Aqua Serene Parlour - HSR Layout",
  shortName: "Aqua Serene Parlour",
  tagline: "A quieter kind of luxury on 14th Main Road.",
  address: {
    street: "254, 14th Main Rd, Sector 5, HSR Layout",
    locality: "Bengaluru",
    region: "Karnataka",
    postalCode: "560102",
    country: "IN",
    // [VERIFY] Confirm Sector 5 vs 7th Sector matches exact Google Business Profile address string
    full: "254, 14th Main Rd, Sector 5, HSR Layout, Bengaluru, Karnataka 560102"
  },
  landmark: "Near Nemo Aqua Pets, 14th Main Rd",
  areasServed: [
    "HSR Layout (Sector 1–7)",
    "27th Main",
    "Agara",
    "Koramangala",
    "BTM Layout",
    "Bellandur ORR"
  ],
  phoneDisplay: "+91 87970 67041",
  phoneTel: "+918797067041",
  whatsappNumber: "918797067041",
  whatsappBaseUrl: "https://wa.me/918797067041",
  // Verified daily operating hours (midnight-crossing per Google Search Central: opens "06:00", closes "03:00")
  hours: {
    display: "Open Daily · 6:00 AM – 3:00 AM",
    shortLabel: "6:00 AM – 3:00 AM",
    opens: "06:00",
    closes: "03:00",
    timeWindows: [
      {
        id: "early-morning",
        label: "Early Morning",
        range: "6:00 AM – 10:00 AM",
        value: "Early Morning (6:00 AM – 10:00 AM)"
      },
      {
        id: "late-morning",
        label: "Late Morning",
        range: "10:00 AM – 2:00 PM",
        value: "Late Morning (10:00 AM – 2:00 PM)"
      },
      {
        id: "afternoon",
        label: "Afternoon",
        range: "2:00 PM – 6:00 PM",
        value: "Afternoon (2:00 PM – 6:00 PM)"
      },
      {
        id: "evening",
        label: "Evening",
        range: "6:00 PM – 10:00 PM",
        value: "Evening (6:00 PM – 10:00 PM)"
      },
      {
        id: "late-night",
        label: "Late Night",
        range: "10:00 PM – 3:00 AM",
        value: "Late Night (10:00 PM – 3:00 AM)"
      }
    ]
  },
  paymentAccepted: ["UPI", "Credit / Debit Cards", "Cash"],
  bookingPolicyShort:
    "No online payment is collected on this website. Submitting this form opens a pre-filled WhatsApp message; your appointment is confirmed manually by our front desk.",
  // [VERIFY] Replace with exact Google Business Profile share link and review link
  gbpUrl:
    "https://www.google.com/maps/search/?api=1&query=Aqua+Serene+Parlour+-+HSR+Layout,+254,+14th+Main+Rd,+Sector+5,+HSR+Layout,+Bengaluru,+Karnataka+560102",
  gbpReviewUrl:
    "https://www.google.com/search?q=Aqua+Serene+Parlour+HSR+Layout+Bengaluru+reviews",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Aqua+Serene+Parlour+-+HSR+Layout,+254,+14th+Main+Rd,+Sector+5,+HSR+Layout,+Bengaluru,+Karnataka+560102&output=embed",
  // [VERIFY] Update to custom domain (e.g., https://aquaserenespa.in/) upon cutover
  canonicalUrl: "https://aquaserenespa.pages.dev/",
  // [VERIFY] Confirm exact latitude & longitude from Google Business Profile pin
  geo: {
    latitude: 12.9121,
    longitude: 77.6387
  },
  currency: "INR",
  priceRange: "₹899–₹4,499",
  entryFullBodyPrice: 1299
};

export const CATEGORIES = [
  { id: "all", label: "All Treatments" },
  { id: "massage", label: "Massage Therapies" },
  { id: "ayurvedic", label: "Ayurvedic Rituals" },
  { id: "focused", label: "Focused Care" },
  { id: "facials", label: "Facials & Body Scrubs" }
];

export const TREATMENTS = [
  {
    id: "classic-relaxation",
    name: "Classic Relaxation Full-Body Massage",
    category: "massage",
    categoryLabel: "Massage Therapies",
    tag: "Entry Full-Body",
    description:
      "Smooth, unhurried full-body strokes with gentle-to-medium pressure to unwind daily fatigue and calm the nervous system.",
    pricingModel: "per_person",
    durations: [
      { mins: 60, price: 1299 },
      { mins: 90, price: 1899 }
    ]
  },
  {
    id: "swedish-aromatherapy",
    name: "Swedish Aromatherapy",
    category: "massage",
    categoryLabel: "Massage Therapies",
    tag: "Most Loved",
    description:
      "Flowing Swedish bodywork paired with cold-pressed aromatic botanical oils selected around your preferred mood.",
    pricingModel: "per_person",
    durations: [
      { mins: 60, price: 1399 },
      { mins: 90, price: 1999 }
    ]
  },
  {
    id: "deep-tissue-release",
    name: "Deep Tissue Release",
    category: "massage",
    categoryLabel: "Massage Therapies",
    tag: "Desk-Job Relief",
    description:
      "Slow, deliberate pressure targeting stubborn knots across the upper back, shoulders, lower back, and tired legs.",
    pricingModel: "per_person",
    durations: [
      { mins: 60, price: 1499 },
      { mins: 90, price: 2099 }
    ]
  },
  {
    id: "balinese-hot-stone",
    name: "Balinese & Hot Stone Ritual",
    category: "massage",
    categoryLabel: "Massage Therapies",
    tag: "Warm-Oil Ritual",
    description:
      "Rhythmic Balinese palm work combined with smooth heated basalt stones to melt deep muscular tension.",
    pricingModel: "per_person",
    durations: [
      { mins: 60, price: 1599 },
      { mins: 90, price: 2199 }
    ]
  },
  {
    id: "traditional-thai-dry",
    name: "Traditional Thai Dry Therapy",
    category: "massage",
    categoryLabel: "Massage Therapies",
    tag: "Oil-Free Mobility",
    description:
      "A clothed, oil-free sequence of assisted stretches and acupressure compressions designed to restore mobility.",
    pricingModel: "per_person",
    durations: [
      { mins: 60, price: 1499 },
      { mins: 90, price: 2099 }
    ]
  },
  {
    id: "abhyanga-herbal-oil",
    name: "Abhyanga Warm Herbal Oil Ritual",
    category: "ayurvedic",
    categoryLabel: "Ayurvedic Rituals",
    tag: "Traditional Warm Oil",
    description:
      "An enveloping Ayurvedic-inspired warm herbal oil ritual performed with steady, synchronised strokes for deep grounding.",
    pricingModel: "per_person",
    durations: [
      { mins: 60, price: 1599 },
      { mins: 90, price: 2299 }
    ]
  },
  {
    id: "potli-herbal-compress",
    name: "Potli Herbal Compress Therapy",
    category: "ayurvedic",
    categoryLabel: "Ayurvedic Rituals",
    tag: "Warm Herbal Bundles",
    description:
      "Heated muslin pouches filled with aromatic herbs applied with rhythmic compressions to soothe stiff joints and muscles.",
    pricingModel: "per_person",
    durations: [
      { mins: 60, price: 1799 },
      { mins: 90, price: 2499 }
    ]
  },
  {
    id: "neck-shoulder-back-relief",
    name: "Neck, Shoulder & Back Desk-Relief",
    category: "focused",
    categoryLabel: "Focused Care",
    tag: "Targeted Care",
    description:
      "Concentrated, pressure-adjustable upper-body therapy tailored for Bengaluru workdays and screen-heavy posture.",
    pricingModel: "per_person",
    durations: [
      { mins: 45, price: 999 },
      { mins: 60, price: 1299 }
    ]
  },
  {
    id: "foot-reflexology-unwind",
    name: "Foot Reflexology & Leg Unwind",
    category: "focused",
    categoryLabel: "Focused Care",
    tag: "Grounding Pause",
    description:
      "Attentive pressure-point footwork and lower-leg massage to relieve heaviness after commuting or long hours standing.",
    pricingModel: "per_person",
    durations: [
      { mins: 45, price: 899 },
      { mins: 60, price: 1199 }
    ]
  },
  {
    id: "botanical-glow-facial",
    name: "Botanical Glow Facial",
    category: "facials",
    categoryLabel: "Facials & Body Scrubs",
    tag: "Restorative Skincare",
    description:
      "A gentle cleanse, botanical exfoliation, soothing clay mask, and relaxing facial massage for fresh, hydrated skin.",
    pricingModel: "per_person",
    durations: [{ mins: 60, price: 1699 }]
  },
  {
    id: "coffee-sea-salt-polish",
    name: "Organic Coffee & Sea Salt Body Polish",
    category: "facials",
    categoryLabel: "Facials & Body Scrubs",
    tag: "Full-Body Exfoliation",
    description:
      "Invigorating roasted coffee and mineral sea-salt exfoliation finished with a warm rinse and nourishing botanical lotion.",
    pricingModel: "per_person",
    durations: [{ mins: 45, price: 1399 }]
  }
];

export const PACKAGES = [
  {
    id: "weekday-calm-reset",
    name: "Weekday Calm Reset",
    audience: "Solo · 90 min",
    description:
      "A balanced mid-week pause pairing a full-body massage with restorative footwork and warm herbal tea.",
    inclusions: [
      "60-min Swedish or Deep Tissue Massage",
      "30-min Foot Reflexology",
      "Warm Herbal Infusion"
    ],
    pricingModel: "per_person",
    durations: [{ mins: 90, price: 2199 }]
  },
  {
    id: "complete-renewal-ritual",
    name: "Complete Renewal Ritual",
    audience: "Solo · 120 min",
    description:
      "Two unhurried hours of head-to-toe exfoliation, aromatherapy bodywork, botanical skincare, and steam/shower refresh.",
    inclusions: [
      "30-min Organic Body Scrub",
      "60-min Aromatherapy Massage",
      "30-min Botanical Facial",
      "Steam & Attached Shower Access"
    ],
    pricingModel: "per_person",
    durations: [{ mins: 120, price: 3299 }]
  },
  {
    id: "couples-serene-escape",
    name: "Couples Serene Escape",
    audience: "For Two · 90 min",
    description:
      "An unhurried side-by-side massage journey in our private couple suite, thoughtfully prepared for two guests.",
    inclusions: [
      "Side-by-side 90-min Aromatherapy or Deep Tissue",
      "Private Couple Suite & Aromatic Suite Setup",
      "Warm Herbal Infusion for Two",
      "Attached Shower Access"
    ],
    pricingModel: "per_couple",
    durations: [{ mins: 90, price: 4499 }]
  }
];

export const ALL_BOOKABLE_ITEMS = [...TREATMENTS, ...PACKAGES];

export const GALLERY_ITEMS = [
  {
    id: "gallery-suite",
    src: "/assets/images/hero-sanctuary.jpg",
    width: 1408,
    height: 792,
    caption: "Private AC Single Suite · Warm travertine walls and crisp alabaster linen",
    alt: "Private indoor single treatment suite at Aqua Serene Parlour with honed travertine walls, timber massage bed, alabaster linen, and eucalyptus"
  },
  {
    id: "gallery-oils",
    src: "/assets/images/massage-ritual.jpg",
    width: 1200,
    height: 900,
    caption: "Botanical Apothecary · Cold-pressed aromatherapy oils and heated basalt stones",
    alt: "Amber apothecary bottles of cold-pressed aromatherapy massage oils beside smooth heated basalt stones and organic cotton towels on travertine"
  },
  {
    id: "gallery-couple",
    src: "/assets/images/couple-suite.jpg",
    width: 1200,
    height: 900,
    caption: "Dedicated Couple Suite · Side-by-side treatment tables and herbal tea service",
    alt: "Private indoor couple spa suite with two side-by-side wooden massage tables dressed in white linen, ambient bronze lanterns, and herbal tea"
  },
  {
    id: "gallery-ayurveda",
    src: "/assets/images/ayurvedic-ritual.jpg",
    width: 1200,
    height: 900,
    caption: "Ayurvedic Ritual Preparation · Warm herbal oil in hammered brass and muslin potli",
    alt: "Hammered brass vessel with warm herbal Ayurvedic oil alongside hand-tied muslin potli compress bundles, tulsi leaves, and sandalwood"
  },
  {
    id: "gallery-skincare",
    src: "/assets/images/facial-botanical.jpg",
    width: 1200,
    height: 900,
    caption: "Botanical Skincare · Organic coffee sea-salt polish and mineral green clay",
    alt: "Ceramic bowls of organic roasted coffee sea-salt scrub and soothing green botanical clay mask with wooden brush and rolled steam towels"
  }
];

export const FAQS = [
  {
    question: "Where exactly is Aqua Serene Parlour located in HSR Layout?",
    answer:
      "We are located at 254, 14th Main Rd, Sector 5, HSR Layout, Bengaluru, Karnataka 560102, near Nemo Aqua Pets. Use our Google Maps directions link for the easiest approach, and call our front desk if you would like nearby parking guidance before arriving."
  },
  {
    question: "What are your operating hours, and are walk-ins accepted?",
    answer:
      "We are open daily from 6:00 AM to 3:00 AM (next day). Walk-ins are welcome whenever a suite and therapist are available, though advance WhatsApp booking is recommended—especially for late-night slots, weekend visits, and our couple suite."
  },
  {
    question: "Is the full 45, 60, 90, or 120-minute duration hands-on therapy time?",
    answer:
      "Yes. Your listed treatment duration is dedicated to the therapy itself. A brief pressure and oil consultation along with settling-in time is arranged around your session so you receive the full experience."
  },
  {
    question: "Are private rooms, couple suites, and attached showers available?",
    answer:
      "Private air-conditioned single suites are standard for every solo session. Our dedicated couple suite and attached shower/steam access are available on request—please book ahead on WhatsApp so our front desk can reserve them for your time slot."
  },
  {
    question: "What hygiene and sanitation standards do you follow between guests?",
    answer:
      "Every guest receives fresh sanitised linens, clean towels, and disposable essentials. Treatment surfaces, bolsters, and touchpoints are sanitised thoroughly between appointments, and you are always welcome to ask our team about room preparation."
  },
  {
    question: "Which massage is best for desk-job neck, shoulder, and lower-back stiffness?",
    answer:
      "For focused upper-body tension, guests often choose our Neck, Shoulder & Back Desk-Relief (45 or 60 min). For full-body muscular tightness, Deep Tissue Release (60 or 90 min) is ideal. Please note that all spa sessions are non-medical wellness therapies."
  },
  {
    question: "How does booking work, and what payment methods are accepted?",
    answer:
      "No online payment is collected on this website. Submitting the booking form opens a pre-filled WhatsApp message to our front desk (+91 87970 67041), who manually confirm suite availability. At the spa, we accept UPI, Credit/Debit Cards, and Cash."
  }
];

export const LEGAL_POLICIES = {
  privacy: {
    title: "Privacy Policy",
    bodyHtml: `
      <h3>Information You Share</h3>
      <p>Details entered into the appointment request form—such as your name, 10-digit mobile number, preferred treatment, date, and notes—are used solely to prepare your WhatsApp booking message and coordinate your visit.</p>
      <h3>WhatsApp Communication & Zero Online Payments</h3>
      <p>This static website does not store form submissions in a database, does not set tracking cookies, and does not process online payments. When you click "Send Request on WhatsApp", your browser opens WhatsApp directly to message Aqua Serene Parlour.</p>
      <h3>Contact & Data Questions</h3>
      <p>If you have any questions about information shared during your enquiry, please call or message our front desk on +91 87970 67041.</p>
    `
  },
  booking: {
    title: "Booking & Cancellation Policy",
    bodyHtml: `
      <h3>Manual Front-Desk Confirmation</h3>
      <p>Submitting the website form generates a WhatsApp request and does not automatically confirm an appointment. Your booking is confirmed only once our front desk replies on WhatsApp to confirm suite and therapist availability.</p>
      <h3>Couple Suite & Steam Reservations</h3>
      <p>Private AC single suites are standard for solo visits. Couple suite reservations and attached shower/steam access are subject to slot availability—advance booking on WhatsApp is strongly recommended.</p>
      <h3>Rescheduling & Arrival</h3>
      <p>Please arrive 10 minutes before your confirmed slot for a brief comfort and pressure consultation. If you need to reschedule or cancel, please inform us on +91 87970 67041 as early as possible.</p>
    `
  },
  hygiene: {
    title: "Wellness & Hygiene Standards",
    bodyHtml: `
      <h3>Professional Therapeutic Sanctuary</h3>
      <p>Aqua Serene Parlour - HSR Layout operates strictly as a professional, hygienic wellness and relaxation sanctuary. All therapies are non-medical wellness services and are not a substitute for clinical diagnosis or physiotherapy.</p>
      <h3>Room Preparation Between Guests</h3>
      <p>Freshly laundered linens, clean towels, and single-use essentials are prepared for every session. Treatment tables, oil warmers, stones, and high-touch surfaces are sanitised between appointments.</p>
      <h3>Guest Comfort & Consent</h3>
      <p>Pressure preference, focus areas, and draping comfort are discussed before every therapy begins. Guests may request pressure adjustments or pause a session at any point.</p>
    `
  }
};

/**
 * VERIFIED_GOOGLE_REVIEWS
 * Keep empty until real, permissioned Google Business Profile reviews are verified.
 * Example shape when ready:
 * {
 *   author: "Verified Guest Name",
 *   dateLabel: "March 2026",
 *   text: "Exact unmodified quote from Google Business Profile."
 * }
 */
export const VERIFIED_GOOGLE_REVIEWS = [];
