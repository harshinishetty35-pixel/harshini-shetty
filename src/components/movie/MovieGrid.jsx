import React from 'react';
import MovieCard from './MovieCard';
import { FiLoader, FiAlertCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const MovieGrid = ({ movies, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <FiLoader className="w-12 h-12 text-brand-primary drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
        </motion.div>
        <p className="mt-4 text-gray-500 dark:text-gray-400 text-lg tracking-wide animate-pulse">Searching the cosmos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-red-500 glass-card mx-auto max-w-lg p-8">
        <FiAlertCircle className="w-16 h-16 mb-4 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
        <p className="text-xl font-semibold">Error Loading Universe</p>
        <p className="mt-2 opacity-80 text-center">{error}</p>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-gray-500 dark:text-gray-400">
        <p className="text-2xl font-light tracking-wider drop-shadow-sm">No transmissions found.</p>
        <p className="mt-2">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 md:px-12 py-8 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {movies.map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;
