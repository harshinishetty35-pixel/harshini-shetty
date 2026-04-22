import React from 'react';
import { FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative w-full max-w-2xl mx-auto group"
    >
      {/* Outer blurred glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      
      {/* Actual Input */}
      <div className="relative flex items-center">
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
          <FiSearch className="w-6 h-6 text-gray-400 group-hover:text-brand-primary transition-colors" />
        </div>
        <input
          type="text"
          className="w-full glass-input rounded-full py-4 pl-14 pr-6 text-lg tracking-wide shadow-lg dark:text-white"
          placeholder="Search for movies in the cosmos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
    </motion.div>
  );
};

export default SearchBar;
