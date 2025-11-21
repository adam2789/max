export type MarketNews = {
  slug: string;
  title: string;
  date: string;
  source: string;
  excerpt: string;
  contentHtml: string;
};

export const marketNews: MarketNews[] = [
  {
    slug: "swiss-exports-hit-record-2025-q1",
    title: "Swiss Watch Exports Hit New Record in Q1 2025",
    date: "2025-03-15",
    source: "Market Desk",
    excerpt: "Export values climb again as demand for steel sports and high complications remains strong.",
    contentHtml: "<p>We look at which price brackets and regions are driving the latest numbers, and what it means for collectors.</p>"
  }
];
