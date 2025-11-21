import SEO from "@/components/SEO";
import { reviews } from "@/data/reviews";
import { guides } from "@/data/guides";
import Link from "next/link";

export default function HomePage() {
  const hitList = reviews.slice(0, 3);
  const latestReviews = reviews;
  const latestGuides = guides;

  return (
    <>
      <SEO />
      <div className="ticker-wrap">
        <div className="ticker">
          <span className="ticker__item">
            <i className="fa-solid fa-bolt" /> Watches &amp; Wonders 2025 dates announced
          </span>
          <span className="ticker__item">
            <i className="fa-solid fa-caret-up" /> Steel sports demand remains high
          </span>
        </div>
      </div>
      <section className="hero">
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1600&auto=format&fit=crop"
            alt="Watch movement"
          />
        </div>
        <div className="container hero-content">
          <span className="hero-tag">Editor's Report</span>
          <h1>
            The Future of Time: <span>2025 Luxury Watch Outlook</span>
          </h1>
          <p className="hero-text">
            From integrated-bracelet steel icons to neo-vintage chronographs and
            independents, Waves of Time filters the noise and surfaces what matters.
          </p>
          <div className="hero-meta">
            <span>
              By <strong>Waves of Time Editorial</strong>
            </span>
            <span>•</span>
            <span>Updated 2025</span>
          </div>
          <a href="#hit-list" className="btn-primary">
            View 2025 Hit List
          </a>
        </div>
      </section>

      <section id="hit-list" className="section section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">The 2025 Hit List</h2>
              <p className="section-sub">
                Curated picks from Rolex, Omega and Cartier.
              </p>
            </div>
            <div className="section-line" />
          </div>
          <div className="cards-grid">
            {hitList.map((r) => (
              <article key={r.slug} className="card">
                <div className="card-img">
                  <img src={r.heroImage} alt={r.title} />
                </div>
                <span className="card-tag">
                  {r.category} • {r.brand}
                </span>
                <h3 className="card-title">
                  <Link href={`/reviews/${r.slug}`}>{r.title}</Link>
                </h3>
                <p className="card-text">{r.excerpt}</p>
                <Link className="card-link" href={`/reviews/${r.slug}`}>
                  Read review →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="section section-base">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Latest Reviews</h2>
              <p className="section-sub">
                Honest, independent takes on modern and neo-vintage references.
              </p>
            </div>
          </div>
          <div className="cards-grid small">
            {latestReviews.map((r) => (
              <article key={r.slug} className="card mini">
                <h3 className="card-title">
                  <Link href={`/reviews/${r.slug}`}>{r.title}</Link>
                </h3>
                <p className="card-text">{r.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="guides" className="section section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Collector Guides</h2>
              <p className="section-sub">
                Practical, opinionated guides for navigating the luxury watch market.
              </p>
            </div>
          </div>
          <div className="cards-grid small">
            {latestGuides.map((g) => (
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

      <section id="newsletter" className="section section-base">
        <div className="container newsletter">
          <div>
            <h2 className="section-title">Stay Ahead of the Curve</h2>
            <p className="section-sub">
              One email per week. No spam. Just real-world watch insights,
              restoration notes, and buying signals from the secondary market.
            </p>
          </div>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" required />
            <button type="submit">Join the Journal</button>
          </form>
        </div>
      </section>
    </>
  );
}
