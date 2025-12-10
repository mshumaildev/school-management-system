# School Management System

A comprehensive school management and administration platform built with **Next.js 14**, **TypeScript**, **AWS Amplify Gen2**, and **Tailwind CSS**.

## Features

- 👥 **Student Management** - Manage student records, enrollment, and personal information
- 👨‍💼 **Staff Management** - Track staff members, qualifications, and department assignments
- 🎓 **Class Management** - Organize classes, manage capacity, and assign teachers
- 📋 **Attendance Tracking** - Mark attendance and generate reports
- 📊 **Grades Management** - Enter and track student grades and performance
- 📈 **Dashboard** - View school overview with key metrics
- 🔐 **Authentication** - Role-based access control (Admin, Teacher, Student, Parent)

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Backend**: AWS Amplify Gen2
- **State Management**: Zustand
- **Forms**: React Hook Form
- **HTTP Client**: Axios
- **Date Utils**: date-fns

## Project Structure

```
school-management-system/
├── app/                          # Next.js App Router
│   ├── dashboard/               # Dashboard page
│   ├── students/                # Student management pages
│   ├── staff/                   # Staff management pages
│   ├── classes/                 # Class management pages
│   ├── attendance/              # Attendance tracking pages
│   ├── grades/                  # Grade management pages
│   ├── auth/                    # Authentication pages
│   ├── layout.tsx              # Root layout with navbar
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
├── components/                  # Reusable React components
│   ├── Navbar.tsx              # Navigation bar
│   └── DashboardCard.tsx        # Dashboard stat card
├── lib/
│   └── api.ts                  # API client with axios
├── types/
│   └── index.ts                # TypeScript interfaces
├── amplify/                     # AWS Amplify configuration
├── public/                      # Static assets
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── next.config.js              # Next.js configuration
└── .env.local.example          # Environment variables template
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- AWS Account (for Amplify deployment)
- Git

### Installation

1. **Clone the repository** (once pushed to GitHub):
```bash
git clone https://github.com/fiftytwodays/school-management-system.git
cd school-management-system
```

2. **Install dependencies**:
```bash
npm install
```

3. **Set up environment variables**:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your AWS Amplify credentials:
```env
NEXT_PUBLIC_AWS_REGION=your-region
NEXT_PUBLIC_USER_POOL_ID=your-user-pool-id
NEXT_PUBLIC_USER_POOL_WEB_CLIENT_ID=your-client-id
NEXT_PUBLIC_API_ENDPOINT=your-api-endpoint
NEXT_PUBLIC_SCHOOL_NAME=Your School Name
```

4. **Set up AWS Amplify** (optional, for backend):
```bash
npm run amplify:pull
```

5. **Run development server**:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Pull Amplify configuration
npm run amplify:pull

# Push changes to Amplify
npm run amplify:push

# Publish to Amplify
npm run amplify:publish
```

## API Routes

Once connected to Amplify backend, the following API endpoints are available:

### Students
- `GET /api/students` - List all students
- `GET /api/students/:id` - Get student details
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Staff
- `GET /api/staff` - List all staff members
- `GET /api/staff/:id` - Get staff details
- `POST /api/staff` - Create new staff member
- `PUT /api/staff/:id` - Update staff
- `DELETE /api/staff/:id` - Delete staff

### Classes
- `GET /api/classes` - List all classes
- `GET /api/classes/:id` - Get class details
- `POST /api/classes` - Create new class
- `PUT /api/classes/:id` - Update class
- `DELETE /api/classes/:id` - Delete class

### Attendance
- `GET /api/attendance` - List attendance records
- `POST /api/attendance` - Mark attendance
- `PUT /api/attendance/:id` - Update attendance

### Grades
- `GET /api/grades` - List grades
- `POST /api/grades` - Add grades
- `PUT /api/grades/:id` - Update grades

## Authentication Flow

The app uses AWS Amplify for authentication with Cognito User Pools:

1. Users sign in via `/auth/login`
2. Tokens are stored in localStorage
3. API requests include authorization headers
4. Role-based access control determines available features

## Database Schema

### Students
```typescript
{
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  dateOfBirth?: string
  gender?: "M" | "F" | "Other"
  address?: string
  parentName?: string
  parentContact?: string
  enrollmentDate: string
  classId?: string
  createdAt: string
  updatedAt: string
}
```

### Staff
```typescript
{
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  department: "Academic" | "Admin" | "Support"
  position: string
  joinDate: string
  qualifications?: string[]
  createdAt: string
  updatedAt: string
}
```

### Classes
```typescript
{
  id: string
  name: string
  grade: string
  section: string
  classTeacherId?: string
  capacity: number
  studentCount: number
  createdAt: string
  updatedAt: string
}
```

## Styling

The app uses Tailwind CSS with a custom color theme:

- **Primary**: #1e40af (Blue)
- **Secondary**: #7c3aed (Purple)
- **Success**: #16a34a (Green)
- **Warning**: #d97706 (Amber)
- **Error**: #dc2626 (Red)

Customize colors in `tailwind.config.ts`.

## Development

### Creating New Pages

1. Create a new directory in `app/` with a `page.tsx` file
2. Use "use client" directive for interactive components
3. Import and use components from `components/`
4. Style with Tailwind CSS classes

### Creating New Components

1. Create `.tsx` file in `components/` directory
2. Export as default or named export
3. Use TypeScript for prop types
4. Import from `@/components/` using path aliases

### Adding API Endpoints

API routes can be added in `app/api/` directory once Amplify backend is set up.

## Deployment

### Deploy to AWS Amplify

```bash
# Push to GitHub first
git add .
git commit -m "Initial commit"
git push origin main

# Then deploy via Amplify Console or CLI:
npm run amplify:publish
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please create an issue in the GitHub repository.

## Next Steps

1. **Complete Amplify Setup**: Configure AWS Amplify backend with DynamoDB or RDS
2. **Implement Authentication**: Connect login/signup to Amplify Auth
3. **Add API Routes**: Create backend API endpoints for CRUD operations
4. **Build Forms**: Create forms for adding/editing students, staff, classes
5. **Add Reports**: Implement attendance and grade reports
6. **Notifications**: Add email/SMS notifications for important events
7. **Mobile App**: Consider React Native version for mobile access
8. **Testing**: Add unit and integration tests
9. **Analytics**: Integrate analytics for school metrics
10. **Documentation**: Create API documentation with Swagger/OpenAPI

---

Built with ❤️ for schools managing student data efficiently.
