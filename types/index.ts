// types/index.ts
export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: "M" | "F" | "Other";
  address?: string;
  parentName?: string;
  parentContact?: string;
  enrollmentDate: string;
  classId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Staff {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: "Academic" | "Admin" | "Support";
  position: string;
  joinDate: string;
  qualifications?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SchoolClass {
  id: string;
  name: string;
  grade: string;
  section: string;
  classTeacherId?: string;
  capacity: number;
  studentCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: "Present" | "Absent" | "Late" | "Leave";
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Grade {
  id: string;
  studentId: string;
  classId: string;
  subjectId: string;
  score: number;
  maxScore: number;
  gradeLevel: "A" | "B" | "C" | "D" | "F";
  semester: string;
  academicYear: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  role: "Admin" | "Teacher" | "Student" | "Parent";
  createdAt: string;
  updatedAt: string;
}
