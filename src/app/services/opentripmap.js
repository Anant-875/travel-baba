// services/opentripmap.js
// Fetches nearby tourist attractions using coordinates from Geoapify.

const OPENTRIPMAP_KEY = process.env.NEXT_PUBLIC_OPENTRIPMAP_API_KEY;
const BASE_URL = "https://api.opentripmap.com/0.1/en/places";

// Radius in meters to search around the point (15km gives a good spread).
const SEARCH_RADIUS = 15000;
const RESULT_LIMIT = 30;

/**
 * Step 1: Get a list of nearby places (radius search).
 * Step 2: Get details for each place (name, image, description, etc.)
 *
 * Returns an array of attraction objects ready for the UI.
 */
export async function getNearbyAttractions(lat, lon) {
  const radiusUrl = `${BASE_URL}/radius?radius=${SEARCH_RADIUS}&lon=${lon}&lat=${lat}&limit=${RESULT_LIMIT}&rate=2&format=json&apikey=${OPENTRIPMAP_KEY}`;

  const res = await fetch(radiusUrl);

  if (!res.ok) {
    throw new Error("Failed to fetch nearby attractions.");
  }

  const places = await res.json();

  if (!Array.isArray(places) || places.length === 0) {
    return [];
  }

  // Sort by importance/rating (rate) if available, descending.
  const sorted = [...places].sort((a, b) => (b.rate || 0) - (a.rate || 0));

  // Fetch details for each place in parallel.
  const detailedResults = await Promise.all(
    sorted.map((place) => getPlaceDetails(place.xid))
  );

  // Filter out any failed lookups and attach distance.
  const attractions = detailedResults
    .filter((place) => place !== null)
    .map((place, index) => ({
      ...place,
      distance: sorted[index]?.dist ? Math.round(sorted[index].dist) : null,
    }));

  return attractions;
}

/**
 * Fetch details for a single place by its xid.
 * Returns null if the lookup fails (so it can be filtered out safely).
 */
async function getPlaceDetails(xid) {
  try {
    const url = `${BASE_URL}/xid/${xid}?apikey=${OPENTRIPMAP_KEY}`;
    const res = await fetch(url);

    if (!res.ok) return null;

    const data = await res.json();

    return {
      xid: data.xid,
      name: data.name || "Unnamed Place",
      category: formatCategory(data.kinds),
      description:
        data.wikipedia_extracts?.text || data.info?.descr || "",
      image: data.preview?.source || null,
      lat: data.point?.lat,
      lon: data.point?.lon,
    };
  } catch (err) {
    return null;
  }
}

/**
 * OpenTripMap returns "kinds" as a comma-separated string like
 * "historic,architecture,tourist_facilities". We just grab the first
 * readable one to show as the category.
 */
function formatCategory(kinds) {
  if (!kinds) return "Attraction";

  const first = kinds.split(",")[0];

  return first
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
