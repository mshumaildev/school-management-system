// app/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import DashboardCard from "@/components/DashboardCard";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalStaff: 0,
    totalClasses: 0,
    avgAttendance: 0,
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data from API
    setTimeout(() => {
      setStats({
        totalStudents: 1245,
        totalStaff: 85,
        totalClasses: 42,
        avgAttendance: 94.5,
      });
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <p className="text-gray-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <DashboardCard
          title="Total Students"
          value={stats.totalStudents}
          icon="👥"
          color="border-blue-500"
        />
        <DashboardCard
          title="Total Staff"
          value={stats.totalStaff}
          icon="👨‍💼"
          color="border-purple-500"
        />
        <DashboardCard
          title="Total Classes"
          value={stats.totalClasses}
          icon="🎓"
          color="border-green-500"
        />
        <DashboardCard
          title="Avg Attendance"
          value={`${stats.avgAttendance}%`}
          icon="📊"
          color="border-orange-500"
        />
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-lg shadow p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Activities</h2>
        <div className="space-y-4">
          <ActivityItem
            title="New student enrolled: John Doe"
            time="2 hours ago"
          />
          <ActivityItem
            title="Attendance marked for Class 10-A"
            time="4 hours ago"
          />
          <ActivityItem
            title="New staff member: Jane Smith"
            time="1 day ago"
          />
          <ActivityItem
            title="Grades submitted for Class 9-B"
            time="2 days ago"
          />
        </div>
      </div>
    </div>
  );
}

interface ActivityItemProps {
  title: string;
  time: string;
}

function ActivityItem({ title, time }: ActivityItemProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
      <p className="text-gray-700">{title}</p>
      <span className="text-sm text-gray-500">{time}</span>
    </div>
  );
}
