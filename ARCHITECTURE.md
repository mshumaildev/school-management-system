# 📊 Project Architecture & Diagrams

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    SCHOOL MANAGEMENT SYSTEM                     │
│                      (Next.js + AWS Amplify)                    │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│                      PRESENTATION LAYER                          │
│                      (Next.js 14 + React)                        │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │   Home      │  │ Dashboard   │  │ Navigation  │             │
│  │   Page      │  │   Page      │  │   (Navbar)  │             │
│  └─────────────┘  └─────────────┘  └─────────────┘             │
│                                                                  │
│  ┌─────────────────────────────────────────────────────┐       │
│  │                   Pages (9 total)                   │       │
│  ├─────────────────────────────────────────────────────┤       │
│  │ • Students    • Staff      • Classes                │       │
│  │ • Attendance  • Grades     • Auth (Login)           │       │
│  │ • Dashboard   • Home                                │       │
│  └─────────────────────────────────────────────────────┘       │
│                                                                  │
│  ┌──────────────────┐    ┌──────────────────┐                  │
│  │   Components     │    │   Type Safety    │                  │
│  │ • Navbar         │    │ • TypeScript     │                  │
│  │ • DashboardCard  │    │ • Interfaces     │                  │
│  │ • Forms (ready)  │    │ • Strict Mode    │                  │
│  └──────────────────┘    └──────────────────┘                  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
                              ↓
                         ┌─────────────┐
                         │  lib/api.ts │
                         │ (Axios)     │
                         └─────────────┘
                              ↓
┌──────────────────────────────────────────────────────────────────┐
│                      SERVICE LAYER                               │
│                  (API Client + Interceptors)                     │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────┐       │
│  │  API Client (Axios)                                │       │
│  │  • Request interceptor (add auth token)             │       │
│  │  • Response interceptor (error handling)            │       │
│  │  • Base URL configuration                          │       │
│  └──────────────────────────────────────────────────────┘       │
│                                                                  │
│  ┌──────────────────────────────────────────────────────┐       │
│  │  API Endpoints (Ready for Backend)                  │       │
│  │  GET  /api/students          POST /api/students     │       │
│  │  PUT  /api/students/:id      DELETE /api/students/:id       │
│  │  GET  /api/staff             POST /api/staff        │       │
│  │  PUT  /api/staff/:id         DELETE /api/staff/:id  │       │
│  │  GET  /api/classes           POST /api/classes      │       │
│  │  GET  /api/attendance        POST /api/attendance   │       │
│  │  GET  /api/grades            POST /api/grades       │       │
│  └──────────────────────────────────────────────────────┘       │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
                              ↓
                    ┌──────────────────┐
                    │  Authentication  │
                    │ (AWS Cognito)    │
                    └──────────────────┘
                              ↓
┌──────────────────────────────────────────────────────────────────┐
│                      BACKEND LAYER                               │
│                   (AWS Amplify + Lambda)                         │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────┐    ┌──────────────────┐                  │
│  │  Authentication  │    │   API Gateway    │                  │
│  │  (Cognito)       │    │  (AppSync)       │                  │
│  └──────────────────┘    └──────────────────┘                  │
│                                                                  │
│  ┌────────────────────────────────────┐                        │
│  │     GraphQL API / REST API         │                        │
│  │  • Student resolver                │                        │
│  │  • Staff resolver                  │                        │
│  │  • Class resolver                  │                        │
│  │  • Attendance resolver             │                        │
│  │  • Grade resolver                  │                        │
│  └────────────────────────────────────┘                        │
│                                                                  │
│  ┌────────────────────────────────────┐                        │
│  │     Business Logic (Lambda)        │                        │
│  │  • Validate input data             │                        │
│  │  • Apply business rules            │                        │
│  │  • Calculate grades                │                        │
│  │  • Generate reports                │                        │
│  └────────────────────────────────────┘                        │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
                              ↓
