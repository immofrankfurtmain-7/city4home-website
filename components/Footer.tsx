import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="logo">City<span>4</span>home</div>
            <p style={{ marginTop: 12, maxWidth: 320 }}>
              Möblierte Apartments am Brentanopark. Ruhig wohnen, schnell in der Stadt.
            </p>
          </div>
          <div>
            <h4>Haus</h4>
            <Link href="/apartments/comfort">Comfort</Link>
            <Link href="/apartments/premium">Premium</Link>
            <Link href="/lage">Lage & Anreise</Link>
            <Link href="/buchen">Direkt buchen</Link>
          </div>
          <div>
            <h4>Kontakt</h4>
            <p>{site.address}</p>
            <p>{site.zip} {site.city}</p>
            <a href={site.phones[0].href}>{site.phones[0].display}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div>
            <h4>Rechtliches</h4>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <Link href="/agb">AGB</Link>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} City4home · Frankfurt</span>
          <span>Direktbuchung ohne Portalprovision</span>
        </div>
      </div>
    </footer>
  );
}
