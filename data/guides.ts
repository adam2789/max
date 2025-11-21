export type Guide = {
  slug: string;
  title: string;
  heroImage: string;
  excerpt: string;
  contentHtml: string;
};

export const guides: Guide[] = [
  {
    slug: "how-to-start-a-luxury-watch-collection",
    title: "How to Start a Luxury Watch Collection in 2025",
    heroImage: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1200&auto=format&fit=crop",
    excerpt: "A practical, no-nonsense framework for building a meaningful collection without burning your budget.",
    contentHtml: "<p>We cover budgets, categories, buying pre-owned and how to avoid common beginner traps.</p>"
  },
  {
    slug: "understanding-watch-complications",
    title: "Understanding Watch Complications: From Chronographs to Perpetual Calendars",
    heroImage: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop",
    excerpt: "Complications are more than marketing terms. Here’s how to read them and decide what you actually need.",
    contentHtml: "<p>A clear walkthrough of date, GMT, chronograph, annual and perpetual calendar functions.</p>"
  }
];
