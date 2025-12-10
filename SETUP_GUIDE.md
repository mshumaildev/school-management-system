# SETUP_GUIDE.md - Complete Setup Instructions

## Initial Project Setup

This guide walks you through setting up the School Management System from scratch.

## Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager
- Git
- AWS Account (optional, for Amplify backend)
- VS Code or your preferred code editor

## Step 1: Install Node.js

Download and install from [nodejs.org](https://nodejs.org)

Verify installation:
```bash
node --version
npm --version
```

## Step 2: Clone or Download Project

```bash
git clone https://github.com/fiftytwodays/school-management-system.git
cd school-management-system
```

Or if you have the project files locally, navigate to the project directory.

## Step 3: Install Dependencies

```bash
npm install
```

This will install all packages listed in `package.json`:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- AWS Amplify
- And other utilities

Wait for installation to complete.

## Step 4: Environment Configuration

Copy the example environment file:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your settings:
```env
# AWS Amplify Configuration (optional, for backend)
NEXT_PUBLIC_AWS_REGION=us-east-1
NEXT_PUBLIC_USER_POOL_ID=us-east-1_xxxxxxxxxxxxx
NEXT_PUBLIC_USER_POOL_WEB_CLIENT_ID=xxxxxxxxxxxxx
NEXT_PUBLIC_IDENTITY_POOL_ID=us-east-1:xxxxxxxxxxxxx
NEXT_PUBLIC_API_ENDPOINT=https://xxxx.execute-api.us-east-1.amazonaws.com

# School Configuration
NEXT_PUBLIC_SCHOOL_NAME=My School Name
NEXT_PUBLIC_SCHOOL_LOGO_URL=/logo.png
```

## Step 5: Start Development Server

```bash
npm run dev
```

Open your browser and navigate to [http://localhost:3000](http://localhost:3000)

You should see the School Management System homepage with links to all modules.

## Step 6: Explore the Application

### Available Pages

- **Home** (`/`) - Main landing page with feature overview
- **Dashboard** (`/dashboard`) - School overview with statistics
- **Students** (`/students`) - Student management and list
- **Staff** (`/staff`) - Staff member management
- **Classes** (`/classes`) - Class organization
- **Attendance** (`/attendance`) - Mark and track attendance
- **Grades** (`/grades`) - Grade entry and management
- **Login** (`/auth/login`) - Authentication (placeholder)

### Test Features

1. Navigate to the Students page and see sample data
2. Try the attendance marking interface
3. Enter grades and see automatic grading
4. Switch between pages using the navigation bar

## Step 7: Project Structure Navigation

Key directories:

- `app/` - Next.js pages and layouts
  - `dashboard/` - Dashboard page
  - `students/` - Student management pages
  - `staff/` - Staff pages
  - `classes/` - Class management
  - `attendance/` - Attendance tracking
  - `grades/` - Grade management
  - `auth/` - Authentication pages

- `components/` - Reusable React components
  - `Navbar.tsx` - Main navigation bar
  - `DashboardCard.tsx` - Statistics card component

- `lib/` - Utility functions
  - `api.ts` - API client with axios

- `types/` - TypeScript interfaces
  - `index.ts` - All data type definitions

- `public/` - Static files (logos, icons)

## Step 8: Building Your Features

### To Add a New Page

1. Create directory: `app/mynewpage/`
2. Create file: `page.tsx`
3. Write React component:
```tsx
"use client";

export default function MyNewPage() {
  return <div>My Page Content</div>;
}
```
4. Add link to Navbar in `components/Navbar.tsx`

### To Create a New Component

1. Create: `components/MyComponent.tsx`
2. Export component:
```tsx
interface MyComponentProps {
  title: string;
  value: number;
}

export default function MyComponent({ title, value }: MyComponentProps) {
  return <div>{title}: {value}</div>;
}
```
3. Import and use in pages:
```tsx
import MyComponent from "@/components/MyComponent";
```

## Step 9: Database & Backend Setup (Optional)

### Connect AWS Amplify

If you want to connect to a real backend:

```bash
npm run amplify:pull
```

This will pull Amplify configuration from your AWS account.

Then configure authentication:

1. Edit `amplify/auth.ts`
2. Uncomment the Amplify configuration
3. Update your `.env.local` with Amplify values

### Local API Development

For now, API calls in `lib/api.ts` are mocked. To enable real API:

1. Set `NEXT_PUBLIC_API_ENDPOINT` in `.env.local`
2. The axios client will automatically add auth tokens
3. Update API call URLs as needed

## Step 10: Styling

### Customize Colors

Edit `tailwind.config.ts`:

```ts
colors: {
  primary: '#1e40af',        // Blue
  secondary: '#7c3aed',      // Purple
  success: '#16a34a',        // Green
  warning: '#d97706',        // Amber
  error: '#dc2626',          // Red
}
```

### Add Custom CSS

Edit `app/globals.css` to add custom styles.

### Use Tailwind Classes

All pages use Tailwind utility classes:
```tsx
<div className="bg-white rounded-lg shadow p-6 hover:shadow-lg">
  <h1 className="text-2xl font-bold text-gray-900">Title</h1>
</div>
```

## Step 11: Development Workflow

### Commands Reference

```bash
# Start dev server
npm run dev

# Create optimized production build
npm run build

# Start production server (after build)
npm start

# Check for linting errors
npm run lint

# Pull Amplify backend
npm run amplify:pull

# Push changes to Amplify
npm run amplify:push

# Deploy to Amplify
npm run amplify:publish
```

### Hot Reload

Next.js automatically reloads when you save files. Just edit and save!

## Step 12: Debugging

### VS Code Setup

Install recommended extensions:
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin
- ESLint

### Browser DevTools

1. Open Chrome DevTools (F12)
2. Check Network tab for API calls
3. Check Console for errors
4. Use React DevTools extension

### Console Logging

```tsx
const students = [{ id: 1, name: "John" }];
console.log("Students:", students);
```

## Step 13: Testing Features

### Test Attendance

1. Navigate to `/attendance`
2. Select a date
3. Mark students as Present/Absent/Late/Leave
4. Click "Save Attendance"

### Test Grades

1. Go to `/grades`
2. Enter scores (0-100)
3. Watch grade automatically calculate (A, B, C, D, F)
4. Click "Save Grades"

### Test Navigation

Use the navbar to switch between all modules.

## Step 14: Prepare for Deployment

### Build for Production

```bash
npm run build
npm start
```

Test that the app works in production mode.

### Environment Variables for Production

Create `.env.production.local`:
```env
NEXT_PUBLIC_AWS_REGION=us-east-1
NEXT_PUBLIC_USER_POOL_ID=production-user-pool-id
NEXT_PUBLIC_API_ENDPOINT=https://production-api.example.com
```

### Deploy to Vercel

1. Push code to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Vercel auto-deploys on push

### Deploy to AWS Amplify

```bash
npm run amplify:publish
```

## Step 15: Next Development Steps

### High Priority

1. **Implement Login** - Connect `/auth/login` to Amplify Auth
2. **Create Forms** - Add Create/Edit forms for Students, Staff, Classes
3. **API Integration** - Connect pages to real backend APIs
4. **Data Persistence** - Save data to database

### Medium Priority

5. **Reports** - Add PDF/Excel export for attendance and grades
6. **Notifications** - Email alerts for important events
7. **Search & Filter** - Search for students, filter by class
8. **Bulk Upload** - CSV import for students

### Nice to Have

9. **Mobile App** - React Native version
10. **Analytics** - Dashboard charts and metrics
11. **Messaging** - Communication between teachers/parents
12. **Fee Management** - Billing system

## Troubleshooting

### Port 3000 Already in Use

```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <pid> /F

# Mac/Linux:
lsof -ti :3000 | xargs kill -9
```

### Dependencies Won't Install

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules

# Reinstall
npm install
```

### TypeScript Errors

These are normal before dependencies install:
```bash
# Install dependencies
npm install

# Or rebuild
npm run build
```

## Support Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [AWS Amplify Documentation](https://docs.amplify.aws)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## Getting Help

1. Check the README.md for overview
2. Review code comments in files
3. Check Next.js/React docs
4. Review error messages in browser console

---

Happy coding! 🎓
