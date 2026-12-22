"use client";
import Image from "next/image";
import { useState } from "react";
import { images, nav } from "@/content/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-mist bg-paper/95 backdrop-blur">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-3">
        <a href="#inicio"><Image src={images.logo} alt="Ortega Dental, inicio" width={92} height={55} priority /></a>
        <button className="min-h-11 px-3 md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Cerrar" : "Menú"}
        </button>
        <nav id="menu" aria-label="Principal" className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:items-center md:gap-8`}>
          {nav.map(([t, h]) => <a key={h} href={h} className="link" onClick={() => setOpen(false)}>{t}</a>)}
          <a href="#contacto" className="btn" onClick={() => setOpen(false)}>Contactar</a>
        </nav>
      </div>
    </header>
  );
}
