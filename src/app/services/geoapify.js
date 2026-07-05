// services/geoapify.js
// Handles autocomplete suggestions and converting a place into lat/lng.

const GEOAPIFY_KEY = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
const BASE_URL = "https://api.geoapify.com/v1/geocode";

/**
 * Get autocomplete suggestions as the user types.
 * Returns an array of { id, label, lat, lon } objects.
 */
export async function getSuggestions(query) {
  if (!query || query.trim().length === 0) return [];

  const url = `${BASE_URL}/autocomplete?text=${encodeURIComponent(
    query
  )}&limit=5&apiKey=${GEOAPIFY_KEY}`;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Failed to fetch location suggestions.");
  }

  const data = await res.json();

  if (!data.features) return [];

  return data.features.map((feature, index) => ({
    id: feature.properties.place_id || index,
    label: feature.properties.formatted,
    lat: feature.properties.lat,
    lon: feature.properties.lon,
  }));
}

/**
 * Convert a free-text location search into coordinates.
 * Used when the user presses Enter / clicks Search without
 * picking a suggestion from the dropdown.
 */
export async function searchLocation(query) {
  if (!query || query.trim().length === 0) {
    throw new Error("Please enter a location to search.");
  }

  const url = `${BASE_URL}/search?text=${encodeURIComponent(
    query
  )}&limit=1&apiKey=${GEOAPIFY_KEY}`;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Failed to find that location.");
  }

  const data = await res.json();

  if (!data.features || data.features.length === 0) {
    throw new Error("Location not found. Please try a different search.");
  }

  const feature = data.features[0];

  return {
    label: feature.properties.formatted,
    lat: feature.properties.lat,
    lon: feature.properties.lon,
  };
}
