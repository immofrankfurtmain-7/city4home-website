import Link from "next/link";
import { apartments } from "@/lib/site";

export default function ApartmentsPage() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="page-hero">
          <p className="eyebrow">22 Einheiten</p>
          <h1>Comfort oder Premium.</h1>
          <p style={{ marginTop: 16, maxWidth: 560, color: "#6b655b" }}>
            Alle Apartments sind möbliert, haben eigene Küche und Bad.
          </p>
        </div>
        <div className="grid-2">
          {Object.values(apartments).map((apt) => (
            <article className="card" key={apt.slug}>
              <img src={apt.image} alt={apt.name} />
              <div className="card-body">
                <p className="eyebrow">{apt.rooms} · {apt.size}</p>
                <h3>{apt.name}</h3>
                <p className="meta">{apt.blurb}</p>
                <p className="price">{apt.from.toLocaleString("de-DE")} – {apt.to.toLocaleString("de-DE")} € / Monat</p>
                <Link className="btn btn-primary" href={`/apartments/${apt.slug}`} style={{ marginTop: 16 }}>
                  {apt.name} ansehen
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
