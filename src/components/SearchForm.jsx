
import { useState } from "react";
import { FaSearch, FaUndo } from "react-icons/fa";
import { filterProperties } from "../utils/filterProperties";
import data from "../data/properties.json";

import { DropdownList } from "react-widgets";
import "react-widgets/styles.css";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import TextField from "@mui/material/TextField";

// Default search criteria - all filters start empty/any
const DEFAULT = {
  type: "any",
  minPrice: "",
  maxPrice: "",
  minBedrooms: "",
  maxBedrooms: "",
  dateAfter: null,
  dateBefore: null,
  postcode: "",
};

function SearchForm({ setProperties }) {
  // State stores all current filter values
  const [criteria, setCriteria] = useState(DEFAULT);

  // Update normal input fields (text/number inputs)
  const handleChange = (e) => {
    setCriteria({
      ...criteria, // spread existing criteria to keep other values
      [e.target.name]: e.target.value, // update the specific field that changed
    });
  };

  // Update widget values (dropdowns, date pickers)
  const handleWidgetChange = (name, value) => {
    setCriteria({
      ...criteria,
      [name]: value,
    });
  };

  // Search properties - filters the data based on current criteria
  const handleSearch = (e) => {
    e.preventDefault(); // prevents page refresh

    const results = filterProperties(
      data.properties, // all properties from JSON
      criteria // current filter values
    );

    setProperties(results); // update parent component with filtered results
  };

  // Reset form - clears all filters and shows all properties
  const handleReset = () => {
    setCriteria(DEFAULT); // reset to default empty values
    setProperties(data.properties); // show all properties
  };

  // Reusable label styling for consistency
  const labelClass =
    "text-xs font-semibold text-zinc-500 uppercase tracking-wider";

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 overflow-visible">
      {/* Header section with dark background */}
      <div className="bg-zinc-900 px-6 py-4 rounded-t-2xl">
        <h2 className="text-white text-lg font-semibold flex items-center gap-2">
          <FaSearch className="text-amber-400" /> {/* amber search icon */}
          Search Properties
        </h2>

        <p className="text-zinc-400 text-xs mt-1">
          Combine any filters - leave blank to ignore {/* user guidance */}
        </p>
      </div>

      <form
        onSubmit={handleSearch} // triggers search when form submitted
        className="p-6"
      >
        {/* Responsive grid - 1 col mobile, 2 cols tablet, 4 cols large screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Property Type - dropdown with any, House, Flat */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              Property Type
            </label>

            <DropdownList
              data={["any", "House", "Flat"]} // options to choose from
              value={criteria.type} // currently selected value
              onChange={(value) =>
                handleWidgetChange("type", value) // update when changed
              }
            />
          </div>

          {/* Postcode Area - text input for partial postcode match */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              Postcode Area
            </label>

            <TextField
              name="postcode"
              value={criteria.postcode}
              onChange={handleChange} // updates as user types
              placeholder="BR1, NW1"
              size="small" // compact MUI style
              fullWidth // takes full width of container
            />
          </div>

          {/* Min Price - number input with step 10,000 */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              Min Price (£)
            </label>

            <TextField
              type="number"
              value={criteria.minPrice}
              onChange={(e) =>
                handleWidgetChange(
                  "minPrice",
                  e.target.value
                )
              }
              inputProps={{
                min: 0, // prevents negative values
                step: 10000, // increments by £10,000
              }}
              placeholder="200000"
              size="small"
              fullWidth
            />
          </div>

          {/* Max Price - number input with step 10,000 */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              Max Price (£)
            </label>

            <TextField
              type="number"
              value={criteria.maxPrice}
              onChange={(e) =>
                handleWidgetChange(
                  "maxPrice",
                  e.target.value
                )
              }
              inputProps={{
                min: 0,
                step: 10000,
              }}
              placeholder="900000"
              size="small"
              fullWidth
            />
          </div>

          {/* Min Bedrooms - dropdown with blank, 1-5 */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              Min Bedrooms
            </label>

            <DropdownList
              data={["", 1, 2, 3, 4, 5]} // blank means no minimum
              value={criteria.minBedrooms}
              onChange={(value) =>
                handleWidgetChange(
                  "minBedrooms",
                  value
                )
              }
            />
          </div>

          {/* Max Bedrooms - dropdown with blank, 1-5 */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              Max Bedrooms
            </label>

            <DropdownList
              data={["", 1, 2, 3, 4, 5]} // blank means no maximum
              value={criteria.maxBedrooms}
              onChange={(value) =>
                handleWidgetChange(
                  "maxBedrooms",
                  value
                )
              }
            />
          </div>

          {/* Date After - date picker for properties added after this date */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              Added After
            </label>

            <DatePicker
              selected={criteria.dateAfter} // currently selected date
              onChange={(date) =>
                handleWidgetChange(
                  "dateAfter",
                  date
                )
              }
              dateFormat="dd/MM/yyyy" // UK date format
              placeholderText="Select date"
              className="w-full border border-zinc-300 rounded-md p-2"
            />
          </div>

          {/* Date Before - date picker for properties added before this date */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              Added Before
            </label>

            <DatePicker
              selected={criteria.dateBefore}
              onChange={(date) =>
                handleWidgetChange(
                  "dateBefore",
                  date
                )
              }
              dateFormat="dd/MM/yyyy"
              placeholderText="Select date"
              className="w-full border border-zinc-300 rounded-md p-2"
            />
          </div>
        </div>

        {/* Action buttons - Search and Reset */}
        <div className="flex gap-3 mt-6">
          <button
            type="submit" // triggers form submission and search
            className="bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold px-6 py-3 rounded-lg flex items-center gap-2"
          >
            <FaSearch />
            Search
          </button>

          <button
            type="button" // prevents form submission
            onClick={handleReset} // clears all filters
            className="bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold px-6 py-3 rounded-lg flex items-center gap-2"
          >
            <FaUndo />
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

export default SearchForm; 