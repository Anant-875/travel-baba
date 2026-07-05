"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";

// Default Leaflet marker icons don't load correctly with Next.js bundling,
// so we point them at the CDN versions instead.
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Small helper component that re-centers the map whenever
// the searched coordinates change.
function RecenterMap({ lat, lon }) {
  const map = useMap();

  useEffect(() => {
    if (lat && lon) {
      map.setView([lat, lon], 13);
    }
  }, [lat, lon, map]);

  return null;
}

// Leaflet measures its container's size once, right when it mounts.
// If the parent's height/width hasn't fully settled yet (very common with
// Tailwind classes + dynamic imports), the map ends up the wrong size —
// usually too wide or too short. Calling invalidateSize() after mount (and
// on window resize) forces Leaflet to re-measure and fixes this reliably.
function FixMapSize() {
  const map = useMap();

  useEffect(() => {
    const fix = () => map.invalidateSize();

    // Run once right after mount, and again shortly after in case
    // layout/fonts shift the container size slightly.
    fix();
    const timeout = setTimeout(fix, 200);

    window.addEventListener("resize", fix);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("resize", fix);
    };
  }, [map]);

  return null;
}

export default function TouristMap() {
  const { latitude, longitude, attractions, searchedLocation } = useSelector(
    (state) => state.search
  );

  // Default center (used before any search has happened).
  const defaultCenter = [20.5937, 78.9629]; // Center of India
  const center =
    latitude && longitude ? [latitude, longitude] : defaultCenter;

  return (
    <div
      className="rounded-2xl overflow-hidden border border-gray-200"
      style={{ width: "100%", height: "100%" }}
    >
      <MapContainer
        center={center}
        zoom={latitude && longitude ? 13 : 5}
        scrollWheelZoom={true}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FixMapSize />
        <RecenterMap lat={latitude} lon={longitude} />

        {/* Marker for the searched location itself */}
        {latitude && longitude && (
          <Marker position={[latitude, longitude]} icon={markerIcon}>
            <Popup>
              <strong>{searchedLocation}</strong>
              <br />
              Searched location
            </Popup>
          </Marker>
        )}

        {/* Markers for each tourist attraction */}
        {attractions.map((attraction) => {
          if (!attraction.lat || !attraction.lon) return null;

          const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${attraction.lat},${attraction.lon}`;

          return (
            <Marker
              key={attraction.xid}
              position={[attraction.lat, attraction.lon]}
              icon={markerIcon}
            >
              <Popup>
                <div className="text-sm">
                  <p className="font-semibold mb-1">{attraction.name}</p>
                  <p className="text-gray-600 mb-2">{attraction.category}</p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
