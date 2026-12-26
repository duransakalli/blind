import { readdirSync } from "node:fs";
import Image from "next/image";
import names from "../public/images/filenames.json";

const files = readdirSync("public/images").filter((file) =>
  /\.(webp|png|jpe?g|avif)$/i.test(file),
);
export function source(id: number) {
  const name = names[id - 1];
  const prefix = name.slice(0, 2);
  return (
    files.find((file) => file.toLowerCase().replace(/\.[^.]+$/, "") === name) ??
    files.find((file) => file.startsWith(prefix) && /[ ._–—-]/.test(file[2]))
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
          src={"/images/" + encodeURIComponent(file)}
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
