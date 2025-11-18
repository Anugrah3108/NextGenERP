'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface SectionPlaceholderProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const SectionPlaceholder: React.FC<SectionPlaceholderProps> = ({
  icon: Icon,
  title,
  description,
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12 px-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-12 max-w-md text-center">
        <div className="mb-6 flex justify-center">
          <div className="bg-linear-to-br from-blue-400 to-cyan-500 p-4 rounded-2xl">
            <Icon size={48} className="text-white" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">{title}</h2>
        <p className="text-slate-600 dark:text-slate-300 text-lg mb-8">{description}</p>
        <div className="flex items-center justify-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Coming Soon</p>
        </div>
      </div>
    </div>
  );
};

export default SectionPlaceholder;
