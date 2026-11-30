import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { categories, destinations, experiences } from "../src/data.ts";
import { stories } from "../src/content.ts";
import { captions, galleryUrl } from "../src/gallery.ts";
import { places, placeUrl } from "../src/places.ts";
import { requestSchema, reviewSchema } from "../src/member-data.ts";
import {
  destinationUrl,
  emptyFilters,
  filterDestinations,
  readFilters,
  readStoredList,
} from "../src/travel.ts";
import { storeSignup } from "../src/newsletter.ts";

test("destination search matches accented names, cities and multiple languages", () => {
  for (const q of ["espana", "Costa Brava", "Жирона", "Barcelona Girona"]) {
    assert.deepEqual(
      filterDestinations({ ...emptyFilters, q }, "en").map((item) => item.slug),
      ["spain"],
    );
  }
  assert.deepEqual(
    filterDestinations({ ...emptyFilters, q: "Кіото" }, "uk").map(
      (item) => item.slug,
    ),
    ["japan"],
  );
  assert.deepEqual(
    filterDestinations({ ...emptyFilters, q: "does not exist" }, "en"),
    [],
  );
});

test("catalog combines filters, sorts localized names and keeps shareable URLs", () => {
  const filters = readFilters("?region=europe&category=coast&sort=desc");
  assert.deepEqual(
    filterDestinations(filters, "en").map((item) => item.slug),
    ["spain", "norway", "italy", "greece", "croatia"],
  );
  assert.equal(
    destinationUrl({ ...filters, q: " Costa Brava " }),
    "/destinations?q=Costa+Brava&region=europe&category=coast&sort=desc",
  );
  assert.deepEqual(
    readFilters("?region=toString&category=__proto__&sort=bad"),
    emptyFilters,
  );
  assert.equal(destinationUrl({ q: "  " }), "/destinations");
});

test("every experience results in a guide, and every guide and story has bundled artwork", () => {
  for (const [id, experience] of Object.entries(experiences)) {
    const guide = destinations.find(
      (item) => item.slug === experience.destination,
    );
    assert.ok(guide?.categories.includes(id as keyof typeof categories), id);
  }
  const slugs = new Set(destinations.map((item) => item.slug));
  assert.equal(slugs.size, destinations.length);
  for (const story of stories) assert.ok(slugs.has(story.guide));
  for (const destination of destinations) {
    assert.ok(destination.images.length >= 2);
    assert.equal(
      galleryUrl(destination.slug),
      "/galleries/" + destination.slug,
    );
    for (const image of destination.images) {
      assert.equal(captions[image]?.filter(Boolean).length, 3, image);
      const extension = image.startsWith("atlas-") ? ".jpg" : ".webp";
      if (image.startsWith("photo-") || image.startsWith("atlas-"))
        assert.ok(
          existsSync(
            new URL(
              "../public/images/" + image + "-small" + extension,
              import.meta.url,
            ),
          ),
          image,
        );
      assert.ok(
        existsSync(
          new URL("../public/images/" + image + extension, import.meta.url),
        ),
        image,
      );
    }
  }
});

test("newsletter validates addresses, saves a normalized entry and handles reloads", () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  };
  assert.equal(storeSignup("bad address", storage), "invalidEmail");
  assert.equal(values.size, 0);
  assert.equal(storeSignup("  Reader@Example.com ", storage), "subscribed");
  assert.deepEqual(readStoredList("wayfarer:newsletter", storage), [
    "reader@example.com",
  ]);
  assert.equal(storeSignup("reader@example.com", storage), "duplicate");
});

test("browser storage is tolerant of corrupt entries and reports write failures", () => {
  assert.deepEqual(readStoredList("favorites", { getItem: () => "{" }), []);
  assert.deepEqual(
    readStoredList("favorites", {
      getItem: () => '["spain", null, "italy", 4]',
    }),
    ["spain", "italy"],
  );
  assert.equal(
    storeSignup("user@example.com", {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota");
      },
    }),
    "storageError",
  );
});

test("expanded atlas provides unique reachable places and searches their localized names", () => {
  assert.equal(destinations.length, 25);
  assert.ok(places.length >= 70);
  assert.equal(new Set(places.map(placeUrl)).size, places.length);
  assert.ok(places.some((place) => placeUrl(place) === "/cities/spain/girona"));
  assert.equal(
    filterDestinations({ ...emptyFilters, q: "Единбург" }, "uk")[0]?.slug,
    "united-kingdom",
  );
});

test("trip and review validation constrain submitted records", () => {
  const request = {
    destination: "spain",
    place: "girona",
    depart_on: "2027-06-02",
    travelers: "4",
    notes: "",
  };
  assert.equal(requestSchema.parse(request).travelers, 4);
  assert.ok(
    !requestSchema.safeParse({ ...request, depart_on: "2027-02-30" }).success,
  );
  assert.ok(!requestSchema.safeParse({ ...request, travelers: 13 }).success);
  const review = {
    destination: "spain",
    author: "Demo author",
    rating: 5,
    body: "Start walking the old town early.",
  };
  assert.ok(reviewSchema.safeParse(review).success);
  assert.ok(!reviewSchema.safeParse({ ...review, rating: 6 }).success);
  assert.ok(!reviewSchema.safeParse({ ...review, body: "short" }).success);
});
