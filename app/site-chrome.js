"use client";

import Link from "next/link";
import { navRouteMap } from "./nav-pages-data";

const headerLinks = [...navRouteMap, { label: "Kohvikud", href: "/kohvikud" }];
const caffeineLogo = "https://caffeine.ee/wp-content/uploads/2021/03/caffeine-logo.png";

export default function SiteChrome() {
  return (
    <>
      <header className="nav-wrap">
        <nav className="nav-glass" aria-label="Main navigation">
          <Link className="brand" href="/">
            <img className="brand-logo" src={caffeineLogo} alt="Caffeine" />
          </Link>
          <div className="nav-links">
            {headerLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <Link className="button order" href="/menu">
            Order Now
          </Link>
        </nav>
      </header>
    </>
  );
}
