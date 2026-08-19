export const SPA_INFO = {
  name: "Olivia Spa Meerut",
  tagline: "Relax. Rejuvenate. Restore.",
  altTaglines: [
    "Meerut's Premier 24-Hour Sanctuary of Serenity",
    "Where Luxury Meets Holistic Healing",
    "Unwind in Pure Elegance, Anytime"
  ],
  category: "24-Hour Luxury Spa & Health Club",
  rating: 4.8,
  reviewCount: 79,
  hours: "Open 24 Hours (7 Days a Week)",
  address: "Subharatri University, Bagpat By Pass, Ved Vyas Puri, Sector-3, Ansal's Sushant City, Meerut, Uttar Pradesh - 250001",
  landmark: "Opposite Subharatri University, Bagpat Bypass",
  phone: "076689 98299",
  phoneFormatted: "+91 76689 98299",
  whatsappNumber: "917668998299",
  email: "info@oliviaspameerut.com",
};

export const HIGHLIGHT_STATS = [
  { label: "Google Rating", value: "4.8★", sub: "79 Verified Reviews" },
  { label: "Availability", value: "24 / 7", sub: "Round-the-Clock Service" },
  { label: "Certified Therapists", value: "15+", sub: "Experienced & Trained" },
  { label: "Sanitized Suites", value: "100%", sub: "Private & Ultra-Hygienic" },
];

export const CATEGORIES = [
  "All Services",
  "Body Massages",
  "Facials & Skin Care",
  "Body Treatments",
  "Salon Add-ons",
  "Wellness Packages"
];

