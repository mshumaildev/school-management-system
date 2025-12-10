// app/grades/page.tsx
"use client";

import { useState } from "react";

interface GradeEntry {
  studentId: string;
  studentName: string;
  subject: string;
  score: number;
  maxScore: number;
}

export default function GradesPage() {
  const [gradeEntries, setGradeEntries] = useState<GradeEntry[]>([
    {
      studentId: "1",
      studentName: "John Doe",
      subject: "Mathematics",
      score: 85,
      maxScore: 100,
    },
    {
      studentId: "2",
      studentName: "Jane Smith",
      subject: "Mathematics",
      score: 92,
      maxScore: 100,
    },
    {
      studentId: "3",
      studentName: "Bob Johnson",
      subject: "Mathematics",
      score: 78,
      maxScore: 100,
    },
  ]);

  const handleScoreChange = (index: number, newScore: number) => {
    const updated = [...gradeEntries];
    updated[index].score = newScore;
    setGradeEntries(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Grades</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Student
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Subject
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Score
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Grade
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {gradeEntries.map((entry, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{entry.studentName}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{entry.subject}</td>
                <td className="px-6 py-4">
                  <input
                    type="number"
                    min="0"
                    max={entry.maxScore}
                    value={entry.score}
                    onChange={(e) =>
                      handleScoreChange(index, parseInt(e.target.value) || 0)
                    }
                    className="w-20 px-3 py-1 border border-gray-300 rounded"
                  />
                  /{entry.maxScore}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded text-sm font-semibold ${getGradeColor(entry.score)}`}>
                    {getGrade(entry.score)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="mt-6 bg-success text-white px-6 py-2 rounded hover:bg-opacity-90">
        Save Grades
      </button>
    </div>
  );
}

function getGrade(score: number): string {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function getGradeColor(score: number): string {
  const grade = getGrade(score);
  switch (grade) {
    case "A":
      return "bg-success text-white";
    case "B":
      return "bg-blue-500 text-white";
    case "C":
      return "bg-warning text-white";
    case "D":
      return "bg-orange-500 text-white";
    case "F":
      return "bg-error text-white";
    default:
      return "bg-gray-500 text-white";
  }
}
