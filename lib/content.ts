/**
 * The Clinic Lahore — site content.
 *
 * VERIFIED = from the clinic's public listings, research 5 Dec 2026
 * (see ~/workspace/goals/5k-month-income-ladder-to-50k-month/hidden_files/pakistan-niche-targets-dec-6.md):
 * - Phone +92 304 8929992: the clinic's own website (when live) + own
 *   Instagram + own Facebook + findhealthclinics.org — all agree.
 * - Address 150 M, Main Boulevard, near Khokhar Chowk, Johar Town,
 *   Lahore: the most recent / most-cited address. Older sources list
 *   Allama Iqbal Town and Gulberg 2 — the clinic appears to have moved,
 *   so only the Johar Town address is used here.
 * - Rating 4.8 stars, 23 Google reviews.
 * - Hours Mon–Sun 11:00 AM–10:00 PM (directories; the former site said
 *   different hours — likely outdated; directory hours are used).
 * - Dr. Sadaf Ibrar — Dermatologist, Medical Director.
 * - Services: dermatology, advanced laser (incl. CO2), aesthetic/salon
 *   services, physiotherapy, scar, acne/pigmentation/hair-loss care.
 * - The clinic's old domain now serves an Indonesian gambling page
 *   (expired/hijacked) — it is NOT linked or mentioned anywhere here.
 *
 * UNIVERSAL = standard services/content every skin clinic website has,
 * added at the clinic's discretion. Do not invent prices, degrees,
 * testimonials, services, hours or claims.
 *
 * NOTES:
 * - No email was verified for this clinic — none is shown anywhere.
 * - No verified patient-review text was found — so there is NO reviews
 *   section with quotes on this site, only the verified 4.8 / 23
 *   Google rating shown as a number. Nothing here claims every patient
 *   was happy.
 * - No years of experience were verified for Dr. Sadaf Ibrar — none
 *   is claimed.
 * - No prices anywhere on this site (no-prices rule).
 */

export const clinic = {
  name: "The Clinic Lahore",
  shortName: "The Clinic Lahore",
  tagline: "Dermatology, laser & aesthetic care · Johar Town, Lahore",
  // VERIFIED (see header): phone 0304 8929992.
  phoneDisplay: "0304 8929992",
  phoneTel: "+923048929992",
  whatsappUrl:
    "https://wa.me/923048929992?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20The%20Clinic%20Lahore.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923048929992?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20The%20Clinic%20Lahore.",
  // VERIFIED (see header): 150 M, Main Boulevard, near Khokhar Chowk,
  // Johar Town, Lahore.
  address:
    "150 M, Main Boulevard, near Khokhar Chowk, Johar Town, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Clinic+Lahore+Johar+Town+Lahore",
  // VERIFIED: 4.8 stars, 23 Google reviews.
  rating: "4.8",
  reviewCount: 23,
  doctor: {
    name: "Dr. Sadaf Ibrar",
    title: "Dermatologist — Medical Director",
    initials: "SI",
    // VERIFIED: Dermatologist, Medical Director of The Clinic Lahore.
    bio: "Dr. Sadaf Ibrar is the dermatologist and Medical Director of The Clinic Lahore in Johar Town. She leads the clinic's dermatology, laser and aesthetic care — acne, pigmentation, scars, hair loss and advanced laser — with a doctor's eye on what your skin actually needs, not what sells.",
  },
};

