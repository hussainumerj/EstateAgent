// Test functions from favouriteStorage.js

import {
  loadFavourites,
  saveFavourites,
  addFavourite,
  removeFavourite,
  clearFavourites,
} from "../utils/favouriteStorage";

// Sample property used in tests
const propA = {
  id: "1",
  location: "BR1 1AA",
  price: 500000,
};

// Clear localStorage before every test
beforeEach(() => {
  localStorage.clear();
});

describe("favouriteStorage", () => {
  test("loadFavourites returns [] when nothing stored", () => {
    // Should return an empty array
    expect(loadFavourites()).toEqual([]);
  });

  test("addFavourite adds and saves a property", () => {
    // Add a property
    const result = addFavourite([], propA);

    // Check returned array
    expect(result).toEqual([propA]);

    // Check localStorage
    expect(loadFavourites()).toEqual([propA]);
  });

  test("addFavourite doesn't add duplicates", () => {
    // Property already exists
    expect(addFavourite([propA], propA)).toEqual([propA]);
  });

  test("removeFavourite removes property by id", () => {
    // Remove property with id "1"
    expect(removeFavourite([propA], "1")).toEqual([]);
  });
});