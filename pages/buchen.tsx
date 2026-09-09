import { useRouter } from "next/router";
import { BookingForm } from "@/components/BookingForm";
import { site } from "@/lib/site";

export default function BuchenPage() {
  const router = useRouter();
  const type = typeof router.query.type === "string" ? router.query.type : "comfort";
  return (
    <section className="section">
      <div className="wrap grid-2">
        <div>
          <p className="eyebrow">Direktbuchung</p>
          <h1 style={{ fontSize: "clamp(40px,6vw,68px)" }}>Sag uns, wann du kommst.</h1>
          <p style={{ margin: "16px 0 28px", color: "#6b655b" }}>
            Die Anfrage landet in der City4home-Software.
          </p>
          <p>
            <a href={site.phones[0].href}>{site.phones[0].display}</a><br />
            <a href={site.whatsapp}>WhatsApp</a>
          </p>
        </div>
        <BookingForm defaultType={type} />
      </div>
    </section>
  );
}
