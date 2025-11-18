'use client';

import React from 'react';

const ChartCard: React.FC = () => {
  const chartData = [
    { month: 'Jan', value: 3200 },
    { month: 'Feb', value: 2100 },
    { month: 'Mar', value: 4300 },
    { month: 'Apr', value: 3800 },
    { month: 'May', value: 4100 },
    { month: 'Jun', value: 3900 },
    { month: 'Jul', value: 4200 },
    { month: 'Aug', value: 4600 },
  ];

  const maxValue = Math.max(...chartData.map((d) => d.value));

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 lg:col-span-2 hover:shadow-md dark:hover:shadow-lg transition-all duration-200">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Enrollment Trends</h3>

      {/* Bar Chart */}
      <div className="flex items-end justify-between gap-3 h-64">
        {chartData.map((data) => {
          const heightPercentage = (data.value / maxValue) * 100;
          return (
            <div key={data.month} className="flex flex-col items-center flex-1">
              <div className="w-full bg-linear-to-t from-blue-500 to-blue-400 rounded-t-lg hover:shadow-lg transition" 
                   style={{ height: `${heightPercentage}%`, minHeight: '20px' }} />
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 font-medium">{data.month}</p>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
        <div>
          <p className="text-slate-600 dark:text-slate-400 text-sm">Peak Enrollment</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">4,600</p>
        </div>
        <div>
          <p className="text-slate-600 dark:text-slate-400 text-sm">Average</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">3,893</p>
        </div>
      </div>
    </div>
  );
};

export default ChartCard;
