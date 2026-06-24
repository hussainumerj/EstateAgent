import PropertyCard from "./PropertyCard";
import { FaHome } from "react-icons/fa";

function PropertyList({ properties, favourites, setFavourites }) {
  return (
    <div>
      {/* Result count - shows how many properties match current filters */}
      <p className="text-zinc-500 text-sm mb-4 font-medium">
        <span className="text-zinc-900 font-bold text-lg">{properties.length}</span>{" "}
        {properties.length === 1 ? "property" : "properties"} found {/* plural handling */}
      </p>

      {/* Empty state - shown when no properties match search/filters */}
      {properties.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-300">
          <FaHome className="text-6xl mb-4" /> {/* big home icon to indicate no results */}
          <p className="text-lg font-semibold text-zinc-500">No properties match your search</p>
          <p className="text-sm mt-1">Try adjusting or resetting your filters</p> {/* helpful suggestion */}
        </div>
      )}

      {/* Grid — 1 column on mobile, 2 columns on tablet and larger */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-8">
        {properties.map((property) => (
          <PropertyCard
            key={property.id} // unique key required for React list rendering
            property={property} // pass property data to each card
            favourites={favourites} // pass favourites state for heart button
            setFavourites={setFavourites} // pass setter so card can update favourites
          />
        ))}
      </div>
    </div>
  );
}

export default PropertyList;