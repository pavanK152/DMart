import React from "react";
import SearchBar from "./SearchBar";
import { ShoppingCart, User } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-6 py-3 flex items-center justify-between">
      <Link to="/" className="text-2xl font-bold text-green-600 cursor-pointer">
        DMART
      </Link>

      <div className="flex-1 mx-6">
        <SearchBar />
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 cursor-pointer hover:text-green-600">
          <User className="w-5 h-5" />
          <span className="text-sm font-medium">Login</span>
        </div>

        <Link
          to="/cart"
          className="flex items-center gap-2 cursor-pointer hover:text-green-600 relative"
        >
          <ShoppingCart className="w-5 h-5" />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
