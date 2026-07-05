import SearchBar from "../components/SearchBar";
import AttractionGrid from "../components/AttractionGrid";

export default function SearchPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">
        Find Tourist Attractions
      </h1>

      <SearchBar />

      <AttractionGrid />
    </div>
  );
}
