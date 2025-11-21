import Head from "next/head";

type SEOProps = {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop";

export default function SEO({
  title,
  description,
  image,
  url
}: SEOProps) {
  const fullTitle = title
    ? `${title} | Waves of Time`
    : "Waves of Time | Luxury Watch Reviews & Horology Journal";
  const desc =
    description ||
    "Independent luxury & vintage watch reviews, chronograph deep dives and restoration insights.";
  const img = image || DEFAULT_IMAGE;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {url && <link rel="canonical" href={url} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:image" content={img} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
    </Head>
  );
}
