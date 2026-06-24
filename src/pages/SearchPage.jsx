
import { useState } from "react";
import data from "../data/properties.json";
import Header from "../components/Header";
import SearchForm from "../components/SearchForm";
import PropertyList from "../components/PropertyList";
import FavouriteList from "../components/FavouriteList";
import { loadFavourites } from "../utils/favouriteStorage";
import Footer from "../components/Footer";

function SearchPage() {
  // Filtered property results — starts as full list
  const [properties, setProperties] = useState(data.properties);

  // Favourites loaded from localStorage so they survive page navigation
  const [favourites, setFavourites] = useState(loadFavourites());

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f7f4" }}>
      <Header /> {/* site header with navigation */}

      {/* Hero banner - full width image with overlay and text */}
      <div
        className="
          relative
          w-[calc(100%-2rem)] /* full width minus padding on mobile */
          sm:w-[calc(100%-3rem)]
          md:w-[calc(100%-4rem)]
          lg:w-[calc(100%-5rem)]
          xl:w-[calc(100%-6rem)]
          2xl:w-[calc(100%-8rem)]
          max-w-[1440px] /* maximum width for very large screens */
          h-[350px] /* fixed height that grows on larger screens */
          sm:h-[400px]
          md:h-[450px]
          lg:h-[450px]
          mx-auto /* centered horizontally */
          mt-0 /* no top margin on mobile, adds spacing on larger screens */
          sm:mt-6
          md:mt-8
          lg:mt-12
          xl:mt-16
          2xl:mt-20
          mb-0 /* bottom margin increases on larger screens */
          sm:mb-6
          md:mb-8
          lg:mb-12
          xl:mb-16
          2xl:mb-20
          rounded-none /* no rounded corners on mobile, adds on larger screens */
          sm:rounded-[24px]
          lg:rounded-[32px]
          xl:rounded-[40px]
          overflow-hidden /* ensures rounded corners clip the image */
          shadow-none
          sm:shadow-2xl /* adds shadow on larger screens */
        "
      >
        {/* Hero background image - London skyline */}
        <img
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D"
          alt="London skyline"
          className="w-full h-full object-cover object-center lg:object-top" /* changes focus point on desktop */
        />

        {/* Dark overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/70 via-zinc-900/60 to-zinc-900/80" />

        {/* Hero text content - centered on mobile, left-aligned on desktop */}
        <div
          className="
            absolute inset-0
            flex flex-col justify-center
            items-center lg:items-start /* center on mobile, left on desktop */
            text-center lg:text-left
            px-6 /* responsive padding */
            sm:px-10
            md:px-14
            lg:px-18
            xl:px-24
            2xl:px-32
          "
        >
          <p className="text-amber-400 text-xs sm:text-sm md:text-base lg:text-lg font-semibold uppercase tracking-widest mb-2 sm:mb-3 md:mb-4">
            Premium Estate Agency {/* tagline above heading */}
          </p>

          <h2
            className="
              text-white
              text-4xl /* responsive font sizes */
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              xl:text-7xl
              2xl:text-8xl
              font-bold
              leading-[1.1] /* tight line height for headings */
              max-w-4xl /* limits width for readability */
              2xl:max-w-5xl
            "
            style={{ fontFamily: "Playfair Display, serif" }} /* elegant serif font */
          >
            Find Your Perfect Home
          </h2>

          <p
            className="
              text-zinc-300
              mt-3 /* responsive spacing */
              sm:mt-4
              md:mt-5
              lg:mt-6
              text-xs /* responsive text sizes */
              sm:text-sm
              md:text-base
              lg:text-lg
              xl:text-xl
              2xl:text-2xl
              max-w-xs /* responsive max width */
              sm:max-w-sm
              md:max-w-md
              lg:max-w-xl
              xl:max-w-2xl
              2xl:max-w-3xl
              leading-relaxed /* comfortable line spacing for body text */
            "
          >
            Search thousands of properties across London and the South East.
            Filter by type, price, bedrooms, postcode and more.
          </p>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Search form - filters properties */}
        <SearchForm setProperties={setProperties} />

        {/* Results + Favourites sidebar - two column layout on large screens */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] gap-6 lg:gap-8">
          {/* Left column - property results */}
          <div className="min-w-0"> {/* prevents overflow issues */}
            <PropertyList
              properties={properties} // filtered properties to display
              favourites={favourites} // current favourites for heart button state
              setFavourites={setFavourites} // setter for adding/removing favourites
            />
          </div>

          {/* Right column - favourites panel (sticky on desktop) */}
          <div className="w-full lg:sticky lg:top-6 self-start">
            <FavouriteList
              favourites={favourites} // list of saved properties
              setFavourites={setFavourites} // setter for updating favourites
            />
          </div>
        </div>
      </div>

      <Footer /> 
    </div>
  );
}

export default SearchPage; 