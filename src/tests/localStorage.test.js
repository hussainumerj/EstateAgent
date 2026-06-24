// This file tests the favourite button on PropertyPage, end-to-end —
// clicking the button in a rendered component, then checking that the
// CORRECT data actually lands in localStorage. This is an integration
// test: it doesn't test favouriteStorage.js in isolation (that's what
// favouriteStorage.test.js already does) — it tests that PropertyPage
// is wiring everything together correctly.

import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import PropertyPage from "../pages/PropertyPage";
import { loadFavourites } from "../utils/favouriteStorage";

// PropertyPage reads the property id from the URL using useParams(),
// e.g. /property/prop1 → id = "prop1". To simulate that in a test, we
// need an actual <Route> definition matching "/property/:id" inside a
// MemoryRouter that starts on a specific fake URL (initialEntries).
function renderPropertyPage(id) {
  return render(
    <MemoryRouter initialEntries={[`/property/${id}`]}>
      <Routes>
        <Route path="/property/:id" element={<PropertyPage />} />
      </Routes>
    </MemoryRouter>
  );
}

// Reset localStorage before every test so favourites from one test
// can't leak into the next one.
beforeEach(() => {
  localStorage.clear();
});

describe("PropertyPage favourite button (localStorage persistence)", () => {
  test("clicking 'Save to Favourites' writes the property to localStorage", () => {
    // "prop1" is a real id that exists in properties.json.
    renderPropertyPage("prop1");

    // Find the button by its accessible name (the visible text inside
    // it). Before any click, it should read "Save to Favourites".
    fireEvent.click(screen.getByRole("button", { name: /save to favourites/i }));

    // After the click, prop1 should now actually be saved in
    // localStorage — not just show as "saved" visually.
    expect(loadFavourites().some((f) => f.id === "prop1")).toBe(true);

    // The button's label should also have flipped to reflect the
    // new state, confirming the UI and the data agree with each other.
    expect(screen.getByRole("button", { name: /saved to favourites/i })).toBeInTheDocument();
  });

  test("clicking an already-favourited property removes it from localStorage", () => {
    renderPropertyPage("prop1");

    // Click once to add it...
    fireEvent.click(screen.getByRole("button", { name: /save to favourites/i }));
    // ...then click the SAME button again. Its name has now changed
    // to "Saved to Favourites", so we have to query for that new text
    // to find it a second time.
    fireEvent.click(screen.getByRole("button", { name: /saved to favourites/i }));

    // It should be gone from localStorage after the second click.
    expect(loadFavourites().some((f) => f.id === "prop1")).toBe(false);
  });

  test("favourite state loaded from localStorage persists across a fresh render", () => {
    // Save the property by clicking the button on a first render.
    renderPropertyPage("prop1");
    fireEvent.click(screen.getByRole("button", { name: /save to favourites/i }));

    // Render PropertyPage again from scratch — like a real page
    // refresh or navigating back to it later. PropertyPage should
    // read the favourite status from localStorage on mount and show
    // the "Saved" state immediately, without us clicking anything.
    renderPropertyPage("prop1");
    expect(screen.getAllByRole("button", { name: /saved to favourites/i }).length).toBeGreaterThan(0);
  });
});