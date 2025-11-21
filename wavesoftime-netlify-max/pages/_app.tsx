import type { AppProps } from "next/app";
import "@/styles/globals.css";
import Layout from "@/components/Layout";
import { useEffect } from "react";

export default function MyApp({ Component, pageProps, router }: AppProps) {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    document.head.appendChild(link);
  }, []);

  return (
    <Layout>
      <Component {...pageProps} key={router.route} />
    </Layout>
  );
}
