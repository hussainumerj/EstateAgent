import { Link } from "react-router-dom";
import { FaHeart, FaBed, FaMapMarkerAlt } from "react-icons/fa";
import { addFavourite } from "../utils/favouriteStorage";

function PropertyCard({ property, favourites, setFavourites }) {

  // Check if this property is already saved - prevents duplicate favourites
  const isFavourited = favourites.some((f) => f.id === property.id);

  // Heart button click — add to favourites (no duplicates allowed)
  const handleFavourite = () => {
    if (!isFavourited) {
      const updated = addFavourite(favourites, property);
      setFavourites(updated); // update state to trigger re-render
    }
  };

  // Drag start — tell FavouriteList which property is being dragged
  const handleDragStart = (e) => {
    e.dataTransfer.setData("propertyId", property.id); // pass property ID through drag event
  };

  // Type badge colour - different colours for House vs Apartment
  const badge =
    property.type === "House"
      ? "bg-emerald-100 text-emerald-700" // green for houses
      : "bg-violet-100 text-violet-700"; // purple for apartments

  return (
    <div
      draggable // makes this card draggable
      onDragStart={handleDragStart} // fires when user starts dragging
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-zinc-100 group"
    >
      {/* Image section with hover zoom effect */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={property.thumbnail}
          alt={property.location}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" // zoom on hover
          onError={(e) => {
            e.target.src = "https://placehold.co/600x400/f4f4f0/999?text=No+Image"; // fallback if image fails
          }}
        />
        {/* Type badge - top left corner */}
        <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${badge}`}>
          {property.type} {/* House or Apartment */}
        </span>
        {/* Tenure badge - top right corner */}
        <span className="absolute top-3 right-3 text-xs font-semibold bg-white/90 text-zinc-600 px-2.5 py-1 rounded-full">
          {property.tenure} {/* Freehold or Leasehold */}
        </span>
      </div>

      {/* Card body - contains all property details */}
      <div className="p-5">
        {/* Price - uses serif font for premium feel */}
        <p className="text-2xl font-bold text-zinc-900" style={{ fontFamily: 'Playfair Display, serif' }}>
          £{property.price.toLocaleString()} {/* toLocaleString adds commas for thousands */}
        </p>

        {/* Location with map marker icon */}
        <p className="flex items-center gap-1.5 text-zinc-500 text-sm mt-1.5">
          <FaMapMarkerAlt className="text-amber-500 shrink-0" /> {/* shrink-0 prevents icon from squishing */}
          {property.location}
        </p>

        {/* Bedrooms with bed icon */}
        <p className="flex items-center gap-1.5 text-zinc-600 text-sm mt-2">
          <FaBed className="text-amber-500" />
          {property.bedrooms} {property.bedrooms === 1 ? "Bedroom" : "Bedrooms"} {/* plural handling */}
        </p>

        {/* Description - limited to 2 lines with ellipsis */}
        <p className="text-zinc-400 text-sm mt-3 line-clamp-2 leading-relaxed">
          {property.description} {/* line-clamp-2 cuts off after 2 lines */}
        </p>

        {/* Listing date */}
        <p className="text-xs text-zinc-300 mt-2">
          Listed: {property.added.day} {property.added.month} {property.added.year}
        </p>

        {/* Action buttons - View Details and Favourite heart */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-100">
          <Link
            to={`/property/${property.id}`} // navigates to property detail page
            className="bg-zinc-900 hover:bg-zinc-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            View Details
          </Link>

          <button
            onClick={handleFavourite}
            title={isFavourited ? "Already saved" : "Save to favourites"} // tooltip changes based on state
            className={`p-2.5 rounded-lg transition-all ${
              isFavourited
                ? "bg-red-500 text-white" // filled red heart when favourited
                : "bg-zinc-100 text-zinc-400 hover:bg-red-500 hover:text-white" // empty heart on hover turns red
            }`}
          >
            <FaHeart />
          </button>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;