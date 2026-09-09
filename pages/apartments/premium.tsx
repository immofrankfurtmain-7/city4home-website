import Link from "next/link";
import { apartments } from "@/lib/site";

export default function PremiumPage() {
  const apt = apartments.premium;
  return (
    <section className="section">
      <div className="wrap grid-2">
        <img src={apt.image} alt="Premium" style={{ borderRadius: 28, height: 420, objectFit: "cover" }} />
        <div>
          <p className="eyebrow">Premium</p>
          <h1>{apt.size}</h1>
          <p style={{ margin: "16px 0 24px", color: "#6b655b" }}>{apt.blurb}</p>
          <ul>{apt.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="price">ab {apt.from.toLocaleString("de-DE")} € / Monat</p>
          <Link className="btn btn-primary" href="/buchen?type=premium">Anfragen</Link>
        </div>
      </div>
    </section>
  );
}