export const SERVICES = [
  // Body Massages
  {
    id: "swedish-massage",
    name: "Swedish Massage",
    category: "Body Massages",
    duration: "60 mins",
    price: 1499,
    originalPrice: 1999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
    description: "Classic gentle full-body massage using long gliding strokes, kneading, and circular movements to ease muscle tension and boost blood flow.",
    benefits: [
      "Relieves daily stress & anxiety",
      "Improves blood circulation",
      "Relaxes tight shoulder & back muscles",
      "Promotes deep restorative sleep"
    ],
    details: "Using natural warm aromatic oils, our certified therapist applies light to medium pressure tailored to your preference. Ideal for first-time spa visitors and those seeking complete relaxation."
  },
  {
    id: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    category: "Body Massages",
    duration: "60 mins",
    price: 1899,
    originalPrice: 2499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
    description: "Targeted firm-pressure therapy focused on deep muscle layers and connective tissues to release chronic tension and knots.",
    benefits: [
      "Breaks down stubborn muscle knots",
      "Relieves chronic back & neck pain",
      "Speeds up post-workout muscle recovery",
      "Increases joint flexibility"
    ],
    details: "Utilizes firm pressure and slow deep strokes targeting inner muscle fibers. Perfect for athletes, active individuals, or anyone carrying intense physical strain."
  },
  {
    id: "balinese-massage",
    name: "Balinese Massage",
    category: "Body Massages",
    duration: "60 mins",
    price: 1799,
    originalPrice: 2299,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
    description: "Exotic Indonesian therapy combining gentle stretches, acupressure, palm pressure, and essential oils for physical and mental harmony.",
    benefits: [
      "Harmonizes energy pathways",
      "Stimulates lymphatic drainage",
      "Relieves joint stiffness",
      "Deeply hydrates skin with tropical oils"
    ],
    details: "Inspired by ancient Bali traditions, this ritual combines stretching and rhythmical strokes to rejuvenate your body from head to toe."
  },
  {
    id: "aromatherapy-massage",
    name: "Aromatherapy Massage",
    category: "Body Massages",
    duration: "60 mins",
    price: 1699,
    originalPrice: 2199,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800",
    description: "Sensory healing experience blending custom pure botanical essential oils with soothing massage techniques to calm mind and body.",
    benefits: [
      "Enhances mood & mental clarity",
      "Custom essential oil blend choice",
      "Reduces insomnia & headache symptoms",
      "Silky smooth skin feel"
    ],
    details: "Select your preferred aroma profile (Lavender, Eucalyptus, Jasmine, or Sandalwood) before the session begins for a personalized sensory journey."
  },
  {
    id: "hot-stone-massage",
    name: "Hot Stone Massage",
    category: "Body Massages",
    duration: "75 mins",
    price: 2199,
    originalPrice: 2799,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
    description: "Smooth volcanic basalt stones heated to optimal temperature applied along key energy points to melt away deep-seated tension.",
    benefits: [
      "Penetrating heat relaxes deep muscle tissue",
      "Eases severe joint stiffness",
      "Boosts metabolic circulation",
      "Deeply grounding & comforting"
    ],
    details: "Warm river basalt stones retain thermal heat that penetrates deep into your muscle belly, allowing seamless tension relief without intense physical discomfort."
  },
  {
    id: "thai-massage",
    name: "Traditional Thai Massage",
    category: "Body Massages",
    duration: "75 mins",
    price: 1999,
    originalPrice: 2599,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1591343393582-3e405c86b774?auto=format&fit=crop&q=80&w=800",
    description: "Interactive dry stretch therapy incorporating assisted yoga postures, rhythm compression, and Sen line energy work.",
    benefits: [
      "Improves total body flexibility",
      "Boosts natural energy flow",
      "Relieves posture alignment fatigue",
      "No oil required – comfortable loose apparel"
    ],
    details: "Performed on a comfortable padded floor mat. The therapist guides your body through gentle yoga-like stretches while applying rhythmic pressure along Sen energy lines."
  },
  {
    id: "couples-massage",
    name: "Royal Couple's Massage",
    category: "Body Massages",
    duration: "60 mins",
    price: 3499,
    originalPrice: 4499,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
    description: "Side-by-side synchronized full-body massage for two in our private VIP romantic suite with ambient candles and complementary herbal tea.",
    benefits: [
      "Private VIP couples suite setup",
      "Synchronized dual therapist massage",
      "Includes welcome drink & herbal tea",
      "Perfect anniversary or date luxury"
    ],
    details: "Share a peaceful retreat with your partner. Choose between Swedish or Aromatherapy massage options in our climate-controlled private suite."
  },

  // Facials & Skin Care
  {
    id: "gold-facial",
    name: "24K Royal Gold Facial",
    category: "Facials & Skin Care",
    duration: "60 mins",
    price: 1899,
    originalPrice: 2499,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
    description: "Luminous skin treatment utilizing 24K nano-gold foil, collagen boosters, and botanical serums to restore youthful radiance.",
    benefits: [
      "Imparts immediate golden skin glow",
      "Stimulates natural collagen production",
      "Fades hyperpigmentation & dark spots",
      "Deeply hydrates mature skin"
    ],
    details: "Includes deep cleansing, exfoliation, gold foil sheet mask, ultrasonic serum infusion, and a relaxing neck and shoulder massage."
  },
  {
    id: "diamond-facial",
    name: "Diamond Microdermabrasion Facial",
    category: "Facials & Skin Care",
    duration: "60 mins",
    price: 2199,
    originalPrice: 2799,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1512290900673-7002008770df?auto=format&fit=crop&q=80&w=800",
    description: "Advanced exfoliating facial utilizing real diamond-dust scrub and microdermabrasion serum for velvet smooth, crystal clear complexion.",
    benefits: [
      "Refines enlarged skin pores",
      "Removes dead skin cells & blackheads",
      "Smooths uneven skin texture",
      "Restores natural skin luminosity"
    ],
    details: "Perfect before weddings or major celebrations. Leaves your skin looking polished, vibrant, and flawless under any lighting."
  },
  {
    id: "fruit-glow-facial",
    name: "Organic Fruit Glow Facial",
    category: "Facials & Skin Care",
    duration: "45 mins",
    price: 999,
    originalPrice: 1499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    description: "Gentle natural facial packed with fresh fruit enzymes, vitamins C & E, and antioxidant papaya extract for sensitive skin.",
    benefits: [
      "100% natural organic ingredients",
      "Calms sensitive or irritated skin",
      "Instant hydration boost",
      "Suitable for all skin types"
    ],
    details: "A quick refreshed glow booster using chemical-free natural fruit extracts that gently nourish without causing redness."
  },
  {
    id: "hydra-facial",
    name: "Advanced Hydra Glow Facial",
    category: "Facials & Skin Care",
    duration: "60 mins",
    price: 2499,
    originalPrice: 3299,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800",
    description: "Multi-step medical-grade hydro-infusion technology that cleanses, extracts pore impurities, and saturates skin with hyaluronic serums.",
    benefits: [
      "Painless pore extraction",
      "Intense hyaluronic acid hydration",
      "Plumps fine dehydration lines",
      "Zero downtime, immediate results"
    ],
    details: "Combines vortex suction cleansing, mild salicylic exfoliation, and deep hyaluronic peptide infusion for maximum skin clarity and glass skin sheen."
  },

  // Body Treatments
  {
    id: "body-polishing",
    name: "Luxury Body Polishing & Scrub",
    category: "Body Treatments",
    duration: "60 mins",
    price: 1999,
    originalPrice: 2699,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=800",
    description: "Full body exfoliation with walnut micro-particles, coffee scrub, and shea butter cream to reveal baby-soft, glowing skin.",
    benefits: [
      "Removes dull, tanned skin layer",
      "Silky smooth full body feel",
      "Unclogs body pores & ingrown hair",
      "Includes deeply hydrating body butter application"
    ],
    details: "Begins with an invigorating body exfoliation followed by a warm steam bath and an application of rich moisturizing botanical butter."
  },
  {
    id: "detox-body-wrap",
    name: "Herbal Detox Body Wrap",
    category: "Body Treatments",
    duration: "60 mins",
    price: 2199,
    originalPrice: 2899,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800",
    description: "Thermal detoxifying mud and seaweed body wrap formulated to flush toxins, tone skin tissue, and reduce fluid retention.",
    benefits: [
      "Flushes trapped toxins & water weight",
      "Firms & tones skin texture",
      "Relieves body bloating feel",
      "Includes soothing scalp massage"
    ],
    details: "Your body is cocooned in warm mineral-rich mud while you enjoy a tranquil scalp and facial pressure point massage."
  },
  {
    id: "steam-sauna-session",
    name: "Steam & Jacuzzi Sauna Session",
    category: "Body Treatments",
    duration: "45 mins",
    price: 799,
    originalPrice: 1199,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=800",
    description: "Private eucalyptus steam room bath followed by sauna heat session to open pores, detoxify, and clear respiratory airways.",
    benefits: [
      "Clears respiratory sinus passages",
      "Opens skin pores for deep cleansing",
      "Relieves muscular stiffness",
      "Private sanitized steam cabin"
    ],
    details: "Infused with medicinal eucalyptus and pine essential oils. Includes cold towel refresh and complimentary lemon green tea."
  },

  // Salon Add-ons
  {
    id: "pedicure-manicure",
    name: "Spa Pedicure & Manicure Combo",
    category: "Salon Add-ons",
    duration: "60 mins",
    price: 1199,
    originalPrice: 1699,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800",
    description: "Nourishing hand and foot treatment with dead sea salt soak, exfoliating scrub, cuticle care, calloused skin buffing, and massage.",
    benefits: [
      "Soothes tired feet & aching heels",
      "Restores neat, polished nail beds",
      "Relieves calf & foot muscle stiffness",
      "Includes moisturizing mask pack"
    ],
    details: "Relax on our plush spa pedicure chairs while enjoying a warm herbal foot soak, exfoliating scrub, nail shaping, and deep foot massage."
  },
  {
    id: "hair-spa",
    name: "Keratin & Argan Oil Hair Spa",
    category: "Salon Add-ons",
    duration: "50 mins",
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    description: "Intense hair nourishment treatment featuring warm argan oil scalp massage, steam infusion, and keratin repair mask.",
    benefits: [
      "Tames dry frizz & split ends",
      "Stimulates scalp circulation for growth",
      "Leaves hair silky & lustrous",
      "Deeply relaxing scalp pressure point massage"
    ],
    details: "Ideal for chemically treated, dry, or sun-damaged hair. Restores shine and silkiness from roots to ends."
  },

  // Wellness Packages
  {
    id: "bridal-spa-package",
    name: "Royal Bridal Spa Ritual",
    category: "Wellness Packages",
    duration: "180 mins",
    price: 5999,
    originalPrice: 7999,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
    description: "Complete pre-bridal head-to-toe makeover package: Swedish massage, 24K Gold Facial, Body Polishing, Foot Reflexology & Steam.",
    benefits: [
      "Complete 3-hour head-to-toe pampering",
      "Includes 24K Gold Facial & Body Polish",
      "Complimentary champagne or mocktail",
      "Private VIP bride suite setup"
    ],
    details: "Designed for brides-to-be seeking flawless radiance and total stress release before the big wedding day."
  },
  {
    id: "couples-retreat-package",
    name: "Luxury Couple's Escape",
    category: "Wellness Packages",
    duration: "150 mins",
    price: 4999,
    originalPrice: 6999,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800",
    description: "Romantic package for two: 75-min Couple Massage + Express Hydrating Facial + Herbal Steam + Wine/Mocktail & Refreshment Platter.",
    benefits: [
      "Private VIP suite decor with rose petals",
      "75-min full body couples massage",
      "Hydrating facial & steam bath included",
      "Gourmet fruit & refreshment platter"
    ],
    details: "Escape together into an oasis of tranquility. The ultimate gift experience for couples celebrating special occasions."
  },
  {
    id: "stress-relief-package",
    name: "Executive Stress Relief Ritual",
    category: "Wellness Packages",
    duration: "90 mins",
    price: 2499,
    originalPrice: 3499,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800",
    description: "Designed for busy professionals: Deep Tissue Massage (60 mins) + Head, Neck & Shoulder Focus + Eucalyptus Steam & Detox Tea.",
    benefits: [
      "Targets desk strain & posture tightness",
      "Relieves tension headaches",
      "Revitalizes tired mind",
      "Quick 90-min power refresh"
    ],
    details: "Concentrates heavily on upper back, trapezius, and neck muscles to release accumulated work stress and digital fatigue."
  }
];

