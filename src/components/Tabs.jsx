// Three-tab panel for the property page:
//   Tab 1: Long description
//   Tab 2: Floor plan image
//   Tab 3: Embedded Google Map

import { useState } from "react";
import { FaAlignLeft, FaVectorSquare, FaMapMarkedAlt } from "react-icons/fa";

// Tab configuration - defines all three tabs with their icons and labels
const TABS = [
  { id: "description", label: "Description", icon: <FaAlignLeft /> },
  { id: "floorplan",   label: "Floor Plan",  icon: <FaVectorSquare /> },
  { id: "map",         label: "Location Map",icon: <FaMapMarkedAlt /> },
];

function Tabs({ description, floorPlan, location }) {
  // Tracks which tab is currently active - starts with description
  const [active, setActive] = useState("description");

  // Build Google Maps embed URL using the location string
  const mapSrc = `https://maps.google.com/maps?q=${location}&z=15&output=embed`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
      {/* Tab bar - horizontal row of clickable tabs */}
      <div className="flex border-b border-zinc-100">
        {TABS.map((tab) => (
          <button
            key={tab.id} // unique key for each tab
            onClick={() => setActive(tab.id)} // switch to clicked tab
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-semibold transition-colors ${
              active === tab.id
                ? "text-amber-600 border-b-2 border-amber-500 bg-amber-50" // active tab: amber color with bottom border
                : "text-zinc-400 hover:text-zinc-700 hover:bg-zinc-50" // inactive: grey with hover effect
            }`}
          >
            <span className="text-xs">{tab.icon}</span> {/* icon before label */}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content - shows different content based on active tab */}
      <div className="p-6">
        {/* Description tab - shows full property description */}
        {active === "description" && (
          <div>
            <h3 className="text-lg font-bold text-zinc-800 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              About This Property
            </h3>
            <p className="text-zinc-600 leading-relaxed">{description}</p> {/* relaxed line-height for readability */}
          </div>
        )}

        {/* Floor Plan tab - displays floor plan image */}
        {active === "floorplan" && (
          <div>
            <h3 className="text-lg font-bold text-zinc-800 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              Floor Plan
            </h3>
            <img
              src={floorPlan}
              alt="Floor plan" // accessibility - describes image for screen readers
              className="w-full max-h-96 object-contain rounded-xl bg-zinc-50" // object-contain prevents cropping
              onError={(e) => { e.target.src = "https://placehold.co/800x500/f4f4f0/999?text=Floor+Plan+Not+Available"; }} // fallback if image missing
            />
          </div>
        )}

        {/* Map tab - embedded Google Maps iframe */}
        {active === "map" && (
          <div>
            <h3 className="text-lg font-bold text-zinc-800 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              {location} {/* shows property location as heading */}
            </h3>
            <iframe
              title="Property map" // accessible title for iframe
              src={mapSrc} // dynamically generated Google Maps URL
              width="100%"
              height="380"
              className="rounded-xl border-0" // border-0 removes default iframe border
              loading="lazy" // lazy loads map for better performance
              referrerPolicy="no-referrer-when-downgrade" // security/privacy policy for iframe
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Tabs; 