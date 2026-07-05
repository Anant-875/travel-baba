"use client";

import { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { RiSearch2Line } from "react-icons/ri";
import { getSuggestions, searchLocation } from "../services/geoapify";
import { getNearbyAttractions } from "../services/opentripmap";
import { setLoading, setError, setSearchResults } from "../redux/searchSlice";
import Suggestions from "./Suggestions";

export default function SearchBar() {
  const dispatch = useDispatch();
  const containerRef = useRef(null);

  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const debounceRef = useRef(null);

  // When we programmatically set the query (after picking a suggestion or
  // submitting a search), we don't want the effect below to treat it like
  // the user typing and re-fetch + reopen the suggestion list.
  const skipNextFetchRef = useRef(false);

  // Fetch suggestions as the user types, with a small debounce
  // so we don't fire a request on every single keystroke.
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (skipNextFetchRef.current) {
      skipNextFetchRef.current = false;
      return;
    }

    if (query.trim().length === 0) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      try {
        const results = await getSuggestions(query);
        setSuggestions(results);
        setShowSuggestions(true);
      } catch (err) {
        setSuggestions([]);
      }
    }, 350);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  // Close the suggestion dropdown when the user clicks anywhere outside
  // the search bar (prevents it from staying open / reappearing oddly).
  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Runs the full search-and-fetch-attractions flow for a chosen location.
  const runSearch = async (locationLabel, lat, lon) => {
    setShowSuggestions(false);
    dispatch(setLoading(true));

    try {
      const attractions = await getNearbyAttractions(lat, lon);

      dispatch(
        setSearchResults({
          searchedLocation: locationLabel,
          latitude: lat,
          longitude: lon,
          attractions,
        }),
      );
    } catch (err) {
      dispatch(
        setError(
          err.message || "Something went wrong while fetching attractions.",
        ),
      );
    }
  };

  // User clicked a suggestion from the dropdown.
  const handleSuggestionClick = (suggestion) => {
    skipNextFetchRef.current = true;
    setQuery(suggestion.label);
    setSuggestions([]);
    setShowSuggestions(false);
    runSearch(suggestion.label, suggestion.lat, suggestion.lon);
  };

  // User pressed Enter or clicked the search icon without
  // picking a suggestion — geocode whatever they typed.
  const handleManualSearch = async (e) => {
    e.preventDefault();
    if (query.trim().length === 0) return;

    skipNextFetchRef.current = true;
    setShowSuggestions(false);
    setSuggestions([]);
    dispatch(setLoading(true));

    try {
      const location = await searchLocation(query);
      skipNextFetchRef.current = true;
      setQuery(location.label);
      await runSearch(location.label, location.lat, location.lon);
    } catch (err) {
      dispatch(setError(err.message || "Location not found."));
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleManualSearch} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          placeholder="Search a city, village, landmark, or address..."
          className="w-full px-5 py-4 pr-14 text-lg rounded-full border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 transition-colors"
        >
          <RiSearch2Line size={20} />
        </button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <Suggestions
          suggestions={suggestions}
          onSelect={handleSuggestionClick}
        />
      )}
    </div>
  );
}
