'use client';

import React, { useState } from 'react';
import {
  Menu,
  X,
  LogOut,
  BookOpen,
  Users,
  Clipboard,
  BarChart3,
  Trophy,
  Briefcase,
  Home,
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Home,
    },
    {
      id: 'ums',
      label: 'UMS Portal',
      icon: Briefcase,
    },
    {
      id: 'attendance',
      label: 'Student Attendance',
      icon: Clipboard,
    },
    {
      id: 'admission',
      label: 'Admission',
      icon: Users,
    },
    {
      id: 'exams',
      label: 'Exams',
      icon: BarChart3,
    },
    {
      id: 'results',
      label: 'Results',
      icon: Trophy,
    },
    {
      id: 'library',
      label: 'Smart Library',
      icon: BookOpen,
    },
    {
      id: 'placement',
      label: 'Placement Cell',
      icon: Briefcase,
    },
  ] as const;

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-800 rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen w-64 bg-linear-to-b from-slate-900 to-slate-950 text-white transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
          <div className="w-10 h-10 bg-linear-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center">
            <span className="font-bold text-white">NE</span>
          </div>
          <div>
            <h1 className="font-bold text-lg">NextGen ERP</h1>
            <p className="text-xs text-slate-400">Fantastic Four</p>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="mt-8 px-4 space-y-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <IconComponent size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-6 left-4 right-4">
          <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
