// app/students/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  enrollmentDate: string;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching students
    setTimeout(() => {
      setStudents([
        {
          id: "1",
          firstName: "John",
          lastName: "Doe",
          email: "john@example.com",
          enrollmentDate: "2024-01-15",
        },
        {
          id: "2",
          firstName: "Jane",
          lastName: "Smith",
          email: "jane@example.com",
          enrollmentDate: "2024-02-10",
        },
        {
          id: "3",
          firstName: "Bob",
          lastName: "Johnson",
          email: "bob@example.com",
          enrollmentDate: "2024-01-20",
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
        <h1 className="text-3xl font-bold text-gray-900">Students</h1>
        <Link
          href="/students/new"
          className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
        >
          + Add Student
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Enrollment Date</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  {student.firstName} {student.lastName}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{student.email}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {new Date(student.enrollmentDate).toLocaleDateString()}
                </td>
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
      <p className="text-gray-500">Loading students...</p>
    </div>
  );
}
