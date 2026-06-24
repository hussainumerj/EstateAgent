
//  filters the properties array based on user search criteria.
// Called from SearchPage whenever the user submits the form.

/**
 * Convert a month name string (e.g. "January") to a Date object
 * using the day and year stored in the property's `added` field.
 */
function propertyDate(added) {
  const months = {
    January: 0, February: 1, March: 2, April: 3,
    May: 4, June: 5, July: 6, August: 7,
    September: 8, October: 9, November: 10, December: 11,
  };
  return new Date(added.year, months[added.month], added.day); // creates Date from year, month index, day
}

/**
 * Main filter function.
 * @param {Array}  properties  - full list from properties.json
 * @param {Object} criteria    - form values from SearchForm
 * @returns {Array} filtered list
 */
export function filterProperties(properties, criteria) {
  // Destructure all filter criteria for easier access
  const {
    type,
    minPrice,
    maxPrice,
    minBedrooms,
    maxBedrooms,
    dateAfter,
    dateBefore,
    postcode,
  } = criteria;

  return properties.filter((p) => { // filter returns only properties that pass all conditions
    // --- Property type filter (house / flat / any) ---
    if (type && type !== "any") { // only filter if type is selected and not "any"
      if (p.type.toLowerCase() !== type.toLowerCase()) return false; // case-insensitive comparison
    }

    // --- Price range filter ---
    if (minPrice !== "" && minPrice !== null) { // only apply if value is provided
      if (p.price < Number(minPrice)) return false; // price must be greater than or equal to min
    }
    if (maxPrice !== "" && maxPrice !== null) {
      if (p.price > Number(maxPrice)) return false; // price must be less than or equal to max
    }

    // --- Bedroom range filter ---
    if (minBedrooms !== "" && minBedrooms !== null) {
      if (p.bedrooms < Number(minBedrooms)) return false; // bedrooms must be at least min
    }
    if (maxBedrooms !== "" && maxBedrooms !== null) {
      if (p.bedrooms > Number(maxBedrooms)) return false; // bedrooms must be at most max
    }

    // --- Date added filter ---
    const pDate = propertyDate(p.added); // convert property's added date to Date object
    if (dateAfter) { // only apply if dateAfter is selected
      if (pDate < new Date(dateAfter)) return false; // property must be added after this date
    }
    if (dateBefore) {
      if (pDate > new Date(dateBefore)) return false; // property must be added before this date
    }

    // --- Postcode area filter (first part only, e.g. "BR1", "NW1") ---
    if (postcode && postcode.trim() !== "") { // only apply if postcode is provided and not empty
      const area = postcode.trim().toUpperCase(); // normalize to uppercase
      // Extract the postcode area from the location string using regex
      const match = p.location.match(/([A-Z]{1,2}\d{1,2})/i); // matches pattern like BR1, NW1, etc.
      if (!match) return false; // if no postcode area found, exclude property
      if (match[1].toUpperCase() !== area) return false; // compare with user's search
    }

    return true; // property passed all filters
  });
}