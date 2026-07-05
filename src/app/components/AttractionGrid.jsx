"use client";

import { useSelector } from "react-redux";
import AttractionCard from "./AttractionCard";

function LoadingCard() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse">
      <div className="w-full h-44 bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/3" />
        <div className="h-3 bg-gray-200 rounded w-full" />
        <div className="h-8 bg-gray-200 rounded w-full mt-2" />
      </div>
    </div>
  );
}

export default function AttractionGrid() {
  const { attractions, loading, error, searchedLocation } = useSelector(
    (state) => state.search
  );

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <LoadingCard key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-12">
        <p className="text-red-600 font-medium">{error}</p>
      </div>
    );
  }

  if (!searchedLocation) {
    return (
      <div className="text-center mt-12 text-gray-500">
        Search for a place above to see nearby tourist attractions.
      </div>
    );
  }

  if (attractions.length === 0) {
    return (
      <div className="text-center mt-12 text-gray-500">
        No tourist attractions found.
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-4">
        Attractions near {searchedLocation}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {attractions.map((attraction) => (
          <AttractionCard key={attraction.xid} attraction={attraction} />
        ))}
      </div>
    </div>
  );
}
