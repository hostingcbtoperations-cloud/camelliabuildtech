/* ========================================================================== */
/*  Christmas / New Year offer: saari text, dates aur on/off YAHIN se badlo   */
/*  end date ke baad bar, gift aur snow apne aap chhup jaate hain.            */
/* ========================================================================== */

export const PROMO = {
  enabled: true, // false = poora offer band
  id: "xmas-2026", // naya offer ho to id badlo (close kiya hua bar / khola hua gift reset)
  start: "2026-12-01T00:00:00+05:30",
  end: "2027-01-06T00:00:00+05:30", // is time ke baad offer band

  /* Top red bar: messages ek ke baad ek slide hote hain */
  bar: {
    greeting: "Season's Greetings",
    messages: [
      'Flat 40% off with "The Offshore Team"',
      "AIA-standard AEC professionals, 24/7 support",
      "US time zone alignment · Flexible engagement",
    ],
    cta: "Claim your Christmas offer",
  },

  /* Gift popup */
  offer: {
    badge: "40%", // bada number popup me
    badgeSub: "OFF",
    eyebrow: '"The Offshore Team" | Christmas Offer',
    title: "Your AEC Production Partner.",
    desc: "Start 2027 with a dedicated offshore AEC production team. Book before the offer ends to lock in your 40% discount.",
    perks: [
      "AIA-Standard AEC Professionals",
      "24/7 AEC Production Support",
      "US Time Zone Alignment",
      "Flexible Engagement Models",
    ],
    code: "XMAS2026",
    ctaLabel: "Claim My Offer",
    ctaHref: "/contact?offer=xmas2026",
    terms: "Valid for new clients only. Mention the code in your enquiry.",
  },

  /* Popup ka contact form (/api/leads pe jaata hai) */
  form: {
    source: "contact", // API me jo source allowed ho wahi rakho (jaise "christmas-offer")
    title: "Claim your 40% off",
    sub: "Tell us about your project. Our team replies within 24 hours.",
    submit: "Send & claim my 40% off",
    // message ke shuru me ye jud jaata hai, taaki team ko pata chale lead offer se aaya hai
    tag: "[Christmas offer · 40% off · code XMAS2026]",
    successTitle: "You're on the nice list! 🎄",
    successText: "Your 40% Christmas discount is reserved. Our team will reach out within 24 hours.",
  },

  snow: true, // page ke upar halki snowfall
  santaHat: true, // logo pe Santa topi
};

export const isPromoLive = (now = Date.now()) =>
  PROMO.enabled && now >= Date.parse(PROMO.start) && now < Date.parse(PROMO.end);

/** Kahin se bhi offer popup kholo: <button onClick={openPromo}> */
export const openPromo = () => window.dispatchEvent(new Event("promo:open"));
