import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { products } from "./catalog";
import { Photo, source } from "./photo";
import { Quote } from "./quote";

export default function Home() {
  const services = [
    { id: 23, alt: "Measuring the width of a window recess" },
    { id: 24, alt: "Comparing fabric samples in daylight" },
    { id: 6, alt: "Fitting a roller shade bracket" },
    { id: 25, alt: "Two installers positioning a shade" },
  ].filter(({ id }) => source(id));
  const inspiration = [
    "Family home",
    "City condo",
    "Bedroom",
    "Meeting room",
    "Open-plan living",
  ];
  return (
    <>
      <section className="hero">
        <Photo
          id={1}
          alt="Light-filtering roller shades in a bright living room"
        />
        <div className="wrap relative">
          <p className="label flex items-center gap-2">
            <MapPin size={16} /> Surrey, British Columbia
          </p>
          <h1>
            Custom blinds
            <br />
            &amp; shades
          </h1>
          <p className="intro">
            Made for your windows. Measured and installed by our local team.
          </p>
          <a className="button" href="#quote">
            Request a Quote <ArrowRight size={19} />
          </a>
          <small>We’ll get back to you within 24 hours.</small>
        </div>
      </section>
      <section className="wrap blockspace" id="collection">
        <p className="label">The collection</p>
        <h2>Find your shade</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <a key={p.slug} href={"/products/" + p.slug} className="card">
              <Photo id={i + 2} alt={p.name} />
              <h3>
                {p.name}
                <ArrowUpRight size={20} />
              </h3>
              <p>{p.summary}</p>
            </a>
          ))}
        </div>
      </section>
      <section id="process" className="tint">
        <div className="wrap blockspace">
          <p className="label">How it works</p>
          <h2>From first call to final fit</h2>
          <div className="grid md:grid-cols-3 gap-9">
            <article>
              <h3>Tell us about your space</h3>Share your city and a few
              details. We’ll respond within 24 hours to discuss your windows.
            </article>
            <article>
              <h3>Measure &amp; choose</h3>We’ll arrange a visit, take
              measurements and help you choose fabrics before preparing your
              quote.
            </article>
            <article>
              <h3>Installation</h3>Once you approve the quote and your shades
              are ready, we’ll schedule installation and show you how to use
              them.
            </article>
          </div>
        </div>
      </section>
      <section className="wrap blockspace" id="about">
        <p className="label">About us</p>
        <h2>Local to Surrey, BC</h2>
        <p className="max-w-2xl">
          We’re a two-person team helping homeowners choose and install blinds
          across Surrey and nearby communities. Tell us your city and we’ll
          confirm service in your area.
        </p>
        {services.length > 0 && (
          <div className="gallery services">
            {services.map(({ id, alt }) => (
              <Photo key={id} id={id} alt={alt} />
            ))}
          </div>
        )}
        {inspiration.some((_, i) => source(i + 26)) && (
          <>
            <h2 className="mt-16">Design inspiration</h2>
            <p>AI-generated design examples</p>
            <div className="gallery inspiration">
              {inspiration.map(
                (s, i) =>
                  source(i + 26) && <Photo key={s} id={i + 26} alt={s} />,
              )}
            </div>
          </>
        )}
      </section>
      <Quote />
    </>
  );
}
