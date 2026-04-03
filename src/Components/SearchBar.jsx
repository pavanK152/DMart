import React, { useEffect, useState, useRef } from "react";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  let timerId = useRef(null);

  async function getApiData() {
    if (searchQuery.trim().length == 0) return;
    const apiData = await fetch(
      `https://dummyjson.com/products/search?q=${searchQuery}`,
    );
    const jsonData = await apiData.json();
    setSearchResults(jsonData?.products || []);
  }

  useEffect(() => {
    if (timerId.current) {
      clearTimeout(timerId.current);
    }
    timerId.current = setTimeout(() => {
      getApiData();
    }, 500);
  }, [searchQuery]);

  return (
    <div className="relative w-full max-w-xl">
      <div className="flex items-center bg-white rounded-md shadow-sm border border-gray-300 overflow-hidden">
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          type="text"
          placeholder="Search for products, brands and more"
          className="w-full px-4 py-2 outline-none text-sm"
        />

        <button className="bg-green-600 hover:bg-green-700 px-4 py-2">
          <Search className="text-white w-5 h-5" />
        </button>
      </div>

      {searchQuery.trim().length != 0 && searchResults.length > 0 && (
        <div className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 z-50 max-h-64 overflow-y-auto">
          {searchResults.map((product) => (
            <Link
              to={`/products/${product.id}`}
              key={product.id}
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-10 h-10 object-cover rounded"
              />
              <span className="text-sm">{product.title}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
