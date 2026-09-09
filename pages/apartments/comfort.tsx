import Link from "next/link";
import { apartments, extras } from "@/lib/site";

export default function ComfortPage() {
  const apt = apartments.comfort;
  return (
    <section className="section">
      <div className="wrap grid-2">
        <img src={apt.image} alt="Comfort" style={{ borderRadius: 28, height: 420, objectFit: "cover" }} />
        <div>
          <p className="eyebrow">Comfort</p>
          <h1>{apt.size}</h1>
          <p style={{ margin: "16px 0 24px", color: "#6b655b" }}>{apt.blurb}</p>
          <ul>{apt.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="price">ab {apt.from.toLocaleString("de-DE")} € / Monat</p>
          <Link className="btn btn-primary" href="/buchen?type=comfort">Anfragen</Link>
        </div>
      </div>
    </section>
  );
}
