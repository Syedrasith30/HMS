import React from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();

    // Hide on Home page as it has its own toggle in Navbar
    if (location.pathname === '/') return null;

    return (
        <button
            onClick={toggleTheme}
            className="fixed top-4 right-4 z-50 p-2 rounded-full glass transition-all duration-300 hover:scale-110"
            aria-label="Toggle Theme"
        >
            <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: theme === 'dark' ? 180 : 0 }}
                transition={{ duration: 0.5 }}
            >
                {theme === 'dark' ? (
                    <Sun className="text-yellow-400 w-6 h-6" />
                ) : (
                    <Moon className="text-indigo-600 w-6 h-6" />
                )}
            </motion.div>
        </button>
    );
};

export default ThemeToggle;
