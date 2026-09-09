"use client";
import { FormEvent, useState } from "react";

export function BookingForm({ compact, defaultType = "comfort" }: { compact?: boolean; defaultType?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Fehler");
      setStatus("ok");
      setMessage(data.message || "Anfrage gesendet.");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
      setMessage("Senden fehlgeschlagen. Bitte anrufen.");
    }
  }

  if (compact) {
    return (
      <form className="bookbar" action="/buchen" method="get">
        <div className="field"><label>Anreise</label><input type="date" name="checkin" required /></div>
        <div className="field"><label>Abreise</label><input type="date" name="checkout" required /></div>
        <div className="field"><label>Apartment</label>
          <select name="type" defaultValue={defaultType}>
            <option value="comfort">Comfort</option>
            <option value="premium">Premium</option>
          </select>
        </div>
        <button className="btn btn-primary" type="submit">Prüfen</button>
      </form>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field"><label>Anreise</label><input type="date" name="checkin" required /></div>
        <div className="field"><label>Abreise</label><input type="date" name="checkout" required /></div>
      </div>
      <div className="field"><label>Name</label><input name="name" required /></div>
      <div className="field"><label>E-Mail</label><input type="email" name="email" required /></div>
      <label style={{ fontSize: 13 }}><input type="checkbox" name="consent" value="yes" required /> Datenschutz ok</label>
      <button className="btn btn-primary" disabled={status === "loading"}>{status === "loading" ? "Senden …" : "Anfrage senden"}</button>
      {status !== "idle" && <div className="success">{message}</div>}
    </form>
  );
}
