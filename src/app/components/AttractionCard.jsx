"use client";

import Image from "next/image";
import { MdOpenInNew } from "react-icons/md";
import { getImageOrPlaceholder } from "../utils/placeholderImage";

export default function AttractionCard({ attraction }) {
  const { name, category, description, distance, lat, lon, image } =
    attraction;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <div className="relative w-full h-44 bg-gray-100">
        <Image
          src={getImageOrPlaceholder(image)}
          alt={name}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-gray-900 text-lg leading-snug">
          {name}
        </h3>

        <span className="inline-block mt-1 text-xs font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded-full w-fit">
          {category}
        </span>

        {description && (
          <p className="text-sm text-gray-600 mt-2 line-clamp-3">
            {description}
          </p>
        )}

        {distance !== null && distance !== undefined && (
          <p className="text-xs text-gray-500 mt-2">
            {distance < 1000
              ? `${distance} m away`
              : `${(distance / 1000).toFixed(1)} km away`}
          </p>
        )}

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded-lg transition-colors"
        >
          Open in Google Maps
          <MdOpenInNew size={16} />
        </a>
      </div>
    </div>
  );
}
