import { createClient, type User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import {
  nameSchema,
  requestRow,
  reviewRow,
  requestSchema,
  reviewSchema,
} from "./member-data";
import type { TripRequest, Review } from "./member-data";
import type { z } from "zod";

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
export const cloud =
  url && key
    ? createClient(url, key, {
        auth: {
          flowType: "pkce",
          persistSession: true,
          detectSessionInUrl: true,
        },
      })
    : null;

export const providers = ["google", "facebook", "apple"] as const;
type Provider = (typeof providers)[number];
const profileKey = "wayfarer:local-profile";

function guestName() {
  try {
    return nameSchema.safeParse(localStorage.getItem(profileKey)).data ?? "";
  } catch {
    return "";
  }
}

export function useMember() {
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState(guestName);
  const [loading, setLoading] = useState(Boolean(cloud));
  useEffect(() => {
    if (!cloud) return;
    const {
      data: { subscription },
    } = cloud.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  const metadata = user?.user_metadata;
  const displayName =
    nameSchema.safeParse(
      metadata?.display_name ?? metadata?.full_name ?? metadata?.name,
    ).data ??
    nameSchema.safeParse(user?.email?.split("@")[0]).data ??
    "Wayfarer";
  async function saveName(value: string) {
    const validated = nameSchema.parse(value);
    if (cloud) {
      const { error } = await cloud.auth.updateUser({
        data: { display_name: validated },
      });
      if (error) throw error;
    } else {
      localStorage.setItem(profileKey, validated);
      setName(validated);
    }
  }
  return {
    user,
    loading,
    name: cloud ? (user ? displayName : "") : name,
    saveName,
  };
}

export async function signIn(provider: Provider) {
  if (!cloud) return;
  const { error } = await cloud.auth.signInWithOAuth({
    provider,
    options: { redirectTo: window.location.origin + "/profile" },
  });
  if (error) throw error;
}

export async function signOut() {
  if (!cloud) return;
  const { error } = await cloud.auth.signOut({ scope: "local" });
  if (error) throw error;
}

function readLocal<T>(key: string, schema: z.ZodType<T>): T[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved.flatMap((item) => {
      const parsed = schema.safeParse(item);
      return parsed.success ? [parsed.data] : [];
    });
  } catch {
    return [];
  }
}

const requestKey = "wayfarer:trip-requests";
const reviewKey = "wayfarer:reviews";
const demoRecord = () => ({
  id: crypto.randomUUID(),
  created_at: new Date().toISOString(),
});

export async function readTrips(): Promise<TripRequest[]> {
  if (!cloud) return readLocal(requestKey, requestRow);
  const { data, error } = await cloud
    .from("trip_requests")
    .select("id,destination,place,depart_on,travelers,notes,created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return requestRow.array().parse(data);
}

export async function addTrip(input: z.input<typeof requestSchema>) {
  const values = requestSchema.parse(input);
  if (!cloud) {
    const entry = { ...values, ...demoRecord() };
    const saved = await readTrips();
    localStorage.setItem(requestKey, JSON.stringify([entry, ...saved]));
    return;
  }
  const { error } = await cloud.from("trip_requests").insert(values);
  if (error) throw error;
}

export async function removeTrip(id: string) {
  if (!cloud) {
    const saved = await readTrips();
    localStorage.setItem(
      requestKey,
      JSON.stringify(saved.filter((trip) => trip.id !== id)),
    );
    return;
  }
  const { error } = await cloud.from("trip_requests").delete().eq("id", id);
  if (error) throw error;
}

export async function readReviews(destination?: string): Promise<Review[]> {
  if (!cloud)
    return readLocal(reviewKey, reviewRow).filter(
      (item) => !destination || item.destination === destination,
    );
  let query = cloud
    .from("destination_reviews")
    .select("id,destination,author,body,rating,created_at");
  if (destination) query = query.eq("destination", destination);
  const { data, error } = await query
    .order("created_at", { ascending: false })
    .limit(40);
  if (error) throw error;
  return reviewRow.array().parse(data);
}

export async function addReview(
  input: z.input<typeof reviewSchema>,
  user: User | null,
) {
  const values = reviewSchema.parse(input);
  if (!cloud) {
    const saved = readLocal(reviewKey, reviewRow);
    localStorage.setItem(
      reviewKey,
      JSON.stringify([
        { ...values, ...demoRecord() },
        ...saved.filter((item) => item.destination !== values.destination),
      ]),
    );
    return;
  }
  if (!user) throw new Error("Sign-in required");
  const { error } = await cloud.rpc("save_destination_review", {
    p_destination: values.destination,
    p_author: values.author,
    p_rating: values.rating,
    p_body: values.body,
  });
  if (error) throw error;
}
