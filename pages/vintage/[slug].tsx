import { GetStaticPaths, GetStaticProps } from "next";
import { vintageArticles, VintageArticle } from "@/data/vintage";
import SEO from "@/components/SEO";
import Link from "next/link";

type Props = { article: VintageArticle | null };

export default function VintageArticlePage({ article }: Props) {
  if (!article) return <p>Not found</p>;

  return (
    <>
      <SEO
        title={article.title}
        description={article.excerpt}
        image={article.heroImage}
        url={`https://wavesoftime.com/vintage/${article.slug}`}
      />
      <section className="section section-base">
        <div className="container" style={{ maxWidth: 900 }}>
          <h1 className="section-title">{article.title}</h1>
          <p className="section-sub">{article.excerpt}</p>
          <div
            style={{
              borderRadius: 10,
              overflow: "hidden",
              margin: "18px 0"
            }}
          >
            <img src={article.heroImage} alt={article.title} />
          </div>
          <article
            className="review-content"
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />
          <p style={{ marginTop: 24, fontSize: 14 }}>
            <Link href="/vintage">← Back to vintage</Link>
          </p>
        </div>
      </section>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = vintageArticles.map((a) => ({ params: { slug: a.slug } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<Props> = async (ctx) => {
  const slug = ctx.params?.slug as string;
  const article = vintageArticles.find((a) => a.slug === slug) || null;
  return { props: { article } };
};
