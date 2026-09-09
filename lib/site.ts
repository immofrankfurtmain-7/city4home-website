export const site = {
  name: "City4home",
  tagline: "Wohnen am Park. Arbeiten in der Stadt.",
  description: "Möblierte Serviced Apartments am Brentanopark in Frankfurt.",
  address: "Rödelheimer Parkweg 5",
  zip: "60489",
  city: "Frankfurt am Main",
  phones: [
    { label: "Mobil", href: "tel:+491638320404", display: "+49 163 832 0404" },
    { label: "Mobil", href: "tel:+4915156073776", display: "+49 151 560 73 77 6" },
  ],
  email: "info@city4home.de",
  whatsapp: "https://wa.me/491638320404",
  deposit: 350,
  vatNote: "Alle Preise inkl. 7 % MwSt.",
};

export const apartments = {
  comfort: {
    slug: "comfort",
    name: "Comfort",
    size: "22–25 m²",
    rooms: "1 Zimmer",
    from: 999,
    to: 1599,
    blurb: "Kompakt, hell und durchdacht.",
    features: ["Möbliert", "Vollküche", "WLAN", "Bad mit Badewanne"],
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
  },
  premium: {
    slug: "premium",
    name: "Premium",
    size: "32–45 m²",
    rooms: "2 Zimmer",
    from: 1499,
    to: 2190,
    blurb: "Zwei Räume für längere Aufenthalte.",
    features: ["Separates Schlafzimmer", "Vollküche", "WLAN", "Arbeitsplatz"],
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
  },
};

export const amenities = [
  { title: "Voll möbliert", text: "Einziehen und ankommen." },
  { title: "Eigene Küche", text: "Kochen wie zu Hause." },
  { title: "WLAN inklusive", text: "Highspeed-Internet." },
  { title: "Parklage", text: "Direkt am Brentanopark." },
];

export const distances = [
  { place: "Messe Frankfurt", car: "3 Min.", transit: "7 Min." },
  { place: "Bankenviertel & Hbf", car: "5 Min.", transit: "7 Min." },
  { place: "Frankfurt-Eschborn", car: "4 Min.", transit: "7 Min." },
  { place: "Flughafen FRA", car: "12 Min.", transit: "25 Min." },
];

export const extras = [
  { name: "Reinigung + Wäsche alle 14 Tage", price: "79 € / Monat" },
  { name: "Kaution", price: "350 €" },
];
