import { categories, destinations, localize, regions } from "./data.ts";
import type { Category, Language, Region } from "./data.ts";
import { places } from "./places.ts";

import { facts } from "./features/guideFacts.ts";
export type Filters = {
  budget?: string;
  date?: string;
  travelers?: string;
  q: string;
  region: Region | "";
  category: Category | "";
  sort: "featured" | "asc" | "desc";
};
export const emptyFilters: Filters = {
  q: "",
  region: "",
  category: "",
  sort: "featured",
};

function hasKey<T extends object>(object: T, key: PropertyKey): key is keyof T {
  return Object.hasOwn(object, key);
}

export function readFilters(query: string): Filters {
  const params = new URLSearchParams(query);
  const region = params.get("region") ?? "";
  const category = params.get("category") ?? "";
  const sort = params.get("sort");
  return {
    ...Object.fromEntries(
      ["budget", "date", "travelers"]
        .filter((key) => {
          const v = params.get(key) || "";
          return key === "date"
            ? /^\d{4}-\d{2}-\d{2}$/.test(v)
            : /^\d+$/.test(v) && Number(v) > 0;
        })
        .map((k) => [k, params.get(k)!]),
    ),
    q: params.get("q") ?? "",
    region: hasKey(regions, region) ? region : "",
    category: hasKey(categories, category) ? category : "",
    sort: sort === "asc" || sort === "desc" ? sort : "featured",
  };
}

export function destinationUrl(filters: Partial<Filters> = {}) {
  const params = new URLSearchParams();
  if (filters.q?.trim()) params.set("q", filters.q.trim());
  for (const key of ["budget", "date", "travelers"] as const)
    if (filters[key]) params.set(key, filters[key]!);
  if (filters.region) params.set("region", filters.region);
  if (filters.category) params.set("category", filters.category);
  if (filters.sort && filters.sort !== "featured")
    params.set("sort", filters.sort);
  return "/destinations" + (params.size ? "?" + params.toString() : "");
}

export const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export function filterDestinations(filters: Filters, language: Language) {
  const terms = normalize(filters.q.trim()).split(/\s+/u).filter(Boolean);
  const results = destinations.filter((destination) => {
    if (filters.budget && facts(destination.slug).rate > Number(filters.budget))
      return false;
    if (filters.region && filters.region !== destination.region) return false;
    if (filters.category && !destination.categories.includes(filters.category))
      return false;
    const names = [
      ...destination.country,
      ...destination.place,
      ...places
        .filter((place) => place.destination === destination)
        .flatMap((place) => place.name),
    ];
    const haystack = normalize(names.join(" "));
    return terms.every((term) => haystack.includes(term));
  });
  if (filters.sort === "featured") return results;
  const collator = new Intl.Collator(language);
  return results.sort(
    (a, b) =>
      collator.compare(
        localize(a.country, language),
        localize(b.country, language),
      ) * (filters.sort === "asc" ? 1 : -1),
  );
}

export function readStoredList(
  key: string,
  storage: Pick<Storage, "getItem">,
): string[] {
  try {
    const value: unknown = JSON.parse(storage.getItem(key) ?? "[]");
    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export function withTripDetails(path: string, search: string) {
  const filters = readFilters(search);
  const url = new URL(path, "https://wayfarer.invalid");
  for (const key of ["budget", "date", "travelers"] as const) {
    if (filters[key]) url.searchParams.set(key, filters[key]);
  }
  return url.pathname + url.search;
}
