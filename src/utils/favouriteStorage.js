
const KEY = "estatefind_favourites"; // localStorage key - unique to this app

/** Load favourites array from localStorage. Returns [] if nothing saved. */
export function loadFavourites() {
  try {
    const stored = localStorage.getItem(KEY); // get data from localStorage
    return stored ? JSON.parse(stored) : []; // parse JSON or return empty array
  } catch {
    return []; // if localStorage fails (e.g., privacy mode), return empty array
  }
}

/** Save the full favourites array to localStorage. */
export function saveFavourites(favourites) {
  try {
    localStorage.setItem(KEY, JSON.stringify(favourites)); // convert array to JSON string and save
  } catch {
    // localStorage unavailable — fail silently (e.g., in incognito mode)
  }
}

/** Add a property if not already present. Returns the new array. */
export function addFavourite(favourites, property) {
  const exists = favourites.some((f) => f.id === property.id); // check if already saved
  if (exists) return favourites; // don't add duplicates
  const updated = [...favourites, property]; // create new array with property added
  saveFavourites(updated); // persist to localStorage
  return updated; // return new array for state update
}

/** Remove a property by id. Returns the new array. */
export function removeFavourite(favourites, id) {
  const updated = favourites.filter((f) => f.id !== id); // keep all except the one to remove
  saveFavourites(updated); // persist to localStorage
  return updated; // return new array for state update
}

/** Clear all favourites. */
export function clearFavourites() {
  saveFavourites([]); // save empty array to localStorage
  return []; // return empty array for state update
}