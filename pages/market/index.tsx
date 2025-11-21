import { marketNews } from "@/data/marketNews";
import SEO from "@/components/SEO";

export default function MarketPage() {
  return (
    <>
      <SEO title="Market News & Analysis" />
      <section className="section section-dark">
        <div className="container">
          <h1 className="section-title">Market News & Analysis</h1>
          <p className="section-sub">
            Macro trends, export data and auction signals shaping the watch market.
          </p>
          <div className="cards-grid small" style={{ marginTop: 24 }}>
            {marketNews.map((n) => (
              <article key={n.slug} className="card mini">
                <div style={{ fontSize: 12, color: "#9ca3af", marginBottom: 4 }}>
                  {n.date} · {n.source}
                </div>
                <h3 className="card-title">{n.title}</h3>
                <p className="card-text">{n.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
