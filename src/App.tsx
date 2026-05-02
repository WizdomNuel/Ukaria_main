/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { HomePage } from '@/pages/public/HomePage';
import { CoursesPage } from '@/pages/public/CoursesPage';
import { CourseDetailPage } from '@/pages/public/CourseDetailPage';
import { TeachersPage } from '@/pages/public/TeachersPage';
import { BecomeTeacherPage } from '@/pages/public/BecomeTeacherPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { StudentDashboard } from '@/pages/dashboard/student/StudentDashboard';
import { StudentCourses } from '@/pages/dashboard/student/StudentCourses';
import { StudentLiveClasses } from '@/pages/dashboard/student/StudentLiveClasses';
import { NotificationSettings } from '@/pages/dashboard/student/NotificationSettings';
import { StudentAssignments } from '@/pages/dashboard/student/StudentAssignments';
import { StudentMessages } from '@/pages/dashboard/student/StudentMessages';
import { StudentProducts } from '@/pages/dashboard/student/StudentProducts';
import { StudentProfile } from '@/pages/dashboard/student/StudentProfile';
import { TeacherDashboard } from '@/pages/dashboard/teacher/TeacherDashboard';
import { TeacherCourses } from '@/pages/dashboard/teacher/TeacherCourses';
import { TeacherAnalytics } from '@/pages/dashboard/teacher/TeacherAnalytics';
import { AdminDashboard } from '@/pages/dashboard/admin/AdminDashboard';
import { AdminTeachers } from '@/pages/dashboard/admin/AdminTeachers';
import { AdminCourses } from '@/pages/dashboard/admin/AdminCourses';
import { AdminStudents } from '@/pages/dashboard/admin/AdminStudents';
import { ParentDashboard } from '@/pages/dashboard/parent/ParentDashboard';
import { LiveSessionRoom } from '@/pages/dashboard/shared/LiveSessionRoom';
import { ContactPage } from '@/pages/public/ContactPage';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/contexts/theme-provider';
import { WelcomeScreen } from '@/components/common/WelcomeScreen';
import { TeacherAssignments } from '@/pages/dashboard/teacher/TeacherAssignments';
import { TeacherEarnings } from '@/pages/dashboard/teacher/TeacherEarnings';
import { AuthProvider } from '@/contexts/AuthContext';

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <AuthProvider>
        <BrowserRouter>
          <WelcomeScreen />
          <Toaster position="top-center" richColors />
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/courses/:id" element={<CourseDetailPage />} />
              <Route path="/teachers" element={<TeachersPage />} />
              <Route path="/become-teacher" element={<BecomeTeacherPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Shared Live Session Route (No layout) */}
            <Route path="/dashboard/live/:roomId" element={<LiveSessionRoom />} />

            {/* Student Dashboard */}
            <Route path="/dashboard/student" element={<DashboardLayout role="student" />}>
              <Route index element={<StudentDashboard />} />
              <Route path="courses" element={<StudentCourses />} />
              <Route path="live-classes" element={<StudentLiveClasses />} />
              <Route path="assignments" element={<StudentAssignments />} />
              <Route path="messages" element={<StudentMessages />} />
              <Route path="products" element={<StudentProducts />} />
              <Route path="notifications" element={<NotificationSettings />} />
              <Route path="profile" element={<StudentProfile />} />
              {/* Fallback for unimplemented routes */}
              <Route path="*" element={<div className="p-4">Page under construction</div>} />
            </Route>

            {/* Teacher Dashboard */}
            <Route path="/dashboard/teacher" element={<DashboardLayout role="teacher" />}>
              <Route index element={<TeacherDashboard />} />
              <Route path="courses" element={<TeacherCourses />} />
              <Route path="analytics" element={<TeacherAnalytics />} />
              <Route path="assignments" element={<TeacherAssignments />} />
              <Route path="earnings" element={<TeacherEarnings />} />
              <Route path="*" element={<div className="p-4">Page under construction</div>} />
            </Route>

            {/* Parent Dashboard */}
            <Route path="/dashboard/parent" element={<DashboardLayout role="parent" />}>
              <Route index element={<ParentDashboard />} />
              <Route path="*" element={<div className="p-4">Page under construction</div>} />
            </Route>

            {/* Admin Dashboard */}
            <Route path="/dashboard/admin" element={<DashboardLayout role="admin" />}>
              <Route index element={<AdminDashboard />} />
              <Route path="teachers" element={<AdminTeachers />} />
              <Route path="courses" element={<AdminCourses />} />
              <Route path="students" element={<AdminStudents />} />
              <Route path="*" element={<div className="p-4">Page under construction</div>} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
