'use client';

import React from 'react';
import { TrendingUp, Users, BookOpen, CheckCircle } from 'lucide-react';
import StatCard from './StatCard';
import ChartCard from './ChartCard';
import RecentActivityCard from './RecentActivityCard';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value="2,450"
          change="+12.5%"
          period="from last month"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Attendance Rate"
          value="94.2%"
          change="+3.2%"
          period="from last month"
          icon={CheckCircle}
          color="green"
        />
        <StatCard
          title="Library Books"
          value="15,280"
          change="+450"
          period="from last month"
          icon={BookOpen}
          color="purple"
        />
        <StatCard
          title="Placements"
          value="342"
          change="+28%"
          period="from last month"
          icon={TrendingUp}
          color="orange"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard />
        <RecentActivityCard />
      </div>
    </div>
  );
};

export default Dashboard;
