import { site } from "@/lib/site";
import { BookingForm } from "@/components/BookingForm";

export default function KontaktPage() {
  return (
    <section className="section">
      <div className="wrap grid-2">
        <div>
          <p className="eyebrow">Kontakt</p>
          <h1>Wir sind erreichbar.</h1>
          <div style={{ marginTop: 24, display: "grid", gap: 10 }}>
            <p>{site.address}<br />{site.zip} {site.city}</p>
            {site.phones.map((p) => (
              <a key={p.display} href={p.href}>{p.display}</a>
            ))}
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.whatsapp}>WhatsApp</a>
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
