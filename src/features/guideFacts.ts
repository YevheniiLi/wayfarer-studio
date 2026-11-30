export type GuideFacts = {
  airport: string;
  currency: string;
  language: string;
  rate: number;
  lat: number;
  lon: number;
};
const rows: Record<string, [string, string, string, number, number, number]> = {
  italy: ["FCO", "EUR", "Italian", 125, 41.9, 12.5],
  spain: ["BCN", "EUR", "Spanish", 105, 41.39, 2.17],
  japan: ["KIX", "JPY", "Japanese", 105, 35.01, 135.77],
  greece: ["ATH", "EUR", "Greek", 100, 37.98, 23.73],
  morocco: ["RAK", "MAD", "Arabic · Amazigh", 55, 31.63, -8.0],
  iceland: ["KEF", "ISK", "Icelandic", 190, 64.15, -21.94],
  portugal: ["LIS", "EUR", "Portuguese", 85, 38.72, -9.14],
  canada: ["YYC", "CAD", "English · French", 145, 51.18, -115.57],
  china: ["PEK", "CNY", "Mandarin", 80, 39.90, 116.40],
  france: ["CDG", "EUR", "French", 140, 48.86, 2.35],
  switzerland: [
    "ZRH",
    "CHF",
    "German · French · Italian · Romansh",
    195,
    47.38,
    8.54,
  ],
  norway: ["OSL", "NOK", "Norwegian", 175, 59.91, 10.75],
  turkey: ["IST", "TRY", "Turkish", 75, 41.01, 28.98],
  indonesia: ["DPS", "IDR", "Indonesian", 50, -8.51, 115.26],
  germany: ["BER", "EUR", "German", 120, 52.52, 13.4],
  austria: ["VIE", "EUR", "German", 130, 48.21, 16.37],
  croatia: ["DBV", "EUR", "Croatian", 95, 42.65, 18.09],
  netherlands: ["AMS", "EUR", "Dutch", 145, 52.37, 4.9],
  czechia: ["PRG", "CZK", "Czech", 80, 50.08, 14.44],
  argentina: ["EZE", "ARS", "Spanish", 75, -34.6, -58.38],
  peru: ["LIM", "PEN", "Spanish · Quechua · Aymara", 60, -13.53, -71.97],
  mexico: ["MEX", "MXN", "Spanish", 75, 19.43, -99.13],
  "south-africa": [
    "CPT",
    "ZAR",
    "English · Afrikaans · isiXhosa and others",
    90,
    -33.92,
    18.42,
  ],
  "united-kingdom": ["LHR", "GBP", "English", 155, 51.51, -0.13],
  "united-states": ["JFK", "USD", "English", 175, 40.71, -74.01],
};
export function facts(slug: string): GuideFacts {
  const row = rows[slug];
  if (!row) throw new Error("Missing guide facts: " + slug);
  const [airport, currency, language, rate, lat, lon] = row;
  return { airport, currency, language, rate, lat, lon };
}
export function mapUrl(slug: string) {
  const { lat, lon } = facts(slug);
  return (
    "https://www.openstreetmap.org/export/embed.html?" +
    new URLSearchParams({
      bbox: [lon - 1, lat - 0.6, lon + 1, lat + 0.6].join(","),
      layer: "mapnik",
      marker: lat + "," + lon,
    })
  );
}
