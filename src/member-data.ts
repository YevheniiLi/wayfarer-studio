import { z } from "zod";

const slug = z
  .string()
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const nameSchema = z.string().trim().min(2).max(70);
export const requestSchema = z.object({
  destination: slug,
  place: slug.or(z.literal("")),
  depart_on: z.iso.date(),
  travelers: z.coerce.number().int().min(1).max(12),
  notes: z.string().trim().max(500),
});
export const requestRow = requestSchema.extend({
  id: z.string(),
  created_at: z.string(),
});
export const reviewSchema = z.object({
  destination: slug,
  author: nameSchema,
  rating: z.coerce.number().int().min(1).max(5),
  body: z.string().trim().min(20).max(700),
});
export const reviewRow = reviewSchema.extend({
  id: z.string(),
  created_at: z.string(),
});

export type TripRequest = z.infer<typeof requestRow>;
export type Review = z.infer<typeof reviewRow>;

export function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
