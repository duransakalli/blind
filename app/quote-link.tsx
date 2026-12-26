"use client";
import { usePathname } from "next/navigation";

export function QuoteLink({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const local = path === "/" || path.startsWith("/service-areas/");
  return (
    <a className="button" href={local ? "#quote" : "/#quote"}>
      {children}
    </a>
  );
}
