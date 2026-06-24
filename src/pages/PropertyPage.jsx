// src/pages/PropertyPage.jsx
// Full property detail page.
// Favourite button reads/writes localStorage directly — no props needed.
// Gallery + Tabs (description, floor plan, map) are rendered here.

import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { FaArrowLeft, FaBed, FaTag, FaCalendarAlt, FaHeart, FaMapMarkerAlt } from "react-icons/fa";
import data from "../data/properties.json";
import Header from "../components/Header";
import Gallery from "../components/Gallery";
import Tabs from "../components/Tabs";
import Footer from "../components/Footer";
import { loadFavourites, addFavourite, removeFavourite } from "../utils/favouriteStorage";

function PropertyPage() {
  // Get property ID from URL parameter (e.g., /property/123)
  const { id } = useParams();
  // Find the property with matching ID in our data
  const property = data.properties.find((p) => p.id === id);

  // Load favourites from localStorage — check if this property is already saved
  const [favourites, setFavourites] = useState(loadFavourites());
  const isFavourited = favourites.some((f) => f.id === id); // true if already saved

  // Toggle favourite — adds or removes from localStorage
  const handleFavourite = () => {
    if (isFavourited) {
      const updated = removeFavourite(favourites, id); // remove if already saved
      setFavourites(updated);
    } else {
      const updated = addFavourite(favourites, property); // add if not saved
      setFavourites(updated);
    }
  };

  // Property not found - show 404-style message
  if (!property) {
    return (
      <div style={{ backgroundColor: "#f8f7f4" }} className="min-h-screen">
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <p className="text-2xl font-bold text-zinc-700">Property not found.</p>
          <Link to="/" className="text-amber-600 underline mt-4 inline-block font-medium">
            ← Back to search
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#f8f7f4" }} className="min-h-screen">
      <Header /> {/* site header with navigation */}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

        {/* Back link - returns to search results */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 text-sm font-medium mb-6 transition-colors"
        >
          <FaArrowLeft className="text-xs" /> Back to Results
        </Link>

        {/* Title row - property price, type, location, and favourite button */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-amber-600 text-xs font-semibold uppercase tracking-widest mb-1">
              {property.type} · {property.tenure} {/* type and tenure as subtitle */}
            </p>
            <h1 className="text-4xl font-bold text-zinc-900" style={{ fontFamily: 'Playfair Display, serif' }}>
              £{property.price.toLocaleString()} {/* formatted price with commas */}
            </h1>
            <p className="flex items-center gap-1.5 text-zinc-500 mt-1.5 text-sm">
              <FaMapMarkerAlt className="text-amber-500" /> {/* location icon */}
              {property.location}
            </p>
          </div>

          {/* ── FAVOURITE BUTTON — saves to localStorage ── */}
          <button
            onClick={handleFavourite}
            className={`flex items-center gap-2 font-semibold px-5 py-2.5 rounded-xl transition-all border text-sm ${
              isFavourited
                ? "bg-red-500 border-red-500 text-white" // filled red if favourited
                : "bg-white border-zinc-200 text-zinc-600 hover:border-red-400 hover:text-red-500" // empty with hover effect
            }`}
          >
            <FaHeart />
            {isFavourited ? "Saved to Favourites" : "Save to Favourites"} {/* dynamic button text */}
          </button>
        </div>

        {/* Gallery - shows property images with thumbnail strip */}
        <Gallery images={property.images} />

        {/* Key stats - 4 info cards: bedrooms, type, tenure, listing date */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          {[
            { icon: <FaBed />,         label: "Bedrooms", value: property.bedrooms },
            { icon: <FaTag />,         label: "Type",     value: property.type },
            { icon: <FaTag />,         label: "Tenure",   value: property.tenure },
            { icon: <FaCalendarAlt />, label: "Listed",   value: `${property.added.day} ${property.added.month} ${property.added.year}` },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl p-4 text-center shadow-sm border border-zinc-100">
              <div className="text-amber-500 text-lg flex justify-center mb-1">{s.icon}</div> {/* icon */}
              <p className="text-zinc-400 text-xs uppercase tracking-wider">{s.label}</p> {/* label */}
              <p className="text-zinc-900 font-bold mt-0.5 text-sm">{s.value}</p> {/* value */}
            </div>
          ))}
        </div>

        {/* Tabs - description, floor plan, and map */}
        <div className="mt-6">
          <Tabs
            description={property.long_description || property.description} // use long_description if available
            floorPlan={property.floorPlan}
            location={property.location}
          />
        </div>
      </div>

      <Footer /> 
    </div>
  );
}

export default PropertyPage;