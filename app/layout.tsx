import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/newsreader/index.css";
import "./style.css";
import { ArrowUpRight } from "lucide-react";
import { Menu } from "./menu";

export const metadata = {
  title: {
    default: "Custom Blinds & Shades in Surrey, BC",
    template: "%s | Surrey, BC",
  },
  description:
    "Explore roller, zebra, blackout and motorized shades. Local measuring and installation in Surrey, BC. Request a quote and hear back within 24 hours.",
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
          <a className="button" href="/#quote">
            Request a Quote <ArrowUpRight size={17} />
          </a>
        </header>
        <main>{children}</main>
        <footer className="wrap flex flex-wrap justify-between gap-5">
          <span>Surrey, British Columbia</span>
          <a href="/privacy">Privacy</a>
        </footer>
      </body>
    </html>
  );
}
