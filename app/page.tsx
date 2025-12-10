// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            School Management System
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Comprehensive platform for managing students, staff, classes, attendance, and grades.
          </p>
          <Link
            href="/dashboard"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary-dark font-semibold"
          >
            Go to Dashboard
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          <FeatureCard
            title="Student Management"
            description="Manage student records, enrollment, and personal information"
            icon="👥"
            href="/students"
          />
          <FeatureCard
            title="Staff Management"
            description="Track staff members, qualifications, and assignments"
            icon="👨‍💼"
            href="/staff"
          />
          <FeatureCard
            title="Classes"
            description="Organize classes, manage capacity, and assign teachers"
            icon="🎓"
            href="/classes"
          />
          <FeatureCard
            title="Attendance"
            description="Track student attendance and generate reports"
            icon="📋"
            href="/attendance"
          />
          <FeatureCard
            title="Grades"
            description="Manage grades and performance evaluations"
            icon="📊"
            href="/grades"
          />
          <FeatureCard
            title="Dashboard"
            description="View school overview and key metrics"
            icon="📈"
            href="/dashboard"
          />
        </div>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
}

function FeatureCard({ title, description, icon, href }: FeatureCardProps) {
  return (
    <Link href={href}>
      <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
        <div className="text-5xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </Link>
  );
}
