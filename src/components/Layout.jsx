import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaSun, FaMoon } from 'react-icons/fa';

const Layout = ({ children }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`min-h-screen font-inter p-4 md:p-8 lg:p-12 flex justify-center transition-colors duration-300 ${theme === 'retro' ? 'bg-[#f3f0e6]' : 'bg-[#0f172a]'}`}>
      <div className="w-full max-w-7xl relative">
        
        {/* Theme Toggle Global */}
        <button 
            onClick={toggleTheme}
            className={`absolute top-0 right-0 z-50 p-3 rounded-full transition-all ${theme === 'retro' ? 'retro-btn' : 'bg-gray-800 text-yellow-400 hover:bg-gray-700 border border-gray-700 shadow-lg'}`}
            aria-label="Toggle Theme"
        >
            {theme === 'retro' ? <FaMoon size={20} /> : <FaSun size={20} />}
        </button>

        <main className="mt-16">
            {children}
        </main>

        <footer className={`mt-20 text-center text-sm py-8 border-t ${theme === 'retro' ? 'border-black text-gray-800' : 'border-gray-800 text-gray-500'}`}>
            <p>&copy; {new Date().getFullYear()} Hariz Mohamad Reza. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
