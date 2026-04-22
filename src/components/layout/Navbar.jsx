import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiSearch } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center animate-pulse-slow">
            <FiSearch className="text-white w-4 h-4" />
          </div>
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 group-hover:from-brand-primary group-hover:to-brand-secondary transition-all">
            Gravitas
          </span>
        </div>

        {/* Desktop Menu & Theme Toggle */}
        <div className="flex items-center space-x-6">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full glass hover:bg-white/40 dark:hover:bg-white/10 transition-colors focus:outline-none"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? (
              <FiSun className="w-5 h-5 text-yellow-400 drop-shadow-md" />
            ) : (
              <FiMoon className="w-5 h-5 text-indigo-600 drop-shadow-md" />
            )}
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