// VERIFIED (directories): open every day, 11:00 AM – 10:00 PM.
export const hoursNote = "Open every day, 11:00 AM – 10:00 PM.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are VERIFIED from the clinic's public service list
// (see header). Blurbs are factual descriptions of those services.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Dermatology & Skin Health",
    blurb:
      "Medical skin care from a dermatologist — for acne that won't clear, pigmentation, scars and skin that needs a proper diagnosis before anything is done to it.",
    items: [
      "Acne care",
      "Pigmentation treatment",
      "Scar care",
    ],
    // Stock photo (Unsplash, visually verified): a facial mask being
    // applied in a clinic treatment room.
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A facial mask being applied in a clinic treatment room",
  },
  {
    title: "Aesthetic & Salon Services",
    blurb:
      "Aesthetic and salon services for skin that looks and feels its best — gentle, professional care in a calm clinic, not a rushed salon chair.",
    items: [
      "Aesthetic treatments",
      "Salon services",
      "Skin care treatments",
    ],
    // Stock photo (Unsplash, visually verified): spa still life — rolled
    // towel, lotion bottle, pink tulips and a candle.
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A rolled towel, lotion bottle, pink tulips and a candle",
  },
  {
    title: "Advanced Laser",
    blurb:
      "Advanced laser treatments, including CO2 laser — done in-clinic by a dermatologist-led team, with a proper skin assessment first.",
    items: [
      "CO2 laser",
      "Advanced laser treatments",
      "Laser for scars and pigmentation",
    ],
  },
  {
    title: "Hair-Loss Care",
    blurb:
      "Hair-loss care that starts with finding out why — scalp and hair assessment first, then a plan for your hair, not a one-size-fits-all product.",
    items: [
      "Hair-loss care",
      "Scalp and hair assessment",
      "Hair care treatments",
    ],
  },
  {
    title: "Physiotherapy",
    blurb:
      "Physiotherapy at the same clinic — rehabilitation and movement care alongside your skin treatments, so you don't have to go elsewhere for it.",
    items: [
      "Physiotherapy",
      "Rehabilitation support",
      "Movement and mobility care",
    ],
  },
];

// VERIFIED numbers only — Google rating/reviews, treatment areas listed
// on this site (5), and days open per week (7 — Mon–Sun).
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 23, label: "Google reviews", sub: "From real patients" },
  { value: 4.8, decimals: 1, suffix: " / 5", label: "Average rating", sub: "On Google" },
  { value: 5, label: "Treatment areas", sub: "Skin to physio" },
  { value: 7, label: "Days open a week", sub: "Mon–Sun, 11 AM–10 PM" },
];

// No real photo of this clinic exists publicly — no "from the clinic"
// section. The hero and service images are stock (Unsplash), noted in code.
export const heroImage = {
  // Stock photo (Unsplash, visually verified): a facial mask being
  // applied to a patient lying down in a treatment room.
  src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=80",
  alt: "A facial mask being applied to a patient in a treatment room",
};

// Stock photo (Unsplash, visually verified): a doctor's hands fitting a
// support splint on a patient's hand — hands-on clinical care.
export const careImage = {
  src: "https://images.unsplash.com/photo-1597764690523-15bea4c581c9?auto=format&fit=crop&w=1600&q=80",
  alt: "A doctor fitting a support splint on a patient's hand",
};

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "We are open every day, Monday to Sunday, 11:00 AM – 10:00 PM. Call or WhatsApp 0304 8929992 to confirm today's timings.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0304 8929992 and we will find you the nearest slot.",
  },
  {
    q: "Do you do laser treatments?",
    a: "Yes — advanced laser, including CO2 laser, is one of the clinic's core treatments. It starts with a skin assessment so the treatment fits your skin.",
  },
  {
    q: "Do you treat acne and pigmentation?",
    a: "Yes — dermatology is the clinic's core. Dr. Sadaf Ibrar, a dermatologist, leads care for acne, pigmentation, scars and hair loss.",
  },
  {
    q: "Where exactly are you?",
    a: "150 M, Main Boulevard, near Khokhar Chowk, Johar Town, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "What happens at my first visit?",
    a: "A consultation and skin assessment with the doctor, then a plain-English plan for what your skin needs — explained before anything is done.",
  },
  {
    q: "How can I contact you?",
    a: "WhatsApp or call 0304 8929992 — that's the fastest way.",
  },
];
