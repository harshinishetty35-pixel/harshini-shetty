import React from 'react';

const Footer = () => {
  return (
    <footer className="relative mt-20 border-t border-white/20 dark:border-white/5 bg-white/30 dark:bg-black/30 backdrop-blur-xl py-8">
      <div className="container mx-auto px-6 text-center text-gray-600 dark:text-gray-400 font-light text-sm">
        <p>&copy; {new Date().getFullYear()} Gravitas Movie Engine. All rights float in space.</p>
        <p className="mt-2 text-xs opacity-70">Powered by TMDB & Built with React x Tailwind</p>
      </div>
    </footer>
  );
};

export default Footer;
