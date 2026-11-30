import { destinations } from "../data.ts";
import { facts } from "./guideFacts.ts";
export const airports = destinations.map((d) => ({
  code: facts(d.slug).airport,
  country: d,
  ...facts(d.slug),
}));
export type FlightQuery = {
  origin: string;
  arrival: string;
  depart: string;
  back: string;
  travelers: number;
  cabin: string;
};
export function demoOffers(q: FlightQuery) {
  const a = airports.find((x) => x.code === q.origin),
    b = airports.find((x) => x.code === q.arrival);
  if (!a || !b || a === b) return [];
  const rad = Math.PI / 180;
  const arc =
    Math.sin(((a.lat - b.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) *
      Math.cos(b.lat * rad) *
      Math.sin(((a.lon - b.lon) * rad) / 2) ** 2;
  const km = 12742 * Math.asin(Math.sqrt(Math.min(1, arc)));
  return ["Wayfarer Air", "Atlas Connect", "Horizon Airways"].map(
    (airline, i) => ({
      airline,
      stops: i === 1 ? 1 : 0,
      minutes: Math.round(45 + km / 12) + (i === 1 ? 105 : 12 * i),
      total: Math.round(
        (65 + km * 0.085) *
          [1, 0.82, 1.18][i] *
          (q.cabin === "Business" ? 2.4 : 1) *
          (q.back ? 1.86 : 1) *
          q.travelers,
      ),
      bags: i === 2 ? 1 : 0,
    }),
  );
}
