import "./globals.css";
import SiteChrome from "./site-chrome";
import SiteFooter from "./site-footer";

export const metadata = {
  title: "Caffeine | Spatial Coffee Experience",
  description: "Modern immersive coffee shop landing page built with Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteChrome />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
