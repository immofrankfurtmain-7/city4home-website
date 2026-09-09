"use client";

import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          City<span>4</span>home
        </Link>
        <nav className="nav">
          <Link href="/apartments">Apartments</Link>
          <Link href="/lage">Lage</Link>
          <Link href="/buchen">Buchen</Link>
          <Link href="/kontakt">Kontakt</Link>
        </nav>
        <div className="header-cta">
          <a className="hide-sm" href="tel:+491638320404" style={{ fontSize: 13, color: "#6b655b" }}>
            +49 163 832 0404
          </a>
          <Link className="btn btn-primary" href="/buchen">
            Verfügbarkeit prüfen
          </Link>
          <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Menü">
            {open ? "Schließen" : "Menü"}
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-nav wrap">
          <Link href="/apartments" onClick={() => setOpen(false)}>Apartments</Link>
          <Link href="/lage" onClick={() => setOpen(false)}>Lage</Link>
          <Link href="/buchen" onClick={() => setOpen(false)}>Buchen</Link>
          <Link href="/kontakt" onClick={() => setOpen(false)}>Kontakt</Link>
        </div>
      )}
    </header>
  );
}
