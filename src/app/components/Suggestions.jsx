"use client";

import { MdLocationOn } from "react-icons/md";

export default function Suggestions({ suggestions, onSelect }) {
  return (
    <ul className="absolute z-50 w-full bg-white border border-gray-200 rounded-2xl shadow-lg mt-2 overflow-hidden">
      {suggestions.map((suggestion) => (
        <li key={suggestion.id}>
          <button
            type="button"
            onClick={() => onSelect(suggestion)}
            className="w-full flex items-center gap-3 px-5 py-3 text-left hover:bg-blue-50 transition-colors"
          >
            <MdLocationOn size={18} className="text-blue-600 flex-shrink-0" />
            <span className="text-gray-700">{suggestion.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
