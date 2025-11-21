export type Review = {
  slug: string;
  title: string;
  brand: string;
  category: string;
  heroImage: string;
  excerpt: string;
  rating: number;
  specs: { label: string; value: string }[];
  contentHtml: string;
  affiliateUrl: string;
};

export const reviews: Review[] = [
  {
    slug: "rolex-submariner-41-neo-classic",
    title: "Rolex Submariner 41 “Neo-Classic” Review",
    brand: "Rolex",
    category: "Diver",
    heroImage: "https://images.unsplash.com/photo-1623998021446-45cd96e35f5a?q=80&w=1200&auto=format&fit=crop",
    excerpt: "The latest Rolex Submariner 41 updates a design icon without breaking what made it special.",
    rating: 4.8,
    specs: [
      { label: "Case size", value: "41 mm" },
      { label: "Water resistance", value: "300 m" },
      { label: "Movement", value: "Calibre 3235, automatic" }
    ],
    affiliateUrl: "https://www.mizzo.com/rolex-submariner-41",
    contentHtml: "<p>Full editorial review of the modern Submariner, focusing on proportions, bracelet comfort and real-world accuracy.</p>"
  },
  {
    slug: "omega-speedmaster-mars-concept",
    title: "Omega Speedmaster “Mars” Concept – Where Could the Moonwatch Go Next?",
    brand: "Omega",
    category: "Chronograph",
    heroImage: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?q=80&w=1200&auto=format&fit=crop",
    excerpt: "If Omega ever built a Speedmaster for Mars missions, this is what it might look like.",
    rating: 4.4,
    specs: [
      { label: "Case size", value: "42 mm" },
      { label: "Bezel", value: "Ceramic, red Mars scale" }
    ],
    affiliateUrl: "https://www.mizzo.com/omega-speedmaster-mars",
    contentHtml: "<p>We explore design, functionality and certification requirements for a hypothetical Mars-rated Speedmaster.</p>"
  },
  {
    slug: "ap-royal-oak-chronograph-26240st",
    title: "Audemars Piguet Royal Oak Chronograph 26240ST – Integrated Icon Reviewed",
    brand: "Audemars Piguet",
    category: "Sports",
    heroImage: "https://images.unsplash.com/photo-1639037685318-9b451c27456d?q=80&w=1200&auto=format&fit=crop",
    excerpt: "The latest Royal Oak Chronograph refines AP’s most famous silhouette without losing its edge.",
    rating: 4.6,
    specs: [
      { label: "Case size", value: "41 mm" },
      { label: "Movement", value: "Calibre 4401" }
    ],
    affiliateUrl: "https://www.mizzo.com/ap-royal-oak-26240st",
    contentHtml: "<p>A detailed look at finishing, movement architecture and wearability of the 26240ST.</p>"
  },
  {
    slug: "zenith-chronomaster-sport",
    title: "Zenith Chronomaster Sport – The Most Underrated Modern Chronograph?",
    brand: "Zenith",
    category: "Chronograph",
    heroImage: "https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=1200&auto=format&fit=crop",
    excerpt: "High-beat El Primero performance in a genuinely contemporary sports case.",
    rating: 4.5,
    specs: [
      { label: "Case size", value: "41 mm" },
      { label: "Movement", value: "El Primero 3600" }
    ],
    affiliateUrl: "https://www.mizzo.com/zenith-chronomaster-sport",
    contentHtml: "<p>Why the Chronomaster Sport deserves to be judged on its own merits instead of Daytona comparisons.</p>"
  },
  {
    slug: "cartier-tank-must-neo-vintage",
    title: "Cartier Tank Must – Neo-Vintage Dress Watch for Daily Wear",
    brand: "Cartier",
    category: "Dress",
    heroImage: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=1200&auto=format&fit=crop",
    excerpt: "Cartier’s entry-level Tank Must balances history, charm and modern practicality.",
    rating: 4.2,
    specs: [
      { label: "Case shape", value: "Rectangular" },
      { label: "Movement", value: "Quartz / Automatic" }
    ],
    affiliateUrl: "https://www.mizzo.com/cartier-tank-must",
    contentHtml: "<p>We test how well the Tank Must handles real daily use compared to more fragile dress pieces.</p>"
  }
];
