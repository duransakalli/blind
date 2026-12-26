import { products } from "../../catalog";
import { Photo, source } from "../../photo";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  products.map(({ slug }) => ({ slug }));
async function product({ params }: Props) {
  const { slug } = await params;
  return products.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await product(props);
  return { title: p.name, description: p.description };
}
export default async function Detail(props: Props) {
  const p = await product(props);
  return (
    <div className="wrap blockspace">
      <div className="grid md:grid-cols-2 items-center gap-12">
        <div>
          <a className="label" href="/#collection">
            ← All shades
          </a>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <p className="my-6">{p.detail}</p>
          <a className="button" href={"/?product=" + p.slug + "#quote"}>
            Request a Quote <ArrowRight size={18} />
          </a>
        </div>
        <Photo
          id={source(p.first) ? p.first : products.indexOf(p) + 2}
          alt={p.name}
        />
      </div>
      <div className="gallery">
        {p.scenes.map(
          (scene, i) =>
            i > 0 &&
            source(p.first + i) && (
              <figure key={scene}>
                <Photo id={p.first + i} alt={scene} />
                <figcaption>{scene}</figcaption>
              </figure>
            ),
        )}
      </div>
    </div>
  );
}
