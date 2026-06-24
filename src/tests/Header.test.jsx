// Tests for the Header component. Unlike the previous two files,
// this one renders actual React output and checks what shows up
// on the (virtual) screen.

import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "../components/Header";

// Header reads favourites from localStorage on every render (to show
// the little count badge next to "Favourites"), so we clear it before
// each test to start from a known, empty state.
beforeEach(() => {
  localStorage.clear();
});

// Header uses react-router's useLocation() hook internally, which
// only works inside a Router. MemoryRouter is the version made for
// tests — it tracks the "current URL" in memory instead of needing
// a real browser address bar. This helper just saves us repeating
// the same wrapper in every test below.
function renderHeader() {
  return render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  );
}

describe("Header", () => {
  test("renders the brand name", () => {
    renderHeader();
    // screen.getByText looks through the rendered output for an
    // element containing this exact text. It throws (failing the
    // test) if it can't find one — or if it finds more than one.
    expect(screen.getByText("EstateAgent")).toBeInTheDocument();
  });

  test("renders Search and Favourites nav links", () => {
    renderHeader();
    expect(screen.getByText("Search")).toBeInTheDocument();

    // Header renders BOTH a desktop nav and a (hidden via CSS) mobile
    // nav at the same time — CSS just controls which one is visible
    // on screen, but both exist in the DOM. So "Favourites" appears
    // twice. getByText would fail here ("found multiple elements"),
    // so we use getAllByText and just check at least one exists.
    expect(screen.getAllByText("Favourites").length).toBeGreaterThan(0);
  });

  test("shows a favourites count badge when favourites exist", () => {
    // Manually seed localStorage with 2 fake favourites BEFORE
    // rendering, since Header reads this on render to decide whether
    // to show the little red "2" badge next to Favourites.
    localStorage.setItem(
      "estatefind_favourites",
      JSON.stringify([{ id: "1" }, { id: "2" }])
    );
    renderHeader();

    // Same duplicate-element situation as above — the "2" badge
    // appears in both the desktop and mobile nav versions.
    expect(screen.getAllByText("2").length).toBeGreaterThan(0);
  });
});