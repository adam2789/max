import React, { ReactNode } from "react";
import Link from "next/link";

type Props = { children: ReactNode };

export default function Layout({ children }: Props) {
  return (
    <div className="app-root">
      <header className="site-header">
        <div className="container header-inner">
          <div className="logo">
            WAVES<span>of Time</span>
          </div>
          <nav className="main-nav">
            <Link href="/">Home</Link>
            <Link href="/#hit-list">Best of 2025</Link>
            <Link href="/#reviews">Reviews</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/brands">Brands</Link>
            <Link href="/market">Market</Link>
            <Link href="/vintage">Vintage</Link>
            <Link href="/auctions">Auctions</Link>
          </nav>
          <div className="actions">
            <button aria-label="search">
              <i className="fa-solid fa-magnifying-glass" />
            </button>
            <a href="#newsletter" className="btn-subscribe">
              Subscribe
            </a>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© 2025 Waves of Time. All rights reserved.</p>
          <p className="footer-note">Built with Next.js · Hosted on Netlify.</p>
        </div>
      </footer>
    </div>
  );
}
