import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/newsreader/index.css";
import "./style.css";
import { ArrowUpRight } from "lucide-react";
import { QuoteLink } from "./quote-link";
import { Menu } from "./menu";

export const metadata = {
  title: {
    default: "Custom Blinds & Shades | Metro Vancouver & Lower Mainland, BC",
    template: "%s | Lower Mainland, BC",
  },
  description:
    "Explore roller, zebra, blackout and motorized shades. Measuring and installation across Metro Vancouver and the Fraser Valley. Request a quote and hear back within 24 hours.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <body>
        <header className="wrap flex items-center justify-between">
          <a href="/" className="home">
            Blinds &amp; Shades
          </a>
          <Menu />
          <QuoteLink>
            Request a Quote <ArrowUpRight size={17} />
          </QuoteLink>
        </header>
        <main>{children}</main>
        <footer className="wrap flex flex-wrap justify-between gap-5">
          <span>
            Serving the Lower Mainland and communities across British Columbia.
          </span>
          <a href="/service-areas">Service Areas</a>
          <a href="/privacy">Privacy</a>
        </footer>
      </body>
    </html>
  );
}
