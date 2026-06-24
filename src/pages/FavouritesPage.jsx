
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaTimes, FaTrash, FaBed, FaMapMarkerAlt } from "react-icons/fa";
import Header from "../components/Header";
import { loadFavourites, removeFavourite, clearFavourites } from "../utils/favouriteStorage";
import Footer from "../components/Footer";

function FavouritesPage() {
  // Load favourites from localStorage when page loads
  const [favourites, setFavourites] = useState(loadFavourites());

  // Remove a single property from favourites
  const handleRemove = (id) => {
    const updated = removeFavourite(favourites, id); // filters out the property
    setFavourites(updated); // update state to re-render
  };

  // Remove all properties from favourites
  const handleClear = () => {
    setFavourites(clearFavourites()); // empty the array in localStorage and state
  };

  return (
    <div 
      style={{ backgroundColor: "#f8f7f4" }} // warm off-white background
      className="min-h-screen flex flex-col" // flex column ensures footer stays at bottom
    >
      <Header /> {/* site header with navigation */}

      {/* Page header - dark section with title and count */}
      <div className="bg-zinc-900 text-white py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-1">
            Your Collection {/* subtle label above title */}
          </p>
          <h1 className="text-3xl font-bold flex items-center gap-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            <FaHeart className="text-red-400" /> Saved Properties {/* heart icon in red */}
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            {favourites.length} {favourites.length === 1 ? "property" : "properties"} saved {/* plural handling */}
          </p>
        </div>
      </div>
      {/* Gold accent line under header */}
      <div className="h-0.5 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />

      {/* Main content — flex-1 pushes footer down on empty pages */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1">

        {/* Empty state - shown when no favourites saved */}
        {favourites.length === 0 && (
          <div className="flex flex-col items-center justify-center py-28 text-zinc-300">
            <FaHeart className="text-6xl mb-4" /> {/* large heart icon */}
            <p className="text-xl font-semibold text-zinc-500">No saved properties yet</p>
            <p className="text-sm mt-1 text-zinc-400">Use the ♥ button on any property to save it here</p>
            {/* Link back to search page to browse properties */}
            <Link
              to="/"
              className="mt-6 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold px-6 py-2.5 rounded-lg text-sm transition-colors"
            >
              Browse Properties
            </Link>
          </div>
        )}

        {/* Clear all button - only shown when there are favourites */}
        {favourites.length > 0 && (
          <div className="flex justify-between items-center mb-6">
            <p className="text-zinc-500 text-sm font-medium">
              <span className="text-zinc-900 font-bold">{favourites.length}</span> saved
            </p>
            <button
              onClick={handleClear}
              className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-500 text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              <FaTrash className="text-xs" /> Clear All {/* trash icon with text */}
            </button>
          </div>
        )}

        {/* Favourites grid - responsive: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {favourites.map((property) => (
            <div key={property.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-100 hover:shadow-lg transition-shadow">
              {/* Image section with remove button overlay */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={property.thumbnail}
                  alt={property.location}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = "https://placehold.co/600x400/f4f4f0/999?text=No+Image"; }} // fallback
                />
                {/* Quick remove button on image - X icon */}
                <button
                  onClick={() => handleRemove(property.id)}
                  className="absolute top-3 right-3 bg-white/90 hover:bg-red-500 hover:text-white text-zinc-500 p-1.5 rounded-full transition-colors"
                  title="Remove from favourites" // tooltip
                >
                  <FaTimes className="text-xs" />
                </button>
              </div>

              {/* Card body with property details */}
              <div className="p-4">
                {/* Price in serif font for premium feel */}
                <p className="text-xl font-bold text-zinc-900" style={{ fontFamily: 'Playfair Display, serif' }}>
                  £{property.price.toLocaleString()} {/* formatted with commas */}
                </p>
                {/* Location with map marker icon */}
                <p className="flex items-center gap-1.5 text-zinc-500 text-sm mt-1">
                  <FaMapMarkerAlt className="text-amber-500 shrink-0 text-xs" />
                  {property.location}
                </p>
                {/* Bedrooms and property type */}
                <p className="flex items-center gap-1.5 text-zinc-500 text-sm mt-1">
                  <FaBed className="text-amber-500 text-xs" />
                  {property.bedrooms} Bedrooms · {property.type}
                </p>

                {/* Action buttons - View Details and Remove */}
                <div className="flex items-center gap-2 mt-4">
                  <Link
                    to={`/property/${property.id}`}
                    className="flex-1 text-center bg-zinc-900 hover:bg-zinc-700 text-white text-sm font-semibold py-2 rounded-lg transition-colors"
                  >
                    View Details {/* navigates to property detail page */}
                  </Link>
                  <button
                    onClick={() => handleRemove(property.id)}
                    className="bg-red-50 hover:bg-red-100 text-red-500 p-2 rounded-lg transition-colors"
                    title="Remove" // tooltip
                  >
                    <FaTrash className="text-xs" /> {/* trash icon for removal */}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer — automatically pushed to bottom by flex-1 */}
      <Footer />
    </div>
  );
}

export default FavouritesPage; 