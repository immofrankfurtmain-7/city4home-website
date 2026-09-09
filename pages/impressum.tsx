import { site } from "@/lib/site";
export default function ImpressumPage() {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 720 }}>
        <h1>Impressum</h1>
        <p style={{ marginTop: 20 }}>{site.name}<br />{site.address}<br />{site.zip} {site.city}</p>
        <p style={{ marginTop: 16 }}>Telefon: {site.phones[0].display}<br />E-Mail: {site.email}</p>
      </div>
    </section>
  );
}
