import { distances, site } from "@/lib/site";

export default function LagePage() {
  const maps = `https://www.google.com/maps?q=${encodeURIComponent(`${site.address}, ${site.zip} ${site.city}`)}`;
  return (
    <section className="section">
      <div className="wrap">
        <div className="page-hero">
          <p className="eyebrow">Brentanopark</p>
          <h1>Ruhig wohnen. Schnell überall.</h1>
        </div>
        <div className="grid-2">
          <div>
            <p style={{ color: "#6b655b", marginBottom: 20 }}>
              {site.address}, {site.zip} {site.city}.
            </p>
            <table className="table">
              <thead><tr><th>Ziel</th><th>Auto</th><th>ÖPNV</th></tr></thead>
              <tbody>
                {distances.map((d) => (
                  <tr key={d.place}><td>{d.place}</td><td>{d.car}</td><td>{d.transit}</td></tr>
                ))}
              </tbody>
            </table>
            <a className="btn btn-primary" href={maps} target="_blank" rel="noreferrer" style={{ marginTop: 24 }}>Google Maps</a>
          </div>
          <iframe title="Karte" src="https://maps.google.com/maps?q=R%C3%B6delheimer%20Parkweg%205%2060489%20Frankfurt&t=&z=15&ie=UTF8&iwloc=&output=embed" style={{ width: "100%", minHeight: 420, border: 0, borderRadius: 28 }} />
        </div>
      </div>
    </section>
  );
}
