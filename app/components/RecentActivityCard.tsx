'use client';

import React from 'react';

interface Activity {
  id: number;
  name: string;
  email: string;
  action: string;
  amount?: string;
  avatar: string;
}

const RecentActivityCard: React.FC = () => {
  const activities: Activity[] = [
    {
      id: 1,
      name: 'Priya Sharma',
      email: 'priya.sharma@college.edu',
      action: 'Admission Completed',
      amount: '+250',
      avatar: 'PS',
    },
    {
      id: 2,
      name: 'Rahul Kumar',
      email: 'rahul.kumar@college.edu',
      action: 'Exam Registered',
      amount: '+120',
      avatar: 'RK',
    },
    {
      id: 3,
      name: 'Neha Patel',
      email: 'neha.patel@college.edu',
      action: 'Library Access',
      amount: '+85',
      avatar: 'NP',
    },
    {
      id: 4,
      name: 'Arjun Singh',
      email: 'arjun.singh@college.edu',
      action: 'Placement Interview',
      amount: '+42',
      avatar: 'AS',
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 hover:shadow-md dark:hover:shadow-lg transition-all duration-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recent Activity</h3>
        <button className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:text-blue-700 dark:hover:text-blue-300">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition"
          >
            <div className="flex items-center space-x-3 flex-1">
              <div className="w-10 h-10 bg-linear-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                {activity.avatar}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{activity.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{activity.action}</p>
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{activity.amount}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivityCard;
