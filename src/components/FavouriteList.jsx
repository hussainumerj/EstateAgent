// rightSide favourites panel on the Search page/ home page.
import { FaHeart, FaTimes, FaTrash } from "react-icons/fa";
import {
  addFavourite,
  removeFavourite,
  clearFavourites,
} from "../utils/favouriteStorage";
import data from "../data/properties.json";

function FavouriteList({ favourites, setFavourites }) {
  // Allow drops into this panel - prevents browser from blocking the drop
  const handleDragOver = (e) => e.preventDefault();

  // Add dropped property to favourites - triggered when user releases dragged item over this panel
  const handleDrop = (e) => {
    e.preventDefault(); // Stop browser from from blocking the drop/ stop browser from normal behaviour 
    const propertyId = e.dataTransfer.getData("propertyId"); // Get the ID we stored during drag start
    const property = data.properties.find((p) => p.id === propertyId); // Find the full property object from our data
    if (property) {
      const updated = addFavourite(favourites, property); // Add to favourites array prevents duplicates entries
      setFavourites(updated); // Update state so UI re-renders
    }
  };

  // Remove one favourite - called when user clicks the X button on a saved property
  const handleRemove = (id) => {
    const updated = removeFavourite(favourites, id); // Filter out the clicked property
    setFavourites(updated); // Update state to reflect removal
  };

  // Clear all from favourites - removes every property at once
  const handleClear = () => {
    setFavourites(clearFavourites()); // Empty the array and update state
  };

  return (
    <div
      onDragOver={handleDragOver} // Required for drop to work on this element
      onDrop={handleDrop} // Fires when user releases drag over this panel
      className="bg-white rounded-2xl shadow-sm border-2 border-dashed border-zinc-200 p-5 sticky top-4 min-h-48 transition-colors hover:border-amber-300"
      // sticky top-4 keeps panel in view while scrolling, min-h-48 ensures empty state has enough space
      // hover:border-amber-300 gives visual color that this is a drop target
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-zinc-800 flex items-center gap-2 text-base">
          <FaHeart className="text-red-400" />
          Saved
          {favourites.length > 0 && (
            <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {favourites.length} {/* Badge showing count of saved items */}
            </span>
          )}
        </h2>
        {favourites.length > 0 && (
          <button
            onClick={handleClear}
            className="text-xs text-zinc-400 hover:text-red-500 transition-colors"
          >
            Clear all {/* Text-only clear button in header */}
          </button>
        )}
      </div>

      {/* Empty state */}
      {favourites.length === 0 && (
        <div className="text-center py-8 text-zinc-300">
          <FaHeart className="text-4xl mx-auto mb-2" /> {/* Big heart icon to show this is where favourites go */}
          <p className="text-xs font-medium">Drag a card here</p>
          <p className="text-xs mt-0.5">or use the ♥ button</p> {/* additional instruction */}
        </div>
      )}

      {/* List of favourite properties */}
      <ul className="space-y-2">
        {favourites.map((item) => (
          <li
            key={item.id} // React needs unique key for list rendering
            className="flex items-center gap-3 bg-zinc-50 rounded-xl p-2.5 group"
          >
            <img
              src={item.thumbnail}
              alt={item.location}
              className="w-11 h-11 rounded-lg object-cover shrink-0" // shrink-0 prevents image from squishing
              onError={(e) => {
                e.target.src = "https://placehold.co/44x44/f4f4f0/999?text=?"; // Fallback if image thumbnail fails to load
              }}
            />
            <div className="flex-1 min-w-0"> {/* min-w-0 allows truncation to work properly */}
              <p className="text-xs font-semibold text-zinc-700 truncate">
                {item.location} {/* truncate adds ellipsis for long text */}
              </p>
              <p className="text-amber-600 text-xs font-bold">
                £{item.price.toLocaleString()} {/* toLocaleString adds commas for thousands */}
              </p>
            </div>
            <button
              onClick={() => handleRemove(item.id)} // Arrow function passes the specific item ID
              className="text-zinc-300 hover:text-red-500 transition-colors shrink-0"
              title="Remove" // Tooltip on hover
            >
              <FaTimes className="text-xs" /> {/* X icon for removing individual item */}
            </button>
          </li>
        ))}
      </ul>

      {/* Bottom "Remove All" button - appears only when there are favourites */}
      {favourites.length > 0 && (
        <button
          onClick={handleClear}
          className="w-full mt-4 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-500 text-sm font-semibold py-2 rounded-lg transition-colors"
        >
          <FaTrash className="text-xs" /> Remove All {/* Visual button with trash icon */}
        </button>
      )}
    </div>
  );
}

export default FavouriteList;