┌──────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                  │
│                  (Database & Storage)                            │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────┐    ┌──────────────────┐                  │
│  │    DynamoDB      │    │      RDS         │                  │
│  │   or            │    │  (PostgreSQL)    │                  │
│  │   Serverless SQL │    │                  │                  │
│  └──────────────────┘    └──────────────────┘                  │
│                                                                  │
│  ┌────────────────────────────────────┐                        │
│  │     Database Tables                │                        │
│  │  • Students                        │                        │
│  │  • Staff                           │                        │
│  │  • Classes                         │                        │
│  │  • Attendance                      │                        │
│  │  • Grades                          │                        │
│  │  • Users                           │                        │
│  └────────────────────────────────────┘                        │
│                                                                  │
│  ┌──────────────────┐    ┌──────────────────┐                  │
│  │   S3 Storage     │    │    CloudWatch    │                  │
│  │  (Documents)     │    │   (Logging)      │                  │
│  └──────────────────┘    └──────────────────┘                  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                      USER INTERACTION                           │
│                   (Click, Submit Form, etc)                     │
└─────────────────┬───────────────────────────────────────────────┘
                  │
                  ↓
        ┌─────────────────────┐
        │  React Component    │
        │ (Students Page)     │
        └────────┬────────────┘
                 │
                 ↓
    ┌────────────────────────────┐
    │  State Management (Zustand)│
    │  setState(loading: true)   │
    └────────┬───────────────────┘
             │
             ↓
  ┌──────────────────────────────┐
  │    API Call (axios)          │
  │  GET /api/students           │
  └────────┬─────────────────────┘
           │
           ↓ (with auth token)
  ┌──────────────────────────────┐
  │   HTTP Request to Backend    │
  └────────┬─────────────────────┘
           │
           ↓
  ┌──────────────────────────────┐
  │  Backend Processing          │
  │  • Validate token            │
  │  • Check permissions         │
  │  • Query database            │
  └────────┬─────────────────────┘
           │
           ↓
  ┌──────────────────────────────┐
  │  Database Query              │
  │  SELECT * FROM students      │
  └────────┬─────────────────────┘
           │
           ↓
  ┌──────────────────────────────┐
  │  HTTP Response               │
  │  { status: 200, data: [...]}│
  └────────┬─────────────────────┘
           │
           ↓
  ┌──────────────────────────────┐
  │  Response Interceptor        │
  │  • Handle errors             │
  │  • Format data               │
  └────────┬─────────────────────┘
           │
           ↓
  ┌──────────────────────────────┐
  │  Update Component State      │
  │  setState(data: students)    │
  │  setState(loading: false)    │
  └────────┬─────────────────────┘
           │
           ↓
  ┌──────────────────────────────┐
  │  Re-render Component         │
  │  Display student list        │
  └────────┬─────────────────────┘
           │
           ↓
  ┌──────────────────────────────┐
  │  User Sees Updated UI        │
  └──────────────────────────────┘
```

---

## Component Tree

```
<RootLayout>
├── <Navbar>
│   ├── Logo
│   ├── Nav Links
│   │   ├── Dashboard
│   │   ├── Students
│   │   ├── Staff
│   │   ├── Classes
│   │   ├── Attendance
│   │   ├── Grades
│   │   └── Logout
│   └── Mobile Menu Toggle
│
├── <main>
│   ├── HomePage
│   │   └── FeatureCard x6
│   │
│   ├── DashboardPage
│   │   ├── <DashboardCard> (Students)
│   │   ├── <DashboardCard> (Staff)
│   │   ├── <DashboardCard> (Classes)
│   │   ├── <DashboardCard> (Attendance)
│   │   └── <ActivityItem> x4
│   │
│   ├── StudentsPage
│   │   ├── Add Student Button
│   │   └── StudentTable
│   │       └── StudentRow x N
│   │
│   ├── StaffPage
│   │   ├── Add Staff Button
│   │   └── StaffTable
│   │       └── StaffRow x N
│   │
│   ├── ClassesPage
│   │   ├── Add Class Button
│   │   └── ClassCard x N
│   │       ├── Class Info
│   │       └── Capacity Bar
│   │
│   ├── AttendancePage
│   │   ├── Date Picker
│   │   └── AttendanceTable
│   │       └── AttendanceRow x N
│   │
│   ├── GradesPage
│   │   └── GradeTable
│   │       └── GradeRow x N
│   │
│   └── LoginPage
│       ├── Email Input
│       ├── Password Input
│       └── Login Button
│
└── <footer>
    └── Copyright Info
