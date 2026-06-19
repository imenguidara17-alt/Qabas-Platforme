# Dashboard Structure & Authentication Flow

## Overview
A complete multi-role dashboard system has been implemented with protected routes and automatic redirection based on user roles.

---

## 📁 Folder Structure

```
Frontend/src/
├── screens/
│   ├── Dashboard/
│   │   ├── Admin/
│   │   │   ├── AdminDashboard.tsx
│   │   │   └── index.ts
│   │   ├── Teacher/
│   │   │   ├── TeacherDashboard.tsx
│   │   │   └── index.ts
│   │   ├── Parent/
│   │   │   ├── ParentDashboard.tsx
│   │   │   └── index.ts
│   │   ├── Student/
│   │   │   ├── StudentDashboard.tsx
│   │   │   └── index.ts
│   │   └── index.ts
├── components/
│   └── ProtectedRoute.tsx (New)
├── context/
│   └── AuthContext.tsx (Updated - added getDashboardRoute)
├── services/
│   └── authService.ts (Unchanged)
└── index.tsx (Updated - added dashboard routes)
```

---

## 🔐 Protected Routes

The `ProtectedRoute` component (`src/components/ProtectedRoute.tsx`) handles:
- **Authentication check**: Redirects unauthenticated users to `/signin`
- **Loading state**: Shows a loading spinner while auth state rehydrates
- **Role-based access**: Restricts dashboard access to authorized roles only
- **Fallback redirect**: Sends unauthorized users to home page

### Usage:
```tsx
<Route
  path="/dashboard/admin"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
```

---

## 📍 Dashboard Routes

| Role    | Route                | Component           |
|---------|-------------------|-------------------|
| Admin   | `/dashboard/admin`    | AdminDashboard      |
| Teacher | `/dashboard/teacher`  | TeacherDashboard    |
| Parent  | `/dashboard/parent`   | ParentDashboard     |
| Student | `/dashboard/student`  | StudentDashboard    |

---

## 🔄 Authentication Flow

### 1. User Signs In
```
SignInPage.tsx → authService.login() → Backend API
```

### 2. Success: Store Credentials
```
Backend returns: { token, user }
                    ↓
            useAuth().login(token, user)
                    ↓
         localStorage stores both
                    ↓
          AuthContext updates state
```

### 3. Redirect to Dashboard
```
redirectByRole(user.role) based on:
- user.role === "admin"    → /dashboard/admin
- user.role === "teacher"  → /dashboard/teacher
- user.role === "parent"   → /dashboard/parent
- user.role === "student"  → /dashboard/student
```

### 4. Dashboard Access
```
ProtectedRoute component:
  - Checks localStorage for token/user
  - Validates role matches route
  - Renders dashboard or redirects
```

---

## 📝 User Data Structure

From backend `UserData` interface:
```typescript
{
  _id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  nationality: string;
  role: "admin" | "teacher" | "parent" | "student";
  parent: string | null;  // Reference to parent user (for students)
  createdAt: string;
  updatedAt: string;
}
```

---

## 🎯 Auth Context Methods

### New Helper: `getDashboardRoute()`
Returns the appropriate dashboard path based on user role:
```typescript
const { getDashboardRoute } = useAuth();
const dashboardPath = getDashboardRoute();
// Result: "/dashboard/admin", "/dashboard/teacher", etc.
```

### Existing Helpers
```typescript
const {
  user,              // UserData | null
  token,             // JWT string | null
  isAuthenticated,   // boolean
  isAdmin,           // boolean (role === "admin")
  isTeacher,         // boolean (role === "teacher")
  isParent,          // boolean (role === "parent")
  isStudent,         // boolean (role === "student")
  login,             // (token, user) => void
  logout,            // () => void
  loading,           // boolean
} = useAuth();
```

---

## 🏗️ Dashboard Components Overview

### AdminDashboard
- User Management
- Teachers Management
- Programs Management
- Reports & Analytics
- Settings

### TeacherDashboard
- My Schedule
- My Classes
- Course Materials
- Student Progress
- Quick stats (classes, students, sessions, rating)

### ParentDashboard
- My Children
- Learning Progress
- Achievements
- Messages
- Quick stats (children, programs, lessons, progress %)

### StudentDashboard
- My Lessons
- My Schedule
- My Achievements
- Daily Challenges
- Quick stats (level, lessons done, badges, streak)

---

## 🔧 Session Persistence

When a user closes and reopens the app:

1. `AuthProvider` mounts
2. Checks `localStorage` for stored `auth_token` and `auth_user`
3. If both exist, restores auth state without requiring login
4. If user navigates to `/dashboard/teacher`:
   - `ProtectedRoute` checks `loading` flag
   - Once loading completes, validates token exists
   - Dashboard renders if all checks pass

---

## 📋 Next Steps (Optional Enhancements)

1. **Add middleware** for API requests (auto-include Authorization header)
2. **Token refresh logic** (handle JWT expiration)
3. **Dashboard navigation** (sidebar with role-specific menu)
4. **Profile pages** (edit user details by role)
5. **Logout cleanup** (clear localStorage and redirect)
6. **Error boundaries** (handle loading failures gracefully)

---

## ✅ Testing the Setup

1. **Sign up** a user with role `student`
2. **Sign in** → should redirect to `/dashboard/student`
3. **Manually navigate** to `/dashboard/teacher` → redirected to `/` (unauthorized)
4. **Refresh page** → persists session (localStorage check)
5. **Logout** → clears storage, redirects to home

---

## 🐛 Common Issues & Fixes

### Issue: Blank page at dashboard
- Check browser console for errors
- Verify user token is valid in localStorage
- Ensure `<AuthProvider>` wraps entire app

### Issue: Redirects to signin unexpectedly
- Token may have expired (add refresh logic)
- User data missing from localStorage (clear storage, login again)

### Issue: Wrong dashboard shows
- Check backend response includes correct `role` field
- Verify `redirectByRole()` switch statement matches role values

---

## 📚 Related Files

- **Auth Service**: `src/services/authService.ts`
- **Auth Context**: `src/context/AuthContext.tsx`
- **Protected Route**: `src/components/ProtectedRoute.tsx`
- **Routes Definition**: `src/index.tsx`
- **Sign In Page**: `src/screens/SignInPage/SignInPage.tsx`
