import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiCalendar } from 'react-icons/fi';
import { getPosterUrl } from '../../api/tmdb';

const MovieCard = ({ movie, index }) => {
  const releaseYear = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -15, scale: 1.02, transition: { type: 'spring', stiffness: 300 } }}
      className="group relative glass-card overflow-hidden cursor-pointer h-[400px] flex flex-col justify-end"
    >
      {/* Background Poster Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${getPosterUrl(movie.poster_path)})` }}
      />
      
      {/* Overlay Gradient that reveals on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

      {/* Floating Meta Details layer */}
      <div className="relative z-10 p-5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="font-bold text-xl text-white mb-2 line-clamp-1 drop-shadow-md">
          {movie.title}
        </h3>
        
        <div className="flex items-center space-x-4 text-sm font-medium mb-3">
          <div className="flex items-center text-yellow-400">
            <FiStar className="mr-1 fill-current" />
            <span>{movie.vote_average ? movie.vote_average.toFixed(1) : 'NR'}</span>
          </div>
          <div className="flex items-center text-gray-300">
            <FiCalendar className="mr-1" />
            <span>{releaseYear}</span>
          </div>
        </div>

        {/* Overview reveals smoothly on hover */}
        <p className="text-gray-300 text-sm line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {movie.overview || "No overview available."}
        </p>
      </div>

      {/* Soft Glow border effect */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-primary/30 rounded-2xl transition-all duration-300 pointer-events-none" />
    </motion.div>
  );
};

export default MovieCard;
