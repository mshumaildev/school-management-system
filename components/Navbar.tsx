// components/Navbar.tsx
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold">
              📚 School Manager
            </Link>
          </div>

          <div className="hidden md:flex space-x-4 items-center">
            <Link href="/dashboard" className="hover:bg-primary-dark px-3 py-2 rounded">
              Dashboard
            </Link>
            <Link href="/students" className="hover:bg-primary-dark px-3 py-2 rounded">
              Students
            </Link>
            <Link href="/staff" className="hover:bg-primary-dark px-3 py-2 rounded">
              Staff
            </Link>
            <Link href="/classes" className="hover:bg-primary-dark px-3 py-2 rounded">
              Classes
            </Link>
            <Link href="/attendance" className="hover:bg-primary-dark px-3 py-2 rounded">
              Attendance
            </Link>
            <Link href="/grades" className="hover:bg-primary-dark px-3 py-2 rounded">
              Grades
            </Link>
            <button className="bg-secondary px-4 py-2 rounded hover:bg-opacity-90">
              Logout
            </button>
          </div>

          <button
            className="md:hidden flex items-center"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/dashboard" className="block hover:bg-primary-dark px-3 py-2 rounded">
              Dashboard
            </Link>
            <Link href="/students" className="block hover:bg-primary-dark px-3 py-2 rounded">
              Students
            </Link>
            <Link href="/staff" className="block hover:bg-primary-dark px-3 py-2 rounded">
              Staff
            </Link>
            <Link href="/classes" className="block hover:bg-primary-dark px-3 py-2 rounded">
              Classes
            </Link>
            <Link href="/attendance" className="block hover:bg-primary-dark px-3 py-2 rounded">
              Attendance
            </Link>
            <Link href="/grades" className="block hover:bg-primary-dark px-3 py-2 rounded">
              Grades
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
