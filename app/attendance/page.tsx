// app/attendance/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

export default function AttendancePage() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Attendance</h1>
        <Link
          href="/attendance/report"
          className="bg-secondary text-white px-4 py-2 rounded hover:bg-opacity-90"
        >
          📊 View Report
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow p-8">
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Student Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Class
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">Student {i}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Class 10-A</td>
                  <td className="px-6 py-4">
                    <select className="px-3 py-1 border border-gray-300 rounded bg-white text-sm">
                      <option>Present</option>
                      <option>Absent</option>
                      <option>Late</option>
                      <option>Leave</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <input
                      type="text"
                      placeholder="Add notes..."
                      className="px-3 py-1 border border-gray-300 rounded text-sm w-32"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button className="mt-6 bg-success text-white px-6 py-2 rounded hover:bg-opacity-90">
          Save Attendance
        </button>
      </div>
    </div>
  );
}
