import { guides } from "@/data/guides";
import SEO from "@/components/SEO";
import Link from "next/link";

export default function GuidesIndexPage() {
  return (
    <>
      <SEO title="Collector Guides" />
      <section className="section section-dark">
        <div className="container">
          <h1 className="section-title">Collector Guides</h1>
          <p className="section-sub">
            Practical, opinionated guides for navigating the luxury watch market.
          </p>
          <div className="cards-grid small" style={{ marginTop: 24 }}>
            {guides.map((g) => (
              <article key={g.slug} className="card mini">
                <h3 className="card-title">
                  <Link href={`/guides/${g.slug}`}>{g.title}</Link>
                </h3>
                <p className="card-text">{g.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
