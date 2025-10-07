import React from "react";

function Header1() {
  return (
    <div className="flex items-center justify-between bg-blue-500 text-white p-4 h-16">
      <img src="/vite.svg" alt="Vite logo" className="w-10 h-10" />

      <nav className="flex gap-6">
        <a href="#" className="hover:text-gray-200">Home</a>
        <a href="#" className="hover:text-gray-200">About</a>
        <a href="#" className="hover:text-gray-200">Contact</a>
        <a href="#" className="hover:text-gray-200">Blog</a>
        <a href="#" className="hover:text-gray-200">Careers</a>
      </nav>
    </div>
  );
}

export default Header1;
