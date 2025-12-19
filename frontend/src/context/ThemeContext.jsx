import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    // 1. Get initial theme safely
    const getInitialTheme = () => {
        if (typeof window !== 'undefined' && window.localStorage) {
            const storedPrefs = window.localStorage.getItem('theme');
            if (typeof storedPrefs === 'string') {
                return storedPrefs;
            }
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                return 'dark';
            }
        }
        return 'light'; // Default
    };

    const [theme, setTheme] = useState(getInitialTheme);

    // 2. Apply theme to HTML tag
    useEffect(() => {
        const root = window.document.documentElement;
        
        // Normalize
        const isDark = theme === 'dark';
        
        root.classList.remove('light', 'dark');
        root.classList.add(theme);

        // Also set a reliable attribute for CSS selectors if needed
        root.setAttribute('data-theme', theme);
        
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
