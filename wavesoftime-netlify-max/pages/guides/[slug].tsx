import { GetStaticPaths, GetStaticProps } from "next";
import { guides, Guide } from "@/data/guides";
import SEO from "@/components/SEO";
import Link from "next/link";

type Props = { guide: Guide | null };

export default function GuidePage({ guide }: Props) {
  if (!guide) return <p>Not found</p>;

  return (
    <>
      <SEO
        title={guide.title}
        description={guide.excerpt}
        image={guide.heroImage}
        url={`https://wavesoftime.com/guides/${guide.slug}`}
      />
      <section className="section section-base">
        <div className="container" style={{ maxWidth: 900 }}>
          <h1 className="section-title">{guide.title}</h1>
          <p className="section-sub">{guide.excerpt}</p>
          <div
            style={{
              borderRadius: 10,
              overflow: "hidden",
              margin: "18px 0"
            }}
          >
            <img src={guide.heroImage} alt={guide.title} />
          </div>
          <article
            className="review-content"
            dangerouslySetInnerHTML={{ __html: guide.contentHtml }}
          />
          <p style={{ marginTop: 24, fontSize: 14 }}>
            <Link href="/guides">← Back to guides</Link>
          </p>
        </div>
      </section>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = guides.map((g) => ({ params: { slug: g.slug } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<Props> = async (ctx) => {
  const slug = ctx.params?.slug as string;
  const guide = guides.find((g) => g.slug === slug) || null;
  return { props: { guide } };
};
