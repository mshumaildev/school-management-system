// app/staff/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface StaffMember {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  position: string;
}

export default function StaffPage() {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setStaff([
        {
          id: "1",
          firstName: "Alice",
          lastName: "Williams",
          email: "alice@example.com",
          department: "Academic",
          position: "Mathematics Teacher",
        },
        {
          id: "2",
          firstName: "Charlie",
          lastName: "Brown",
          email: "charlie@example.com",
          department: "Academic",
          position: "English Teacher",
        },
        {
          id: "3",
          firstName: "Diana",
          lastName: "Garcia",
          email: "diana@example.com",
          department: "Admin",
          position: "Principal",
        },
      ]);
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) {
    return <LoadingState />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Staff Members</h1>
        <Link
          href="/staff/new"
          className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
        >
          + Add Staff
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Position</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Department</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {staff.map((member) => (
              <tr key={member.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">
                  {member.firstName} {member.lastName}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{member.position}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{member.department}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{member.email}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-primary hover:underline text-sm mr-4">Edit</button>
                  <button className="text-error hover:underline text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <p className="text-gray-500">Loading staff members...</p>
    </div>
  );
}
