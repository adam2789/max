import { auctions } from "@/data/auctions";
import SEO from "@/components/SEO";
import Link from "next/link";

export default function AuctionsPage() {
  return (
    <>
      <SEO title="Auction Watch" />
      <section className="section section-dark">
        <div className="container">
          <h1 className="section-title">Auction Watch</h1>
          <p className="section-sub">
            Tracking significant lots and what they mean for the wider market.
          </p>
          <div className="cards-grid small" style={{ marginTop: 24 }}>
            {auctions.map((a) => (
              <article key={a.slug} className="card mini">
                <div style={{ fontSize: 12, color: "#9ca3af", marginBottom: 4 }}>
                  {a.date} · {a.house}
                </div>
                <h3 className="card-title">
                  <Link href={`/auctions/${a.slug}`}>{a.title}</Link>
                </h3>
                <p className="card-text">{a.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