export const PRICING_TIERS = [
  {
    name: "Essential Package",
    tagline: "Quick Refresh & Relax",
    price: "1,499",
    originalPrice: "1,999",
    duration: "60 Minutes",
    popular: false,
    color: "border-stone-200",
    features: [
      "60-Min Choice of Swedish / Aromatherapy Massage",
      "Warm Botanical Essential Oils",
      "Private Air-Conditioned Suite",
      "Eucalyptus Steam Bath (15 Mins)",
      "Complimentary Herbal Lemon Tea"
    ],
    ctaText: "Book Essential"
  },
  {
    name: "Signature Package",
    tagline: "Our Most Loved Full Body Ritual",
    price: "2,999",
    originalPrice: "3,999",
    duration: "120 Minutes",
    popular: true,
    badge: "MOST POPULAR",
    color: "border-[#C5A059] ring-2 ring-[#C5A059]/40",
    features: [
      "60-Min Full Body Deep Tissue or Balinese Massage",
      "45-Min Glow Skin Facial (Gold / Fruit)",
      "Private Steam & Hot Shower Bath",
      "Foot Reflexology Pressure Point Session",
      "Complimentary Fresh Juice & Herbal Tea Platter",
      "Choice of Senior Therapist"
    ],
    ctaText: "Book Signature Ritual"
  },
  {
    name: "Luxury Retreat Package",
    tagline: "Ultimate Indulgence for Individuals & Couples",
    price: "4,999",
    originalPrice: "6,999",
    duration: "180 Minutes",
    popular: false,
    badge: "VIP EXPERIENCE",
    color: "border-stone-300",
    features: [
      "75-Min Hot Stone / Royal Couple Massage",
      "Full Body Exfoliating Polishing & Body Wrap",
      "24K Gold Royal Facial with Collagen Boost",
      "Private Jacuzzi & Eucalyptus Steam Access",
      "Fruit & Refreshment Gourmet Platter",
      "VIP Private Couple Suite Access"
    ],
    ctaText: "Book VIP Luxury Retreat"
  }
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    title: "Luxury Treatment Suite",
    category: "Suites",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000",
    description: "Sanitized private suite with ambient mood lighting and warm massage table."
  },
  {
    id: 2,
    title: "Aromatherapy Oil Ritual",
    category: "Treatments",
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=1000",
    description: "Pure botanical essential oils prepared fresh before each massage session."
  },
  {
    id: 3,
    title: "Volcanic Hot Stone Therapy",
    category: "Treatments",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=1000",
    description: "Smoothed river basalt stones heated for deep muscle relaxation."
  },
  {
    id: 4,
    title: "Serene Relaxation Lounge",
    category: "Ambience",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1000",
    description: "Calm waiting lounge where clients enjoy post-treatment herbal teas."
  },
  {
    id: 5,
    title: "Private Eucalyptus Steam Room",
    category: "Suites",
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=1000",
    description: "Private glass steam enclosure with herbal fragrance infusion."
  },
  {
    id: 6,
    title: "Organic Facial Skin Station",
    category: "Treatments",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1000",
    description: "Dermatology-tested natural facial treatments for glowing complexion."
  },
  {
    id: 7,
    title: "Candlelight Couple Suite",
    category: "Ambience",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=1000",
    description: "Intimate couples setup with rose petal bath decor and candlelight."
  },
  {
    id: 8,
    title: "Pedicure & Reflexology Lounge",
    category: "Treatments",
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=1000",
    description: "Ergonomic leather chairs with jacuzzi foot tubs for reflexology sessions."
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rohan Verma",
    location: "Meerut",
    rating: 5,
    date: "2 weeks ago",
    service: "Deep Tissue Massage",
    comment: "Hands down the best spa experience in Meerut! I work long hours and was suffering from severe upper back pain. The therapist at Olivia Spa was highly skilled and knew exactly how to release the muscle knots. The 24-hour availability is a lifesaver for late shifts.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Sushant City, Meerut",
    rating: 5,
    date: "1 month ago",
    service: "24K Gold Facial & Steam",
    comment: "Visited Olivia Spa with my sister before an upcoming wedding. The hygiene level is top-notch — clean towels, fragrant rooms, and fresh disposable slippers. My skin was literally glowing after the Gold Facial! Super polite staff.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 3,
    name: "Amit Chaudhary",
    location: "Ved Vyas Puri, Meerut",
    rating: 5,
    date: "3 weeks ago",
    service: "Royal Couple's Massage",
    comment: "Booked the couple's package for our wedding anniversary. The room was decorated beautifully with rose petals and warm candles. The therapists were extremely professional and respectful. The green tea afterwards was a lovely touch. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 4,
    name: "Dr. Neha Agarwal",
    location: "Meerut",
    rating: 5,
    date: "1 month ago",
    service: "Hot Stone Massage",
    comment: "As a doctor with stressful hospital shifts, finding a quiet spa open at 10 PM was amazing. The warm basalt stone massage melted away all my stress. Peaceful music, authentic aromatic oils, and very professional conduct.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 5,
    name: "Vikas Tyagi",
    location: "Delhi Road, Meerut",
    rating: 5,
    date: "2 months ago",
    service: "Balinese Massage & Body Scrub",
    comment: "Very impressive 4.8 star spa! Location near Subharatri University is very convenient with ample parking space. The body polishing and Balinese massage left me completely energized. Value for money pricing for such a luxury setup.",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200"
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: "Clock",
    title: "Open 24 Hours, 7 Days",
    description: "Enjoy luxury relaxation on your schedule. Early morning wellness, afternoon recharge, or late-night stress relief — we are always open."
  },
  {
    icon: "Award",
    title: "Certified & Trained Therapists",
    description: "Our therapists undergo rigorous professional training in traditional Asian, Western, and Ayurvedic bodywork techniques."
  },
  {
    icon: "ShieldCheck",
    title: "100% Hygienic & Sanitized",
    description: "Strict hygiene protocols: single-use disposable sheets, UV-sterilized equipment, fresh laundered luxury towels, and private air-conditioned suites."
  },
  {
    icon: "Sparkles",
    title: "Imported Organic Oils",
    description: "We use only 100% natural, cold-pressed botanical carrier oils and pure essential extracts free from harsh parabens and synthetic scents."
  },
  {
    icon: "HeartHandshake",
    title: "Tailored Personalized Care",
    description: "Every session begins with a short consultation to customize massage pressure, key target tension zones, and aroma oil preferences."
  },
  {
    icon: "BadgePercent",
    title: "Transparent & Fair Pricing",
    description: "No hidden charges or surprise add-ons. Premium luxury experience built for maximum value, starting at just ₹1,499."
  }
];

export const FAQS = [
  {
    q: "Is Olivia Spa open 24 hours in Meerut?",
    a: "Yes! Olivia Spa is operational 24 hours a day, 7 days a week, including all public holidays. You can book an appointment or walk in at any hour of the day or night."
  },
  {
    q: "Do I need to book an appointment in advance?",
    a: "While walk-in guests are always welcome, we strongly recommend booking in advance through our website or calling 076689 98299 to secure your preferred therapist and time slot without waiting."
  },
  {
    q: "Are couple spa packages available?",
    a: "Yes, we have exclusive VIP Couple Suites equipped with twin massage beds, ambient candlelight, and private steam facilities. Check out our Royal Couple's Massage or Luxury Couple's Escape package."
  },
  {
    q: "What measures do you take for hygiene and safety?",
    a: "Hygiene is our top priority. Each treatment room is thoroughly sanitized between appointments. We provide single-use disposable undergarments, fresh laundered towels, and sterilized equipment."
  },
  {
    q: "Can I request a male or female therapist?",
    a: "Yes, you can state your therapist preference (Male / Female therapist) when booking your appointment, and we will arrange accordingly based on availability."
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept Cash, UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, and Net Banking."
  }
];
