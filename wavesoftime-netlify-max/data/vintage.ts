export type VintageArticle = {
  slug: string;
  title: string;
  heroImage: string;
  excerpt: string;
  contentHtml: string;
};

export const vintageArticles: VintageArticle[] = [
  {
    slug: "heritage-of-clock-restoration",
    title: "The Heritage of Clock Restoration: From Workshop to Wrist",
    heroImage: "https://images.unsplash.com/photo-1505744766763-3a5e32e534a0?q=80&w=1200&auto=format&fit=crop",
    excerpt: "Waves of Time began life as a specialist clock restoration workshop. We trace that history here.",
    contentHtml: "<p>A narrative bridge between the old Waves of Time clock business and today’s watch journal.</p>"
  }
];
