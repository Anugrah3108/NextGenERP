'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Bell, Settings, Moon, Sun, User } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const themeDropdownRef = useRef<HTMLDivElement>(null);

  const sectionTitles: { [key: string]: string } = {
    dashboard: 'Dashboard',
    ums: 'UMS Portal',
    attendance: 'Student Attendance',
    admission: 'Admission',
    exams: 'Exams',
    results: 'Results',
    library: 'Smart Library',
    placement: 'Placement Cell',
  };

  // Handle theme change
  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    setIsThemeOpen(false);
    localStorage.setItem('theme', newTheme);

    // Ensure proper class manipulation
    const htmlElement = document.documentElement;
    if (newTheme === 'dark') {
      htmlElement.classList.remove('light');
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
      htmlElement.classList.add('light');
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeDropdownRef.current && !themeDropdownRef.current.contains(event.target as Node)) {
        setIsThemeOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Apply theme to DOM when theme state changes
  useEffect(() => {
    const htmlElement = document.documentElement;
    if (theme === 'dark') {
      htmlElement.classList.remove('light');
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
      htmlElement.classList.add('light');
    }
  }, [theme]);

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-6 py-5 flex items-center justify-between shadow-sm">
      <div className="flex-1">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {sectionTitles[activeSection] || 'Dashboard'}
        </h2>
      </div>

      {/* Right side controls */}
      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search..."
          className="hidden md:block px-4 py-2 bg-slate-100 dark:bg-slate-800 dark:text-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
          <Bell size={20} />
        </button>

        {/* Theme Dropdown */}
        <div className="relative" ref={themeDropdownRef}>
          <button
            onClick={() => setIsThemeOpen(!isThemeOpen)}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Dropdown Menu */}
          {isThemeOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-50">
              <div className="p-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-3 py-2">
                  Theme
                </p>
                <button
                  onClick={() => handleThemeChange('light')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition ${
                    theme === 'light'
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <Sun size={18} />
                  <span className="text-sm font-medium">Light Mode</span>
                  {theme === 'light' && (
                    <span className="ml-auto text-blue-600 dark:text-blue-400">✓</span>
                  )}
                </button>
                <button
                  onClick={() => handleThemeChange('dark')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition ${
                    theme === 'dark'
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <Moon size={18} />
                  <span className="text-sm font-medium">Dark Mode</span>
                  {theme === 'dark' && (
                    <span className="ml-auto text-blue-600 dark:text-blue-400">✓</span>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        <button className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
          <Settings size={20} />
        </button>

        {/* User Avatar */}
        <div className="w-10 h-10 bg-linear-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center cursor-pointer hover:shadow-lg transition">
          <User size={20} className="text-white" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
