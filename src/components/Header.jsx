
import React from "react";

export default function Header() {
  return (
    <header className="bg-white shadow fixed top-0 left-0 right-0 z-50">
      <div className="container flex items-center justify-between py-4 px-4">
        <div className="text-xl font-bold">My Portfolio</div>
        <nav className="space-x-4">
          <a href="#home" className="hover:text-blue-600 transition duration-300">Home</a>
          <a href="#about" className="hover:text-blue-600 transition duration-300">About</a>
          <a href="#projects" className="hover:text-blue-600 transition duration-300">Projects</a>
          <a href="#contact" className="hover:text-blue-600 transition duration-300">Contact</a>
        </nav>
      </div>
    </header>
  );
}
