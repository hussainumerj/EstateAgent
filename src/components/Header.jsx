import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaHeart, FaBars, FaTimes } from "react-icons/fa";
import { loadFavourites } from "../utils/favouriteStorage";

function Header() {
  const location = useLocation(); // tells us which page we're on to highlight active link
  const favCount = loadFavourites().length; // get number of saved properties for badge
  const [isMenuOpen, setIsMenuOpen] = useState(false); // controls mobile menu toggle

  // Close menu when navigating - prevents menu staying open after clicking a link
  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-zinc-900 text-white shadow-2xl relative z-50">
      {/* z-50 ensures header stays above everything else */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        {/* Brand - clicking goes to home page */}
        <Link to="/" className="flex items-center gap-2 sm:gap-3 group flex-shrink-0">
          {/* Icon box - amber background with home icon */}
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-500 rounded-xl flex items-center justify-center group-hover:bg-amber-400 transition-colors">
            <FaHome className="text-zinc-900 text-sm sm:text-lg" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight leading-none" style={{ fontFamily: 'Playfair Display, serif' }}>
              EstateAgent {/* Brand name in serif font for premium feel */}
            </h1>
            {/* Tagline - hidden on very small screens, shows on larger */}
            <p className="text-zinc-400 text-[8px] sm:text-xs tracking-widest uppercase mt-0.5 hidden xs:block">
              Premium Properties
            </p>
          </div>
        </Link>

        {/* Desktop Navigation - hidden on mobile, visible on medium screens and up */}
        <nav className="hidden md:flex items-center gap-2">
          <Link
            to="/"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              location.pathname === "/"
                ? "bg-amber-500 text-zinc-900" // active page gets filled amber background
                : "text-zinc-300 hover:text-white hover:bg-zinc-800" // inactive gets hover effect
            }`}
          >
            Search
          </Link>

          <Link
            to="/favourites"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors relative ${
              location.pathname === "/favourites"
                ? "bg-amber-500 text-zinc-900"
                : "text-zinc-300 hover:text-white hover:bg-zinc-800"
            }`}
          >
            <FaHeart className="text-xs" />
            Favourites
            {/* Badge showing count - red circle with number, positioned top-right */}
            {favCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                {favCount}
              </span>
            )}
          </Link>
        </nav>

        {/* Mobile Menu Button - hamburger icon, only visible on mobile */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-300 hover:text-white"
          aria-label="Toggle menu" // accessibility label for screen readers
        >
          {isMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />} {/* toggle between hamburger and X */}
        </button>
      </div>

      {/* Mobile Navigation - slides down from header when menu is open */}
      <div
        className={`
          md:hidden
          absolute top-full left-0 right-0
          bg-zinc-900 border-t border-zinc-800
          transition-all duration-300 ease-in-out
          overflow-hidden
          ${isMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"} 
          // max-h controls slide animation, opacity adds fade effect
        `}
      >
        <div className="flex flex-col p-4 space-y-2">
          <Link
            to="/"
            onClick={handleNavClick} // closes menu when clicked
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              location.pathname === "/"
                ? "bg-amber-500 text-zinc-900"
                : "text-zinc-300 hover:text-white hover:bg-zinc-800"
            }`}
          >
            <FaHome className="text-sm" />
            Search Properties
          </Link>

          <Link
            to="/favourites"
            onClick={handleNavClick}
            className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              location.pathname === "/favourites"
                ? "bg-amber-500 text-zinc-900"
                : "text-zinc-300 hover:text-white hover:bg-zinc-800"
            }`}
          >
            <div className="flex items-center gap-3">
              <FaHeart className="text-sm" />
              Favourites
            </div>
            {/* Badge in mobile menu - styled differently with padding */}
            {favCount > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5 font-bold">
                {favCount}
              </span>
            )}
          </Link>

          {/* Mobile divider - subtle line separating nav from tagline */}
          <div className="h-px bg-zinc-800 my-1" />

          {/* Mobile brand tagline - appears at bottom of mobile menu */}
          <p className="text-zinc-500 text-[10px] text-center pt-1 tracking-widest uppercase">
            Premium Properties
          </p>
        </div>
      </div>

      {/* Gold accent line - subtle gradient bar at bottom of header */}
      <div className="h-0.5 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />
    </header>
  );
}

export default Header;