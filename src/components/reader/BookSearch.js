import React, { useState } from "react";
import { Search, X } from "lucide-react"; // Using your existing Lucide setup

const BookSearch = ({ content, onSearch }) => {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    // We pass the query up to the parent (BookReader)
    // so the parent can decide how to highlight the text
    onSearch(val);
  };

  const clearSearch = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <div className="relative w-full max-w-sm mb-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search in book..."
          className="w-full bg-[#0b1329] border border-gray-700 text-white pl-10 pr-10 py-2 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {query && (
        <p className="text-[10px] text-gray-500 mt-1 ml-1">
          Searching for: <span className="text-blue-400">"{query}"</span>
        </p>
      )}
    </div>
  );
};

export default BookSearch;
