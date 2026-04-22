import React from 'react';
import SearchBar from '../search/SearchBar';

const Hero = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex items-center justify-center min-h-[50vh]">
      {/* Background Animated Blobs for Anti-Gravity feel */}
      <div className="absolute top-0 -left-64 w-96 h-96 bg-brand-primary rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob dark:opacity-20"></div>
      <div className="absolute top-0 -right-64 w-96 h-96 bg-brand-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 dark:opacity-20"></div>
      <div className="absolute -bottom-32 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000 dark:opacity-20"></div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-gray-900 dark:text-white drop-shadow-sm">
          Discover the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">Cinematic</span> Universe
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto font-light">
          Experience an anti-gravity search engine that floats through millions of movies, TV shows, and entertainment records.
        </p>

        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </div>
    </div>
  );
};

export default Hero;
