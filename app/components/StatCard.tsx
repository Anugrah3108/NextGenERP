'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  period: string;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'purple' | 'orange';
}

const colorClasses = {
  blue: 'from-blue-400 to-blue-600',
  green: 'from-green-400 to-green-600',
  purple: 'from-purple-400 to-purple-600',
  orange: 'from-orange-400 to-orange-600',
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  period,
  icon: Icon,
  color,
}) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg dark:hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex-1">
          <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{value}</h3>
          <p className="text-green-600 dark:text-green-400 text-sm mt-2">
            {change} <span className="text-slate-500 dark:text-slate-400">{period}</span>
          </p>
        </div>
        <div className={`bg-linear-to-br ${colorClasses[color]} p-4 rounded-xl ml-4 shrink-0`}>
          <Icon size={28} className="text-white" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
