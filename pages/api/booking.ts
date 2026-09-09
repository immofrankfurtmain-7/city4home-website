import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const body = req.body || {};
  if (!body.name || !body.email || !body.checkin || !body.checkout) {
    return res.status(400).json({ error: "Pflichtfelder fehlen." });
  }
  const payload = {
    source: "city4home.de",
    createdAt: new Date().toISOString(),
    guest: { name: String(body.name), email: String(body.email), phone: body.phone ? String(body.phone) : "", company: body.company ? String(body.company) : "" },
    stay: { checkin: String(body.checkin), checkout: String(body.checkout), type: String(body.type || "comfort"), guests: Number(body.guests || 1) },
    note: body.note ? String(body.note) : "",
    status: "anfrage",
  };
  const webhook = process.env.CITY4HOME_WEBHOOK_URL;
  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.CITY4HOME_WEBHOOK_SECRET || ""}` },
      body: JSON.stringify(payload),
    });
    if (!response.ok) return res.status(502).json({ error: "Software nicht erreichbar." });
  } else {
    console.log("BOOKING_REQUEST", payload);
  }
  return res.status(200).json({ ok: true, message: "Danke. Wir prüfen die Verfügbarkeit und melden uns." });
}
