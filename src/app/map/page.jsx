"use client";

import dynamic from "next/dynamic";
import SearchBar from "../components/SearchBar";

const TouristMap = dynamic(() => import("../components/TouristMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[68vh] flex items-center justify-center rounded-3xl bg-slate-900 text-white">
      Loading map...
    </div>
  ),
});

export default function MapPage() {
  return (
    <main className="min-h-screen bg-[#0f172a] pt-28 pb-12">
      <div className="w-[96%] max-w-[1700px] mx-auto">

        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white">
            Explore on the Map
          </h1>

          <p className="text-gray-400 mt-3">
            Search any city, village, state or country and discover nearby
            tourist attractions.
          </p>
        </div>

        {/* Search */}
        <div className="relative z-[1000] max-w-5xl mx-auto">
          <SearchBar />
        </div>

        {/* spacing so dropdown never touches map */}
        <div className="h-24"></div>

        {/* Map */}
        <div className="rounded-3xl overflow-hidden border border-slate-700 shadow-[0_20px_60px_rgba(0,0,0,0.45)] h-[68vh]">
          <TouristMap />
        </div>
      </div>
    </main>
  );
}