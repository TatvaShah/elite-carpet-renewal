import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Elite Carpet & Upholstery Renewal",
  shortName: "Elite Renewal",
  tagline: "Reviving carpets. Restoring comfort. Deep carpet, upholstery and area rug cleaning in Vaughan and the GTA.",
  category: "Carpet and upholstery cleaning",
  schemaType: "LocalBusiness",
  area: "Vaughan, ON",
  siteUrl: "https://elite-carpet-renewal-ca.vercel.app",

  theme: {
    tone: "sand",
    preset: "salon-chic",
    colors: { accent: "#877541" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Carpet and upholstery cleaning in the GTA",
    headline: "Reviving carpets. Restoring comfort.",
    subhead: "Elite Carpet & Upholstery Renewal deep cleans carpets, upholstery, sectionals and area rugs across the GTA and beyond. Send us a DM with photos of the areas you would like cleaned for a quote, and DM to book.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/elitecarpetrenewal" },
    images: [
      { src: "/images/post-7.jpg", alt: "A grey sofa before and after upholstery cleaning", width: 2048, height: 2048 },
      { src: "/images/post-2.jpg", alt: "A light sofa cushion half cleaned, showing the difference after cleaning", width: 2048, height: 2048 },
      { src: "/images/post-6.jpg", alt: "A fabric shaving tool on a cushion, before and after removing pilling", width: 2048, height: 2048 },
    ],
    secondaryCta: { label: "See the results", href: "#gallery" },
  },

  highlights: [
    "Deep carpet cleaning",
    "Upholstery and sectional cleaning",
    "Area rug cleaning",
    "Stain removal",
    "Fabric shaving to remove pilling",
  ],

  about: {
    title: "A thorough clean, down to the seams",
    body: [
      "Elite Carpet & Upholstery Renewal revives carpets and restores comfort for homes across the GTA and beyond. Carpet cleaning starts with a pre treatment, followed by an orbital machine that gently agitates the carpet fibres, then hot water extraction.",
      "Upholstery and sectionals are cleaned cushion by cushion, including armrests, seams and the areas beneath the cushions. A fabric shaving treatment can remove pilling that leaves upholstery looking worn.",
    ],
    image: { src: "/images/post-4.jpg", alt: "An orbital machine agitating carpet during a deep clean", width: 720, height: 958 },
  },

  menu: {
    label: "Services",
    title: "Cleaning services",
    variant: "list",
    showPrices: false,
    priceNote: "Send us a DM with photos for a quote.",
    groups: [
      {
        title: "Carpets and rugs",
        items: [
          { name: "Deep carpet cleaning", description: "Pre treatment, orbital agitation and hot water extraction." },
          { name: "Area rug cleaning", description: "A thorough clean for your area rugs." },
          { name: "Stain removal", description: "Targeting stains in carpets and fabric." },
        ],
      },
      {
        title: "Upholstery",
        items: [
          { name: "Upholstery and sectional cleaning", description: "Cushions, armrests, seams and the areas beneath the cushions." },
          { name: "Fabric shaving treatment", description: "Carefully removes pilling for a smoother surface." },
        ],
      },
    ],
    footnote: "Send us a photo of your sofa, carpet or area rug for a quote.",
  },

  gallery: {
    title: "Recent cleans",
    items: [
      { src: "/images/post-7.jpg", width: 2048, height: 2048, alt: "A grey sofa before and after upholstery cleaning", caption: "Sofa, before and after", href: "https://www.instagram.com/p/DfDmP8GAaUi/" },
      { src: "/images/post-2.jpg", width: 2048, height: 2048, alt: "A light sofa cushion half cleaned, showing the difference after cleaning", caption: "Halfway through", href: "https://www.instagram.com/p/DggcbCdgzUE/" },
      { src: "/images/post-6.jpg", width: 2048, height: 2048, alt: "A fabric shaving tool on a cushion, before and after removing pilling", caption: "Fabric shaving", href: "https://www.instagram.com/p/DfXw0INBplu/" },
      { src: "/images/post-1.jpg", width: 720, height: 958, alt: "An upholstery cleaning tool on a light grey sectional", caption: "Sectional clean", href: "https://www.instagram.com/p/Dgqg3qys_iD/" },
      { src: "/images/post-3.jpg", width: 720, height: 958, alt: "An upholstery cleaning tool on a dark grey sectional cushion", caption: "Every corner", href: "https://www.instagram.com/p/DgYsg9osvYX/" },
      { src: "/images/post-5.jpg", width: 720, height: 1280, alt: "An orbital machine cleaning a sofa cushion", caption: "Cushion cleaning", href: "https://www.instagram.com/p/Df8QZUuvl-l/" },
      { src: "/images/post-4.jpg", width: 720, height: 958, alt: "An orbital machine agitating carpet during a deep clean", caption: "Carpet cleaning", href: "https://www.instagram.com/p/DgGmx5eh-rI/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "elitecarpetrenewal",
    embeds: ["https://www.instagram.com/p/DfDmP8GAaUi/", "https://www.instagram.com/p/DggcbCdgzUE/", "https://www.instagram.com/p/DfXw0INBplu/"],
  },

  order: {
    label: "Book",
    title: "Get a quote and book",
    intro: "DM to book. Send us a DM with photos of the areas you would like cleaned, whether carpet, upholstery or an area rug, and we will send you a quote.",
    headerCtaLabel: "Book",
    dmMessage: "Hi Elite Carpet & Upholstery Renewal! I would like a quote.\nWhat needs cleaning (carpet, sofa, sectional or area rug):\nCity:\nPreferred date:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/elitecarpetrenewal" },
    ],
    note: "Serving the GTA and beyond.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM to book. Send us a DM with photos of the areas you would like cleaned for a quote." },
    { q: "How do you clean carpets?", a: "After a pre treatment, an orbital machine gently agitates the carpet fibres, followed by hot water extraction." },
    { q: "Do you clean sectionals and sofas?", a: "Yes. We clean upholstery and sectionals, including cushions, armrests, seams and the areas beneath the cushions." },
    { q: "What is fabric shaving?", a: "A treatment that carefully removes pilling, the little fuzz balls that leave upholstery looking worn, for a smoother surface." },
    { q: "Where do you work?", a: "Serving the GTA and beyond, from Vaughan." },
  ],

  contact: {
    title: "Contact",
    area: "Vaughan, ON, serving the GTA and beyond",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/elitecarpetrenewal/" },
    ],
  },

  seo: {
    title: "Elite Carpet & Upholstery Renewal | Carpet and upholstery cleaning in the GTA",
    description: "Deep carpet cleaning, upholstery and sectional cleaning, area rug cleaning, stain removal and fabric shaving in Vaughan and the GTA. DM photos for a quote.",
    keywords: ["Elite Carpet & Upholstery Renewal", "carpet cleaning Vaughan", "upholstery cleaning GTA", "sectional cleaning Vaughan", "area rug cleaning GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
