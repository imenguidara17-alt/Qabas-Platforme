import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { LandingPage } from "./screens/LandingPage";
import { AboutUsPage } from "./screens/AboutUsPage";
import { ContactUsPage } from "./screens/ContactUsPage";
import { WhyChooseUsPage } from "./screens/WhyChooseUsPage";
import { ProgramsPage } from "./screens/ProgramsPage";
import { StorePage } from "./screens/StorePage";
import { ProductDetailsPage } from "./screens/ProductDetailsPage/ProductDetailsPage";
import { ProgramDetailsPage } from "./screens/ProgramDetailsPage/ProgramDetailsPage";
import SubscriptionPage from "./screens/SubscriptionPage/SubscriptionPage";
import { BlogsPage } from "./screens/BlogsPage/BlogsPage";
import { BlogDetailPage } from "./screens/BlogDetailPage/BlogDetailPage";
import { SignUpPage } from "./screens/SignUpPage";
import { SignInPage } from "./screens/SignInPage";
import { KidDashboardLayout } from "./dashboard/Student";
import ParentDashboard from "./dashboard/Parent";
import InscriptionPage from "./dashboard/Parent/inscription";
import MesEnfants from "./dashboard/Parent/mes-enfants";
import MessagesPage from "./dashboard/Parent/messages";
import MonComptePage from "./dashboard/Parent/mon-compte";
import NotificationsPage from "./dashboard/Parent/notifications";
import PaiementsPage from "./dashboard/Parent/paiements";
import PlanningPage from "./dashboard/Parent/planning";
import TemoignagesPage from "./dashboard/Parent/temoignages";
import {
  TeacherDashboardLayout,
  TeacherOverview,
  Programs,
  TeacherProgramModule,
  TeacherCalendar,
  TeacherStudents,
  TeacherAnalytics,
  TeacherMessages,
  TeacherSettings,
} from "./dashboard/Teacher";
import AdminOverview from "./dashboard/Admin";
import AdminAnalytics from "./dashboard/Admin/analytics";
import AdminBoutique from "./dashboard/Admin/boutique";
import AdminContent from "./dashboard/Admin/content";
import AdminMaintenance from "./dashboard/Admin/maintenance";
import AdminNotifications from "./dashboard/Admin/notifications";
import AdminOrders from "./dashboard/Admin/orders";
import AdminPayments from "./dashboard/Admin/payments";
import AdminProfile from "./dashboard/Admin/profile";
import AdminPrograms from "./dashboard/Admin/programs";
import AdminRoles from "./dashboard/Admin/roles";
import AdminSessions from "./dashboard/Admin/sessions";
import AdminSettings from "./dashboard/Admin/settings";
import AdminSubscriptions from "./dashboard/Admin/subscriptions";
import AdminUsers from "./dashboard/Admin/users";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { KidProvider } from "./context/KidContext";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <AuthProvider>
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/programs/:programId" element={<ProgramDetailsPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/products/:productId" element={<ProductDetailsPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/subscription" element={<SubscriptionPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blogs/:id" element={<BlogDetailPage />} />
        
        {/* Dashboard Routes - Protected */}
        <Route
          path="/dashboard/teacher/*"
          element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <TeacherDashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<TeacherOverview />} />
          <Route path="programs" element={<Programs />} />
          <Route path="programs/:programId" element={<TeacherProgramModule />} />
          <Route path="calendar" element={<TeacherCalendar />} />
          <Route path="students" element={<TeacherStudents />} />
          <Route path="analytics" element={<TeacherAnalytics />} />
          <Route path="messages" element={<TeacherMessages />} />
          <Route path="settings" element={<TeacherSettings />} />
          <Route path="*" element={<Navigate to="/dashboard/teacher" replace />} />
        </Route>
        <Route
          path="/dashboard/admin/*"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Outlet />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminOverview />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="boutique" element={<AdminBoutique />} />
          <Route path="content" element={<AdminContent />} />
          <Route path="maintenance" element={<AdminMaintenance />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="payments" element={<AdminPayments />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="programs" element={<AdminPrograms />} />
          <Route path="roles" element={<AdminRoles />} />
          <Route path="sessions" element={<AdminSessions />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="subscriptions" element={<AdminSubscriptions />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="*" element={<Navigate to="/dashboard/admin" replace />} />
        </Route>
        <Route
          path="/dashboard/parent/*"
          element={
            <ProtectedRoute allowedRoles={["parent"]}>
              <Outlet />
            </ProtectedRoute>
          }
        >
          <Route index element={<ParentDashboard />} />
          <Route path="mes-enfants" element={<MesEnfants />} />
          <Route path="planning" element={<PlanningPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="paiements" element={<PaiementsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="mon-compte" element={<MonComptePage />} />
          <Route path="inscription" element={<InscriptionPage />} />
          <Route path="temoignages" element={<TemoignagesPage />} />
          <Route path="*" element={<Navigate to="/dashboard/parent" replace />} />
        </Route>
        <Route
          path="/dashboard/student"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <KidProvider>
                <KidDashboardLayout />
              </KidProvider>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/kid"
          element={
            <ProtectedRoute allowedRoles={["student", "parent"]}>
              <KidProvider>
                <KidDashboardLayout />
              </KidProvider>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
    </AuthProvider>
  </StrictMode>,
);
