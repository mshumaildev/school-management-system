// app/classes/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface SchoolClass {
  id: string;
  name: string;
  grade: string;
  section: string;
  capacity: number;
  studentCount: number;
}

export default function ClassesPage() {
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setClasses([
        {
          id: "1",
          name: "Class 10-A",
          grade: "10",
          section: "A",
          capacity: 50,
          studentCount: 42,
        },
        {
          id: "2",
          name: "Class 10-B",
          grade: "10",
          section: "B",
          capacity: 50,
          studentCount: 45,
        },
        {
          id: "3",
          name: "Class 9-A",
          grade: "9",
          section: "A",
          capacity: 50,
          studentCount: 38,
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
        <h1 className="text-3xl font-bold text-gray-900">Classes</h1>
        <Link
          href="/classes/new"
          className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
        >
          + Add Class
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <div
            key={cls.id}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-2">{cls.name}</h3>
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <p>
                <strong>Grade:</strong> {cls.grade}
              </p>
              <p>
                <strong>Section:</strong> {cls.section}
              </p>
              <p>
                <strong>Students:</strong> {cls.studentCount}/{cls.capacity}
              </p>
              <div className="w-full bg-gray-200 rounded h-2 mt-2">
                <div
                  className="bg-success h-2 rounded"
                  style={{ width: `${(cls.studentCount / cls.capacity) * 100}%` }}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button className="text-primary hover:underline text-sm">Edit</button>
              <button className="text-error hover:underline text-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <p className="text-gray-500">Loading classes...</p>
    </div>
  );
}
