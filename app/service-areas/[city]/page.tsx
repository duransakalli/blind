import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { products } from "../../catalog";
import { Photo } from "../../photo";
import { Quote } from "../../quote";
import { areas, citySlug } from "../areas";

type Props = { params: Promise<{ city: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  areas.map(({ city }) => ({ city: citySlug(city) }));

async function getArea({ params }: Props) {
  const { city } = await params;
  return areas.find((area) => citySlug(area.city) === city) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const area = await getArea(props);
  return {
    title: { absolute: "Custom Blinds & Shades in " + area.city + ", BC" },
    description: area.intro,
  };
}

export default async function CityPage(props: Props) {
  const area = await getArea(props);
  const product = products.find((p) => p.slug === area.product)!;
  return (
    <>
      <section className="wrap blockspace grid md:grid-cols-2 items-center gap-10 areas">
        <div>
          <a className="label" href="/service-areas">
            ← All service areas
          </a>
          <h1>Custom blinds &amp; shades in {area.city}</h1>
          <p className="my-6">{area.intro}</p>
          <a className="button" href="#quote">
            Request a Quote <ArrowRight size={18} />
          </a>
          <small>We’ll get back to you within 24 hours.</small>
        </div>
        <Photo id={area.photo} alt={area.alt} />
      </section>
      <section className="tint">
        <div className="wrap blockspace grid md:grid-cols-2 gap-12">
          <div>
            <p className="label">{area.topic}</p>
            <h2>{area.heading}</h2>
            <p>{area.advice}</p>
          </div>
          <div className="self-center">
            <h3>{area.question}</h3>
            <p>{area.answer}</p>
            <a
              className="mt-6 inline-flex items-center gap-2 underline underline-offset-4"
              href={"/products/" + product.slug}
            >
              Explore {product.name} <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <Quote city={area.city} />
    </>
  );
}
