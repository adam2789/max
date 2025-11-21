import { GetStaticPaths, GetStaticProps } from "next";
import { auctions, AuctionStory } from "@/data/auctions";
import SEO from "@/components/SEO";
import Link from "next/link";

type Props = { story: AuctionStory | null };

export default function AuctionStoryPage({ story }: Props) {
  if (!story) return <p>Not found</p>;

  return (
    <>
      <SEO
        title={story.title}
        description={story.excerpt}
        image={story.heroImage}
        url={`https://wavesoftime.com/auctions/${story.slug}`}
      />
      <section className="section section-base">
        <div className="container" style={{ maxWidth: 900 }}>
          <h1 className="section-title">{story.title}</h1>
          <p className="section-sub">
            {story.house} · {story.date}
          </p>
          <div
            style={{
              borderRadius: 10,
              overflow: "hidden",
              margin: "18px 0"
            }}
          >
            <img src={story.heroImage} alt={story.title} />
          </div>
          <article
            className="review-content"
            dangerouslySetInnerHTML={{ __html: story.contentHtml }}
          />
          <p style={{ marginTop: 24, fontSize: 14 }}>
            <Link href="/auctions">← Back to Auction Watch</Link>
          </p>
        </div>
      </section>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = auctions.map((a) => ({ params: { slug: a.slug } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<Props> = async (ctx) => {
  const slug = ctx.params?.slug as string;
  const story = auctions.find((a) => a.slug === slug) || null;
  return { props: { story } };
};
