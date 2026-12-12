import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../layout/AdminLayout";

import Login from "../pages/auth/Login";
import SplashScreen from "../components/splash/SplashScreen";
import Dashboard from "../pages/Dashboard";
import ForgetPassword from "../pages/auth/ForgetPassword";
import MainLayout from "../layout/MainLayout";
import ChangePassword from "../pages/auth/ChangePassword";
import Reports from "../pages/Reports";
import Timetable from "../pages/Timetable";
import Attendance from "../pages/Attendance";
import Setting from "../pages/Setting";
import Security from "../pages/Security";
import Students from "../pages/Students";
import Teachers from "../pages/Teachers";
import MarkSheet from "../pages/MarkSheet";
import Subjects from "../pages/Subjects";
import Classes from "../pages/Classes";
import Assessments from "../pages/Assessments";
import AIAnalytics from "../pages/AIAnalytics";
import AcademicsTerms from "../pages/AcademicsTerms";
import EnrollmentsAdmissions from "../pages/EnrollmentsAdmissions";
import StudentPromotion from "../pages/StudentPromotion";
import TradesDepartments from "../pages/TradesDepartments";
import PublicRoute from "../components/PublicRoute";
import ProtectedRoute from "../components/ProtectedRoute";
import RoleRoute from "../components/RoleRoute";
import PermissionRoute from "../components/PermissionRoute";
import RolePermissionManagement from "../pages/RolePermissionManagement";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Splash Screen route */}
      <Route path="/splash" element={<SplashScreen/>} />

      <Route path="/" element={<MainLayout />}>

          {/* Public routes */}
          <Route element={<PublicRoute />}>
              <Route path="/forget-password" element={<ForgetPassword/>} />
              <Route path="/" element={<Login />} />
              <Route path="/change-password" element={<ChangePassword />} />
          </Route>

          {/* Protected application routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<AdminLayout />}>

              {/* Dashboard */}
              <Route element={<PermissionRoute permissions={["dashboard.view"]} />}>
                <Route path="dashboard" element={<Dashboard />} />
              </Route>

              {/* Roles */}
              <Route
                element={
                  <PermissionRoute permissions={["roles.manage"]} />
                }
              >
                <Route
                  path="role-permissions"
                  element={<RolePermissionManagement />}
                />
              </Route>

              {/* Reports */}
              <Route element={<PermissionRoute permissions={["reports.view"]} />}>
                <Route path="reports" element={<Reports />} />
              </Route>

              {/* Academic management */}
              <Route element={<PermissionRoute permissions={["timetable.view"]} />}>
                <Route path="timetable" element={<Timetable />} />
              </Route>

              <Route element={<PermissionRoute permissions={["attendance.view"]} />}>
                <Route path="attendance" element={<Attendance />} />
              </Route>

              <Route element={<PermissionRoute permissions={["students.view"]} />}>
                <Route path="students" element={<Students />} />
              </Route>

              

              <Route element={<PermissionRoute permissions={["teachers.view"]} />}>
                <Route path="teachers" element={<Teachers />} />
              </Route>

              <Route element={<PermissionRoute permissions={["marksheet.view"]} />}>
                <Route path="marksheet" element={<MarkSheet />} />
              </Route>

              <Route element={<PermissionRoute permissions={["subjects.view"]} />}>
                <Route path="subjects" element={<Subjects />} />
              </Route>

              <Route element={<PermissionRoute permissions={["classes.view"]} />}>
                <Route path="classes" element={<Classes />} />
              </Route>

              <Route element={<PermissionRoute permissions={["exams.view"]} />}>
                <Route path="assessments" element={<Assessments />} />
              </Route>

              <Route element={<PermissionRoute permissions={["ai_analytics.view"]} />}>
                <Route path="ai-analytics" element={<AIAnalytics />} />
              </Route>

              <Route element={<PermissionRoute permissions={["terms.view"]} />}>
                <Route path="academics-terms" element={<AcademicsTerms />} />
              </Route>

              <Route element={<PermissionRoute permissions={["enrollments_admission.view"]} />}>
                <Route path="enrollments-admissions" element={<EnrollmentsAdmissions />} />
              </Route>

              <Route element={<PermissionRoute permissions={["student_promotions.view"]} />}>
                <Route path="student-promotion" element={<StudentPromotion />} />
              </Route>

              <Route element={<PermissionRoute permissions={["trades_departments.view"]} />}>
                <Route path="trades-departments" element={<TradesDepartments />} />
              </Route>

              {/* Admin-only pages */}
              <Route element={<RoleRoute allowedRoles={["admin"]} />}>
                <Route path="settings" element={<Setting />} />
                <Route path="security" element={<Security />} />
                <Route path="role-permissions" element={<RolePermissionManagement />} />
              </Route>

            </Route>
          </Route>
      </Route>


      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}