import React from 'react';
import { FiFilter, FiTrendingUp } from 'react-icons/fi';
import { motion } from 'framer-motion';

const FilterSort = ({ genres, selectedGenre, setSelectedGenre, sortBy, setSortBy }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="container mx-auto px-6 md:px-12 mb-10 flex flex-col sm:flex-row gap-4 items-center justify-between"
    >
      {/* Genre Filter */}
      <div className="relative group w-full sm:w-auto z-20">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <FiFilter className="text-gray-400 group-hover:text-brand-secondary transition" />
        </div>
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="w-full sm:w-64 appearance-none glass pl-12 pr-10 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-secondary/50 cursor-pointer text-gray-700 dark:text-gray-200"
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
          <svg className="stroke-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Sort Options */}
      <div className="relative group w-full sm:w-auto z-20">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <FiTrendingUp className="text-gray-400 group-hover:text-brand-primary transition" />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full sm:w-64 appearance-none glass pl-12 pr-10 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/50 cursor-pointer text-gray-700 dark:text-gray-200"
        >
          <option value="popularity.desc">Most Popular</option>
          <option value="vote_average.desc">Highest Rated</option>
          <option value="primary_release_date.desc">Latest Releases</option>
          <option value="title.asc">Alphabetical (A-Z)</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
          <svg className="stroke-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
};

export default FilterSort;
