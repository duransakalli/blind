import { readdirSync } from "node:fs";
import Image from "next/image";
import names from "../public/images/filenames.json";

const files = readdirSync("public/images");
export function source(id: number) {
  return files.find(
    (file) =>
      /\.(webp|png|jpe?g|avif)$/i.test(file) &&
      file.toLowerCase().replace(/\.[^.]+$/, "") === names[id - 1],
  );
}

export function Photo({
  id,
  alt,
  className = "",
}: {
  id: number;
  alt: string;
  className?: string;
}) {
  const file = source(id);
  return (
    <div className={"photo " + className}>
      {file ? (
        <Image
          src={"/images/" + file}
          alt={alt}
          fill
          priority={id === 1}
          sizes={id === 1 ? "100vw" : "(max-width: 700px) 100vw, 45vw"}
        />
      ) : (
        <div aria-hidden className={"room style" + id}>
          <div className="glass">
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
    </div>
  );
}
