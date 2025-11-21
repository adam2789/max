import { reviews } from "@/data/reviews";
import SEO from "@/components/SEO";
import Link from "next/link";

export default function BrandsPage() {
  const brands = Array.from(new Set(reviews.map((r) => r.brand))).sort();

  return (
    <>
      <SEO title="Brands" />
      <section className="section section-dark">
        <div className="container">
          <h1 className="section-title">Brand Library</h1>
          <p className="section-sub">
            Explore Waves of Time coverage by manufacturer.
          </p>
          <ul style={{ marginTop: 18, fontSize: 15 }}>
            {brands.map((b) => (
              <li key={b} style={{ marginBottom: 8 }}>
                {b} –{" "}
                {reviews
                  .filter((r) => r.brand === b)
                  .map((r, i) => (
                    <span key={r.slug}>
                      {i > 0 && " · "}
                      <Link href={`/reviews/${r.slug}`}>{r.title}</Link>
                    </span>
                  ))}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
