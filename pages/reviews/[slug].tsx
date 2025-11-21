import { GetStaticPaths, GetStaticProps } from "next";
import { reviews, Review } from "@/data/reviews";
import SEO from "@/components/SEO";
import Link from "next/link";

type Props = { review: Review | null };

export default function ReviewPage({ review }: Props) {
  if (!review) return <p>Not found</p>;

  return (
    <>
      <SEO
        title={review.title}
        description={review.excerpt}
        image={review.heroImage}
        url={`https://wavesoftime.com/reviews/${review.slug}`}
      />
      <section className="section section-base">
        <div className="container" style={{ maxWidth: 900 }}>
          <p className="section-sub">
            {review.category} • {review.brand}
          </p>
          <h1 className="section-title">{review.title}</h1>
          <div style={{ fontSize: 13, color: "#9ca3af", marginBottom: 12 }}>
            Editorial review · Rated {review.rating.toFixed(1)} / 5
          </div>
          <div style={{ borderRadius: 10, overflow: "hidden", marginBottom: 18 }}>
            <img src={review.heroImage} alt={review.title} />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
              gap: 12,
              marginBottom: 20
            }}
          >
            {review.specs.map((s) => (
              <div key={s.label} className="card mini">
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{s.label}</div>
                <div style={{ fontSize: 14 }}>{s.value}</div>
              </div>
            ))}
          </div>

          {review.affiliateUrl && (
            <div
              className="card"
              style={{
                marginBottom: 20,
                border: "1px solid #c5a028",
                background: "#05060a"
              }}
            >
              <div style={{ fontSize: 13, color: "#f9fafb", marginBottom: 6 }}>
                Where to buy this watch
              </div>
              <p style={{ fontSize: 13, color: "#9ca3af", marginBottom: 10 }}>
                We independently review watches. If you buy through our affiliate
                partner, we may earn a small commission at no extra cost to you.
              </p>
              <a
                href={review.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  padding: "9px 18px",
                  borderRadius: 999,
                  background: "#c5a028",
                  color: "#050608",
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  fontWeight: 700
                }}
              >
                Check price at Mizzo
              </a>
            </div>
          )}

          <article
            className="review-content"
            dangerouslySetInnerHTML={{ __html: review.contentHtml }}
          />
          <p style={{ marginTop: 24, fontSize: 14 }}>
            <Link href="/">← Back to homepage</Link>
          </p>
        </div>
      </section>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = reviews.map((r) => ({ params: { slug: r.slug } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<Props> = async (ctx) => {
  const slug = ctx.params?.slug as string;
  const review = reviews.find((r) => r.slug === slug) || null;
  return { props: { review } };
};
