
// Root router — defines all page routes.
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SearchPage from "./pages/SearchPage";
import PropertyPage from "./pages/PropertyPage";
import FavouritesPage from "./pages/FavouritesPage";

function App() {
  return (
    <BrowserRouter> {/* Enables client-side routing for the entire app */}
      <Routes> {/* Defines all available routes */}
        {/* Home — search + results - shows when user visits / */}
        <Route path="/" element={<SearchPage />} />

        {/* Individual property detail - :id is a dynamic parameter */}
        <Route path="/property/:id" element={<PropertyPage />} />

        {/* Saved favourites list - shows when user visits /favourites */}
        <Route path="/favourites" element={<FavouritesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App; 