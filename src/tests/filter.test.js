// Tests for the filterProperties() utility — the pure function that
// powers the search form. No rendering, no DOM, no localStorage:
// just call the function with sample data and check what comes back.

import { filterProperties } from "../utils/filterProperties";

// A tiny fake dataset, separate from properties.json. Using our own
// small sample (instead of the real 20+ property dataset) makes each
// test's expected result easy to reason about and keeps tests fast
// and independent of the real data ever changing.
const sample = [
  {
    id: "1",
    type: "House",
    price: 500000,
    bedrooms: 3,
    added: { day: 10, month: "January", year: 2024 },
    location: "BR1 1AA",
  },
  {
    id: "2",
    type: "Flat",
    price: 250000,
    bedrooms: 1,
    added: { day: 5, month: "June", year: 2024 },
    location: "NW1 2BB",
  },
];

describe("filterProperties", () => {
  test("returns all properties when criteria is empty", () => {
    // An empty criteria object {} means "no filters applied" —
    // every property should be returned, so length should be 2.
    expect(filterProperties(sample, {})).toHaveLength(2);
  });

  test("filters by property type", () => {
    // Lowercase "flat" on purpose — filterProperties should be
    // case-insensitive when comparing against "Flat" in the data.
    // Only sample[1] (the Flat) should be returned.
    expect(filterProperties(sample, { type: "flat" })).toEqual([sample[1]]);
  });

  test("filters by minimum price", () => {
    // sample[1] costs 250000, which is below the 300000 minimum,
    // so it should be excluded — only sample[0] (500000) remains.
    expect(filterProperties(sample, { minPrice: "300000" })).toEqual([sample[0]]);
  });

  test("filters by postcode area", () => {
    // "nw1" should match sample[1]'s location "NW1 2BB" — again,
    // case-insensitive, and it only needs to match the area code
    // (the part before the space), not the whole postcode.
    expect(filterProperties(sample, { postcode: "nw1" })).toEqual([sample[1]]);
  });

  test("returns empty array when nothing matches", () => {
    // sample[0] is a House (matches type) but costs 500000, which
    // is above the 100000 maxPrice — so NO property satisfies both
    // conditions at once, and the result should be an empty array.
    expect(filterProperties(sample, { type: "house", maxPrice: "100000" })).toEqual([]);
  });
});