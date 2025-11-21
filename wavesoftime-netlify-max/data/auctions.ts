export type AuctionStory = {
  slug: string;
  title: string;
  house: string;
  date: string;
  heroImage: string;
  excerpt: string;
  contentHtml: string;
};

export const auctions: AuctionStory[] = [
  {
    slug: "iconic-daytona-heads-to-geneva",
    title: "An Iconic Daytona Heads to Geneva – What to Watch",
    house: "Christie's",
    date: "2025-04-10",
    heroImage: "https://images.unsplash.com/photo-1594069157945-0429eb68f3f8?q=80&w=1200&auto=format&fit=crop",
    excerpt: "A fresh-to-market vintage Daytona with celebrity provenance is expected to test the upper end of estimates.",
    contentHtml: "<p>We break down the estimate, condition reports and what this sale might signal for the wider Daytona market.</p>"
  }
];
