import test from "node:test";
import assert from "node:assert/strict";
import { demoOffers } from "../src/features/flightOffers.ts";
import { facts } from "../src/features/guideFacts.ts";
import {
  destinationUrl,
  filterDestinations,
  readFilters,
} from "../src/travel.ts";
test("a shared catalog search retains trip details and applies the daily budget", () => {
  const query = "budget=75&date=2027-04-27&travelers=2";
  const filters = readFilters(query);
  assert.deepEqual(readFilters(destinationUrl(filters).split("?")[1]), filters);
  const results = filterDestinations(filters, "en");
  assert.ok(results.length);
  assert.ok(results.every((r) => facts(r.slug).rate <= 75));
});
test("flight estimates account for the party and trip type", () => {
  const query = {
    origin: "BCN",
    arrival: "FCO",
    depart: "2027-04-27",
    back: "",
    travelers: 1,
    cabin: "Economy",
  };
  const [single] = demoOffers(query);
  assert.ok(single.total > 0);
  assert.ok(demoOffers({ ...query, travelers: 2 })[0].total > single.total);
  assert.ok(
    demoOffers({ ...query, back: "2027-05-02" })[0].total > single.total,
  );
  assert.deepEqual(demoOffers({ ...query, arrival: "BCN" }), []);
});
