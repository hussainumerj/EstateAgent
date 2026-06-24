// Tests for the SearchForm component — checking that submitting the
// form actually calls setProperties with the right filtered results,
// and that the Reset button restores the full list.
//
// SearchForm owns its OWN internal state (the form field values) and
// only talks to the rest of the app through the setProperties prop
// it's given. So instead of checking what's "on screen" after a
// search, we check that setProperties was CALLED with the correct
// array — that's the real contract this component has to honour.

import { render, screen, fireEvent } from "@testing-library/react";
import SearchForm from "../components/SearchForm";
import data from "../data/properties.json";
import { filterProperties } from "../utils/filterProperties";

describe("SearchForm", () => {
  test("submitting with a postcode filter calls setProperties with the filtered list", () => {
    // jest.fn() creates a "mock function" — a fake function that does
    // nothing on its own, but remembers every time it was called and
    // with what arguments. We pass it in as the setProperties prop so
    // we can later check what SearchForm tried to do with it.
    const setProperties = jest.fn();
    render(<SearchForm setProperties={setProperties} />);

    // Type "BR1" into the postcode field. We find it by its
    // placeholder text since the MUI TextField doesn't have a
    // matching <label htmlFor> we could query by instead.
    fireEvent.change(screen.getByPlaceholderText("BR1, NW1"), { target: { value: "BR1" } });

    // Click the Search button to submit the form.
    fireEvent.click(screen.getByRole("button", { name: /search/i }));

    // Work out what the CORRECT filtered result should be, using the
    // real filterProperties function and the real properties.json —
    // i.e. the same way SearchForm itself calculates it internally.
    const expected = filterProperties(data.properties, {
      type: "any",
      minPrice: "",
      maxPrice: "",
      minBedrooms: "",
      maxBedrooms: "",
      dateAfter: null,
      dateBefore: null,
      postcode: "BR1",
    });

    // Check that setProperties was called with exactly that result.
    expect(setProperties).toHaveBeenCalledWith(expected);
  });

  test("clicking reset restores the full, unfiltered property list", () => {
    const setProperties = jest.fn();
    render(<SearchForm setProperties={setProperties} />);

    // No typing this time — just click Reset directly.
    fireEvent.click(screen.getByRole("button", { name: /reset/i }));

    // Reset should hand back ALL properties, completely unfiltered —
    // i.e. setProperties gets called with the raw data array as-is.
    expect(setProperties).toHaveBeenCalledWith(data.properties);
  });
});