```

---

## State Management Flow

```
┌──────────────────────────────────────┐
│     Zustand Store (auth.ts)          │
│                                      │
│  const authStore = create((set) => { │
│    user: null,                       │
│    token: null,                      │
│    isLoading: false,                 │
│    login: (email, pwd) => {...},     │
│    logout: () => {...},              │
│    setUser: (user) => {...}          │
│  })                                  │
└──────────────────────────────────────┘
                 ↑
                 │
      (subscribe in components)
                 │
        ┌────────┴────────┐
        │                 │
        ↓                 ↓
  ┌──────────┐      ┌──────────┐
  │ Component│      │ Component│
  │ A        │      │ B        │
  └──────────┘      └──────────┘
```

---

## Database Schema (GraphQL)

```graphql
type Student @model {
  id: ID!
  firstName: String!
  lastName: String!
  email: String!
  phone: String
  dateOfBirth: String
  gender: String
  enrollmentDate: String!
  classId: ID!
  class: SchoolClass @hasOne
  attendance: [Attendance] @hasMany
  grades: [Grade] @hasMany
  createdAt: String!
  updatedAt: String!
}

type Staff @model {
  id: ID!
  firstName: String!
  lastName: String!
  email: String!
  phone: String!
  department: String!
  position: String!
  joinDate: String!
  createdAt: String!
  updatedAt: String!
}

type SchoolClass @model {
  id: ID!
  name: String!
  grade: String!
  section: String!
  classTeacherId: ID
  capacity: Int!
  studentCount: Int!
  students: [Student] @hasMany
  attendance: [Attendance] @hasMany
  grades: [Grade] @hasMany
  createdAt: String!
  updatedAt: String!
}

type Attendance @model {
  id: ID!
  studentId: ID!
  classId: ID!
  date: String!
  status: String! # Present, Absent, Late, Leave
  notes: String
  student: Student @belongsTo
  class: SchoolClass @belongsTo
  createdAt: String!
  updatedAt: String!
}

type Grade @model {
  id: ID!
  studentId: ID!
  classId: ID!
  subjectId: ID!
  score: Int!
  maxScore: Int!
  gradeLevel: String! # A, B, C, D, F
  semester: String!
  academicYear: String!
  student: Student @belongsTo
  class: SchoolClass @belongsTo
  createdAt: String!
  updatedAt: String!
}
```

---

## Folder Structure with Dependencies

```
school-management-system/
│
├── public/                 # Static files
│   └── (favicon, logo, images)
│
├── app/                    # Next.js Pages (depends on components, types, lib)
│   ├── layout.tsx         # Uses: Navbar
│   ├── page.tsx           # Uses: Link component
│   ├── globals.css        # Global styles
│   ├── dashboard/         # Uses: DashboardCard
│   ├── students/          # Uses: Link, types/Student
│   ├── staff/             # Uses: Link, types/Staff
│   ├── classes/           # Uses: Link, types/Class
│   ├── attendance/        # Uses: Link, types/Attendance
│   ├── grades/            # Uses: Link, types/Grade
│   └── auth/login/        # Uses: Link
│
├── components/            # Reusable components
│   ├── Navbar.tsx        # Used by: app/layout.tsx
│   └── DashboardCard.tsx  # Used by: app/dashboard/page.tsx
│
├── lib/                   # Utilities
│   └── api.ts            # Used by: all pages (for API calls)
│
├── types/                # Type definitions
│   └── index.ts          # Used by: all pages, lib/api.ts
│
├── amplify/              # Backend configuration
│   ├── auth.ts          # Authentication setup
│   └── schema.graphql    # Database schema
│
├── Configuration Files
│   ├── package.json      # Dependencies
│   ├── tsconfig.json     # TypeScript
│   ├── next.config.js    # Next.js
│   ├── tailwind.config.ts # Tailwind
│   └── postcss.config.js # CSS processing
│
└── Documentation
    ├── README.md                # Project overview
    ├── SETUP_GUIDE.md          # Setup instructions
    ├── PROJECT_SUMMARY.md      # Detailed summary
    ├── DEVELOPMENT_ROADMAP.md  # Development plan
    ├── COMPLETION_SUMMARY.md   # What's been done
    └── ARCHITECTURE.md         # This file
