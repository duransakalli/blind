"use client";
import { useRef, useState, useEffect } from "react";
import { Menu as Bars, X, ChevronDown } from "lucide-react";
import { areas, citySlug } from "./service-areas/areas";

export function Menu() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    setExpanded(false);
  }
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!menu.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  return (
    <div
      ref={menu}
      className="menu"
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          close();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (expanded) {
          setExpanded(false);
          toggle.current?.focus();
        } else close();
      }}
    >
      <button
        className="lg:hidden"
        aria-label="Navigation"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? <X /> : <Bars />}
      </button>
      <nav
        className={open ? "flex" : "hidden lg:flex"}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) close();
        }}
      >
        <a href="/#collection">Products</a>
        <div className="area-menu">
          <button
            ref={toggle}
            aria-expanded={expanded}
            className="flex items-center gap-1"
            onClick={() => setExpanded(!expanded)}
          >
            Service Areas <ChevronDown size={16} />
          </button>
          {expanded && (
            <div className="area-links">
              <a href="/service-areas">View all service areas</a>
              {areas.map(({ city }) => (
                <a key={city} href={"/service-areas/" + citySlug(city)}>
                  {city}
                </a>
              ))}
            </div>
          )}
        </div>
        <a href="/#process">How it works</a>
        <a href="/#gallery">Gallery</a>
        <a href="/#about">About Us</a>
      </nav>
    </div>
  );
}
