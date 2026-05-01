import Link from "next/link";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/caffeine.eesti", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/caffeine.ee/", icon: "instagram" },
];
const caffeineLogo = "https://caffeine.ee/wp-content/uploads/2021/03/caffeine-logo.png";

function SocialIcon({ type }) {
  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.8-.1-1.6-.2-2.4-.2-2.4 0-4 1.4-4 4.1V10H8v3h2.4v8h3.1Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm0 2.2A1.8 1.8 0 0 0 5.2 7v10c0 1 .8 1.8 1.8 1.8h10a1.8 1.8 0 0 0 1.8-1.8V7c0-1-.8-1.8-1.8-1.8H7Zm10.6 1.6a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 2.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div>
        <img className="footer-logo" src={caffeineLogo} alt="Caffeine" />
        <p>Daily coffee, elevated.</p>
      </div>

      <div>
        <h4>Explore</h4>
        <ul>
          <li>
            <Link href="/menu">Menu</Link>
          </li>
          <li>
            <Link href="/coffee-plus">Coffee Plus</Link>
          </li>
          <li>
            <Link href="/kohvikud">Meie kohvikud</Link>
          </li>
          <li>
            <Link href="/blogi">Blogi</Link>
          </li>
        </ul>
      </div>

      <div>
        <h4>Company</h4>
        <ul>
          <li>
            <Link href="/kestlikkus">Kestlikkus</Link>
          </li>
          <li>
            <Link href="/mahekohv">Mahekohv</Link>
          </li>
          <li>
            <Link href="/karjaar">Karjaar</Link>
          </li>
          <li>
            <Link href="/b2b">B2B</Link>
          </li>
          <li>
            <Link href="/meie-inimesed">Meie inimesed</Link>
          </li>
          <li>
            <Link href="/privaatsus">Privaatsus</Link>
          </li>
        </ul>
      </div>

      <div>
        <h4>Follow us</h4>
        <div className="social-links" aria-label="Social media links">
          {socialLinks.map((social) => (
            <a key={social.label} className="social-link" href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
              <SocialIcon type={social.icon} />
            </a>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Caffeine. All rights reserved.</p>
      </div>
    </footer>
  );
}