```

---

## Technology Stack Visual

```
┌─────────────────────────────────────────────────────────┐
│                   TECH STACK                            │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Frontend Layer                                         │
│  ┌──────────────────────────────────────────┐          │
│  │ Next.js 14 | React 18 | TypeScript 5.3  │          │
│  │ Tailwind CSS | Zustand | React Hook Form│          │
│  └──────────────────────────────────────────┘          │
│                                                         │
│  API & Communication Layer                             │
│  ┌──────────────────────────────────────────┐          │
│  │ Axios | REST/GraphQL | Authentication   │          │
│  └──────────────────────────────────────────┘          │
│                                                         │
│  Backend Layer                                          │
│  ┌──────────────────────────────────────────┐          │
│  │ AWS Amplify | AWS AppSync | AWS Lambda  │          │
│  │ Cognito User Pools | API Gateway        │          │
│  └──────────────────────────────────────────┘          │
│                                                         │
│  Data Layer                                             │
│  ┌──────────────────────────────────────────┐          │
│  │ DynamoDB | RDS | S3 Storage              │          │
│  └──────────────────────────────────────────┘          │
│                                                         │
│  Development Tools                                      │
│  ┌──────────────────────────────────────────┐          │
│  │ Node.js | npm | Git | VS Code           │          │
│  │ ESLint | TypeScript Compiler             │          │
│  └──────────────────────────────────────────┘          │
│                                                         │
│  Deployment                                             │
│  ┌──────────────────────────────────────────┐          │
│  │ Vercel | AWS Amplify | CloudFront        │          │
│  └──────────────────────────────────────────┘          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Deployment Architecture

```
┌───────────────────────────────────────────────────────────┐
│            DEPLOYMENT OPTIONS                            │
├───────────────────────────────────────────────────────────┤
│                                                           │
│  Option 1: Vercel (Recommended for Next.js)             │
│  ┌─────────────────────────────────────────────┐        │
│  │ GitHub Repo → Vercel CI/CD → CDN Worldwide│        │
│  │ Auto-scaling, analytics, preview deploys  │        │
│  └─────────────────────────────────────────────┘        │
│                                                           │
│  Option 2: AWS Amplify                                   │
│  ┌─────────────────────────────────────────────┐        │
│  │ Frontend: Amplify Hosting                  │        │
│  │ Backend: Amplify Gen2 (Lambda + AppSync)   │        │
│  │ Database: DynamoDB or RDS                  │        │
│  │ CI/CD integrated with GitHub               │        │
│  └─────────────────────────────────────────────┘        │
│                                                           │
│  Option 3: Self-Hosted                                   │
│  ┌─────────────────────────────────────────────┐        │
│  │ Linux Server → Node.js + PM2               │        │
│  │ Nginx reverse proxy                        │        │
│  │ SSL via Let's Encrypt                      │        │
│  │ PostgreSQL Database                        │        │
│  └─────────────────────────────────────────────┘        │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

---

## Development Workflow

```
Developer
    ↓
┌─────────────────────┐
│ Create Feature      │
│ Branch              │
└────────┬────────────┘
         ↓
┌─────────────────────┐
│ Make Code Changes   │
│ npm run dev         │
└────────┬────────────┘
         ↓
┌─────────────────────┐
│ Test Locally        │
│ npm run lint        │
│ npm run build       │
└────────┬────────────┘
         ↓
┌─────────────────────┐
│ Commit & Push       │
│ git push origin     │
└────────┬────────────┘
         ↓
┌─────────────────────┐
│ GitHub PR          │
│ Code Review        │
└────────┬────────────┘
         ↓
┌─────────────────────┐
│ Merge to Main       │
│ Trigger CI/CD       │
└────────┬────────────┘
         ↓
┌─────────────────────┐
│ Auto Deploy         │
│ to Production       │
└────────┬────────────┘
         ↓
Live Application
```

---

This architecture provides a scalable, maintainable foundation for the School Management System with clear separation of concerns and modern best practices.
