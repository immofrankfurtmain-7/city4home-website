import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";
import { apartments } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <img src={apartments.comfort.image} alt="Apartment" />
        <div className="hero-copy">
          <p className="eyebrow">Frankfurt · Brentanopark · Messe</p>
          <h1>Ganz wie zu Hause. Nur näher an allem.</h1>
          <p>22 möblierte Apartments am Park. Sieben Minuten zur Messe.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/buchen">Jetzt anfragen</Link>
          </div>
        </div>
      </section>
      <BookingForm compact />
    </>
  );
}
