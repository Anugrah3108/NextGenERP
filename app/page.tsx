'use client';

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import SectionPlaceholder from './components/SectionPlaceholder';
import {
  BookOpen,
  Users,
  Clipboard,
  BarChart3,
  Trophy,
  Briefcase,
} from 'lucide-react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'ums':
        return (
          <SectionPlaceholder
            icon={Briefcase}
            title="UMS Portal"
            description="University Management System Portal"
          />
        );
      case 'attendance':
        return (
          <SectionPlaceholder
            icon={Clipboard}
            title="Student Attendance"
            description="Track and manage student attendance records"
          />
        );
      case 'admission':
        return (
          <SectionPlaceholder
            icon={Users}
            title="Admission"
            description="Manage student admissions and enrollment"
          />
        );
      case 'exams':
        return (
          <SectionPlaceholder
            icon={BarChart3}
            title="Exams"
            description="Schedule and manage examinations"
          />
        );
      case 'results':
        return (
          <SectionPlaceholder
            icon={Trophy}
            title="Results"
            description="View and manage examination results"
          />
        );
      case 'library':
        return (
          <SectionPlaceholder
            icon={BookOpen}
            title="Smart Library"
            description="Digital library management system"
          />
        );
      case 'placement':
        return (
          <SectionPlaceholder
            icon={Briefcase}
            title="Placement Cell"
            description="Student placement and career services"
          />
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900">
      {/* Sidebar */}
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-64">
        {/* Navbar */}
        <Navbar activeSection={activeSection} />

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8 bg-linear-to-br from-slate-50 to-slate-100/50 dark:from-slate-900 dark:to-slate-800/50">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
