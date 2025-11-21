import { vintageArticles } from "@/data/vintage";
import SEO from "@/components/SEO";
import Link from "next/link";

export default function VintagePage() {
  return (
    <>
      <SEO title="Vintage & Restoration" />
      <section className="section section-base">
        <div className="container">
          <h1 className="section-title">Vintage & Restoration</h1>
          <p className="section-sub">
            Honouring the original Waves of Time restoration roots while speaking to modern collectors.
          </p>
          <div className="cards-grid small" style={{ marginTop: 24 }}>
            {vintageArticles.map((a) => (
              <article key={a.slug} className="card mini">
                <h3 className="card-title">
                  <Link href={`/vintage/${a.slug}`}>{a.title}</Link>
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
