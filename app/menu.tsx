"use client";
import { useState } from "react";
import { Menu as Bars, X } from "lucide-react";
export function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="menu"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        className="md:hidden"
        aria-label="Navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Bars />}
      </button>
      <nav
        className={open ? "flex" : "hidden md:flex"}
        onClick={() => setOpen(false)}
      >
        <a href="/#collection">Collection</a>
        <a href="/#process">How it works</a>
        <a href="/#about">About us</a>
      </nav>
    </div>
  );
}
