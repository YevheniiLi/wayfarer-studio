import { z } from "zod";
import { cloud } from "../account";
export const itinerarySchema = z.object({
  id: z.uuid(),
  kind: z.literal("itinerary"),
  country: z.string(),
  start: z.iso.date(),
  end: z.iso.date(),
  travelers: z.number().int().min(1).max(12),
  budget: z.number().nonnegative(),
  days: z
    .array(z.object({ city: z.string(), notes: z.string().max(600) }))
    .min(1)
    .max(31),
});
export const flightSchema = z.object({
  id: z.uuid(),
  kind: z.literal("flight"),
  origin: z.string().length(3),
  arrival: z.string().length(3),
  depart: z.iso.date(),
  back: z.string(),
  travelers: z.number().int().min(1).max(12),
  cabin: z.string(),
  airline: z.string(),
  total: z.number().nonnegative(),
  stops: z.number().int(),
  minutes: z.number().int(),
});
const recordSchema = z.discriminatedUnion("kind", [
  itinerarySchema,
  flightSchema,
]);
export type SavedItem = z.infer<typeof recordSchema>;
export type Itinerary = z.infer<typeof itinerarySchema>;
const key = "wayfarer:studio:records";
function localItems() {
  const raw: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
  return recordSchema.array().parse(raw);
}
export async function savedItems(): Promise<SavedItem[]> {
  if (!cloud) return localItems();
  const { data, error } = await cloud
    .from("studio_records")
    .select("payload")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return recordSchema.array().parse(data.map((r) => r.payload));
}
export async function saveItem(record: SavedItem) {
  const item = recordSchema.parse(record);
  if (!cloud) {
    localStorage.setItem(
      key,
      JSON.stringify([item, ...localItems().filter((r) => r.id !== item.id)]),
    );
    return;
  }
  const { error } = await cloud
    .from("studio_records")
    .upsert({ id: item.id, payload: item });
  if (error) throw error;
}
export async function deleteItem(id: string) {
  if (!cloud) {
    localStorage.setItem(
      key,
      JSON.stringify(localItems().filter((r) => r.id !== id)),
    );
    return;
  }
  const { error } = await cloud.from("studio_records").delete().eq("id", id);
  if (error) throw error;
}
