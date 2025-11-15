import React from "react";
import { FaSearch } from "react-icons/fa";

export default function Header1() {
  return (
    <header className="w-full bg-gray-900 px-4 md:px-8 lg:px-16 text-white py-3 flex items-center justify-between shadow-md">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg"
          alt="logo"
          className="w-10 h-10 rounded-full object-cover"
        />
        <h1 className="text-lg md:text-xl font-bold">Tino</h1>
      </div>

      {/* Search Bar */}
      <div className="hidden sm:flex flex-1 justify-center px-4">
        <div className="relative w-full max-w-md">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 bg-gray-800 text-white border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Avatar */}
      <div className="flex items-center space-x-4">
        {/* Mobile Search Icon */}
        <button className="sm:hidden p-2 rounded-full bg-gray-800">
          <FaSearch className="text-gray-300" />
        </button>

        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="avatar"
          className="w-10 h-10 rounded-full cursor-pointer border border-gray-600"
        />
      </div>
    </header>
  );
}
