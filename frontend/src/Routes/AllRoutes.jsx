
import {
  createBrowserRouter,
  Navigate,
} from "react-router-dom";

// ================= AUTH =================

import { ProtectedRoute } from "../features/auth/components/ProtectedRoute";
import LoginPage from "../features/auth/pages/LoginPage";
import ForgotPasswordPage from "../features/auth/pages/ForgotPasswordPage";
import ResetPasswordPage from "../features/auth/pages/ResetPasswordPage";
import RolePortalPage from "../features/auth/pages/RolePortalPage";

// ================= SUPER ADMIN =================

import SuperAdminLayout from "../Components/Superadmin/SuperAdminLayout";

import Overview from "../Components/Superadmin/pages/Overview";
import BranchManagement from "../Components/Superadmin/pages/BranchManagement";
import Students from "../Components/Superadmin/pages/Students";
import Admissions from "../Components/Superadmin/pages/Admissions";
import LeadsEnquiries from "../Components/Superadmin/pages/LeadsEnquiries";
import Courses from "../Components/Superadmin/pages/Courses";
import Batches from "../Components/Superadmin/pages/Batches";
import Trainers from "../Components/Superadmin/pages/Trainers";
import Attendance from "../Components/Superadmin/pages/Attendance";
import AcademicProgress from "../Components/Superadmin/pages/AcademicProgress";
import Examinations from "../Components/Superadmin/pages/Examinations";
import HR from "../Components/Superadmin/pages/HR";
import Employees from "../Components/Superadmin/pages/Employees";
import Fees from "../Components/Superadmin/pages/Fees";
import Reports from "../Components/Superadmin/pages/Reports";
import Notifications from "../Components/Superadmin/pages/Notification";
import Setting from "../Components/Superadmin/pages/Settings";

// ================= TRAINER =================

import TrainerLayout from "../Components/Trainer/TrainerLayout";

import TrainerOverview from "../Components/Trainer/Pages/Overview";
import MyCourses from "../Components/Trainer/Pages/Mycourses";
import MyBatches from "../Components/Trainer/Pages/Mybatches";
import MyStudents from "../Components/Trainer/Pages/Mystudents";
import ClassSchedules from "../Components/Trainer/Pages/ClassSchedules";
import TrainerAttendance from "../Components/Trainer/Pages/Attendance";
import Assignments from "../Components/Trainer/Pages/Assignments";
import TrainerExaminations from "../Components/Trainer/Pages/Examinations";
import TrainerAcademicProgress from "../Components/Trainer/Pages/Academicprogress";
import StudyMaterials from "../Components/Trainer/Pages/StudyMaterials";
import DoubtManagement from "../Components/Trainer/Pages/DoubtManagement";
import StudentFeedback from "../Components/Trainer/Pages/StudentFeedback";
import LeaveRequests from "../Components/Trainer/Pages/LeaveRequests";
import TrainerReports from "../Components/Trainer/Pages/Reports";
import TrainerNotifications from "../Components/Trainer/Pages/Notifications";
import TrainerSettings from "../Components/Trainer/Pages/Settings";

// ================= BRANCH MANAGER =================

import BranchManagerLayout from "../Components/BranchManager/BranchManagerLayout";
import BranchManagerDashboard from "../Components/BranchManager/BranchManagerDashboard";


// ================= STUDENTS =================

import StudentsLayout from "../Components/Students/StudentsLayout";

import StudentOverview from "../Components/Students/pages/Overview";
import StundentProfile from "../Components/Students/pages/MyProfile";
import StudentCourses from "../Components/Students/pages/MyCourses";
import StudentBatches from "../Components/Students/pages/MyBatches";
import StudentClassSchedule from "../Components/Students/pages/ClassSchedule";
import StudentAttendance from "../Components/Students/pages/Attendance";
import StudentAcademicProgress from "../Components/Students/pages/AcademicProgress";
import StudentAssignments from "../Components/Students/pages/Assignments";
import StudentExaminations from "../Components/Students/pages/Examinations";
import StudentStudyMaterials from "../Components/Students/pages/StudyMaterials";
import StudentDoubtManagement from "../Components/Students/pages/DoubtManagement";
import StudentLeaveRequest from "../Components/Students/pages/LeaveRequests";
import StudentFeesPayments from "../Components/Students/pages/FeesPayments";
import StudentCertificates from "../Components/Students/pages/Certificate";
import StudentNotifications from "../Components/Students/pages/Notification";
import StudentSettings from "../Components/Students/pages/Settings";

// ================= HR =================

import HRLayout from "../Components/HR/HRLayout";

import HRDashboard from "../Components/HR/pages/Dashboard";
import HRAdmission from "../Components/HR/pages/Admission";
import HRAttendance from "../Components/HR/pages/Attendance";
import HRCourseenquires from "../Components/HR/pages/Courseenquires";
import HREmployees from "../Components/HR/pages/Employees";
import HRInterviews from "../Components/HR/pages/Interviews";
import HRLeaveManagement from "../Components/HR/pages/LeaveManagement";
import HRNotifications from "../Components/HR/pages/Notifications";
import HRReports from "../Components/HR/pages/Reports";
import HRSettings from "../Components/HR/pages/Settings";
import HRTargetandPerformance from "../Components/HR/pages/TargetandPerformance";

// ================= COUNSELLOR =================

import CounsellorLayout from "../Components/Counsellor/CounsellorLayout";

import CounsellorOverview from "../Components/Counsellor/pages/Overview";
import MyLeads from "../Components/Counsellor/pages/MyLeads";
import AllEnquiries from "../Components/Counsellor/pages/AllEnquiries";
import FollowUps from "../Components/Counsellor/pages/FollowUps";
import Counselling from "../Components/Counsellor/pages/Counselling";
import CounsellorAdmissions from "../Components/Counsellor/pages/Admissions";
import StudentApplications from "../Components/Counsellor/pages/StudentApplications";
import CourseEnquiries from "../Components/Counsellor/pages/CourseEnquiries";
import TasksReminders from "../Components/Counsellor/pages/TasksReminders";
import CommunicationHistory from "../Components/Counsellor/pages/CommunicationHistory";
import TargetsPerformance from "../Components/Counsellor/pages/TargetsPerformance";
import CounsellorReports from "../Components/Counsellor/pages/Reports";
import CounsellorNotifications from "../Components/Counsellor/pages/Notifications";
import CounsellorSettings from "../Components/Counsellor/pages/Settings";


const AllRoutes = createBrowserRouter([

  // ================= AUTH =================

  {
    path: "/login",
    element: <LoginPage />,
  },

  {
    path: "/forgot-password",
    element: <ForgotPasswordPage />,
  },

  {
    path: "/reset-password",
    element: <ResetPasswordPage />,
  },

  {
    path: "/portal",
    element: (
      <ProtectedRoute>
        <RolePortalPage />
      </ProtectedRoute>
    ),
  },

  // ================= SUPER ADMIN =================

  {
    path: "/superadmin",
    element: (
      <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
        <SuperAdminLayout />
      </ProtectedRoute>
    ),

    children: [
      {
        index: true,
        element: <Navigate to="overview" replace />,
      },

      {
        path: "overview",
        element: <Overview />,
      },

      {
        path: "branches",
        element: <BranchManagement />,
      },

      {
        path: "students",
        element: <Students />,
      },

      {
        path: "admissions",
        element: <Admissions />,
      },

      {
        path: "leadsenquiries",
        element: <LeadsEnquiries />,
      },

      {
        path: "courses",
        element: <Courses />,
      },

      {
        path: "batches",
        element: <Batches />,
      },

      {
        path: "trainers",
        element: <Trainers />,
      },

      {
        path: "attendance",
        element: <Attendance />,
      },

      {
        path: "academicprogress",
        element: <AcademicProgress />,
      },

      {
        path: "examinations",
        element: <Examinations />,
      },

      {
        path: "hr",
        element: <HR />,
      },

      {
        path: "employees",
        element: <Employees />,
      },

      {
        path: "fees",
        element: <Fees />,
      },

      {
        path: "reports",
        element: <Reports />,
      },

      {
        path: "notification",
        element: <Notifications />,
      },

      {
        path: "settings",
        element: <Setting />,
      },
    ],
  },

  // ================= TRAINER =================

  {
    path: "/trainer",
    element: (
      <ProtectedRoute allowedRoles={["TRAINER", "SUPER_ADMIN"]}>
        <TrainerLayout />
      </ProtectedRoute>
    ),

    children: [
      {
        index: true,
        element: <Navigate to="overview" replace />,
      },

      {
        path: "overview",
        element: <TrainerOverview />,
      },

      {
        path: "my-courses",
        element: <MyCourses />,
      },

      {
        path: "my-batches",
        element: <MyBatches />,
      },

      {
        path: "my-students",
        element: <MyStudents />,
      },

      {
        path: "class-schedules",
        element: <ClassSchedules />,
      },

      {
        path: "attendance",
        element: <TrainerAttendance />,
      },

      {
        path: "assignments",
        element: <Assignments />,
      },

      {
        path: "examinations",
        element: <TrainerExaminations />,
      },

      {
        path: "academic-progress",
        element: <TrainerAcademicProgress />,
      },

      {
        path: "study-materials",
        element: <StudyMaterials />,
      },

      {
        path: "doubt-management",
        element: <DoubtManagement />,
      },

      {
        path: "student-feedback",
        element: <StudentFeedback />,
      },

      {
        path: "leave-requests",
        element: <LeaveRequests />,
      },

      {
        path: "reports",
        element: <TrainerReports />,
      },

      {
        path: "notifications",
        element: <TrainerNotifications />,
      },

      {
        path: "settings",
        element: <TrainerSettings />,
      },
    ],
  },

  // ================= STUDENTS =================

  {
    path: "/student",
    element: <StudentsLayout/>,

    children: [
      {
        index: true,
        element: <Navigate to="overview" replace />,
      },

      {
        path: "overview",
        element: <StudentOverview />,
      },

      {
        path: "my-profile",
        element: <StundentProfile />,
      },

      {
        path: "my-courses",
        element: <StudentCourses />,
      },

      {
        path: "my-batches",
        element: <StudentBatches />,
      },

      {
        path: "class-schedules",
        element: <StudentClassSchedule />,
      },

      {
        path: "attendance",
        element: <StudentAttendance />,
      },

      {
        path: "academic-progress",
        element: <StudentAcademicProgress />,
      },

      {
        path: "assignments",
        element: <StudentAssignments />,
      },

      {
        path: "examinations",
        element: <StudentExaminations />,
      },

      {
        path: "study-materials",
        element: <StudentStudyMaterials />,
      },

      {
        path: "doubt-management",
        element: <StudentDoubtManagement />,
      },

      {
        path: "leave-requests",
        element: <StudentLeaveRequest />,
      },

      {
        path: "fees-payments",
        element: <StudentFeesPayments />,
      },

      {
        path: "certificate",
        element: <StudentCertificates />,
      },

      {
        path: "notifications",
        element: <StudentNotifications />,
      },

      {
        path: "settings",
        element: <StudentSettings />,
      },
    ],
  },

  // ================= HR =================

  {
    path: "/hr",
    element: <HRLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="dashboard" replace />,
      },

      {
        path: "dashboard",
        element: <HRDashboard />,
      },

      {
        path: "admission",
        element: <HRAdmission />,
      },

      {
        path: "attendance",
        element: <HRAttendance />,
      },

      {
        path: "courseandenquire",
        element: <HRCourseenquires />,
      },

      {
        path: "employees",
        element: <HREmployees />,
      },

      {
        path: "interviews",
        element: <HRInterviews />,
      },

      {
        path: "leave-management",
        element: <HRLeaveManagement />,
      },

      {
        path: "notifications",
        element: <HRNotifications />,
      },

      {
        path: "reports",
        element: <HRReports />,
      },

      {
        path: "settings",
        element: <HRSettings />,
      },

      {
        path: "targetandperformance",
        element: <HRTargetandPerformance />,
      },
    ],
  },

  // ================= COUNSELLOR =================

  {
    path: "/counsellor",
    element: (
      <ProtectedRoute allowedRoles={["COUNSELLOR", "SUPER_ADMIN"]}>
        <CounsellorLayout />
      </ProtectedRoute>
    ),

    children: [
      {
        index: true,
        element: <Navigate to="overview" replace />,
      },

      {
        path: "overview",
        element: <CounsellorOverview />,
      },

      {
        path: "my-leads",
        element: <MyLeads />,
      },

      {
        path: "all-enquiries",
        element: <AllEnquiries />,
      },

      {
        path: "follow-ups",
        element: <FollowUps />,
      },

      {
        path: "counselling",
        element: <Counselling />,
      },

      {
        path: "admissions",
        element: <CounsellorAdmissions />,
      },

      {
        path: "student-applications",
        element: <StudentApplications />,
      },

      {
        path: "course-enquiries",
        element: <CourseEnquiries />,
      },

      {
        path: "tasks-reminders",
        element: <TasksReminders />,
      },

      {
        path: "communication-history",
        element: <CommunicationHistory />,
      },

      {
        path: "targets-performance",
        element: <TargetsPerformance />,
      },

      {
        path: "reports",
        element: <CounsellorReports />,
      },

      {
        path: "notifications",
        element: <CounsellorNotifications />,
      },

      {
        path: "settings",
        element: <CounsellorSettings />,
      },
    ],
  },

  // ================= BRANCH MANAGER =================
  {
    path: "/branch",
    element: (
      <ProtectedRoute allowedRoles={["BRANCH_MANAGER", "SUPER_ADMIN"]}>
        <BranchManagerLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: "dashboard", element: <BranchManagerDashboard /> },
      { path: "students", element: <Students /> },
      { path: "admissions", element: <Admissions /> },
      { path: "courses", element: <Courses /> },
      { path: "batches", element: <Batches /> },
      { path: "trainers", element: <Trainers /> },
      { path: "attendance", element: <Attendance /> },
      { path: "academic-progress", element: <AcademicProgress /> },
      { path: "examinations", element: <Examinations /> },
      { path: "fees", element: <Fees /> },
      { path: "employees", element: <Employees /> },
      { path: "reports", element: <Reports /> },
      { path: "notifications", element: <Notifications /> },
      { path: "settings", element: <Setting /> },
    ],
  },

  // ================= SALES & EMPLOYEE =================
  {
    path: "/sales/dashboard",
    element: (
      <ProtectedRoute allowedRoles={["SALES", "SUPER_ADMIN"]}>
        <RolePortalPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/employee/dashboard",
    element: (
      <ProtectedRoute allowedRoles={["EMPLOYEE", "SUPER_ADMIN"]}>
        <RolePortalPage />
      </ProtectedRoute>
    ),
  },

  // ================= DEFAULT ROUTE =================

  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },

  {
    path: "/s",
    element: <Navigate to="/login" replace />,
  },

  // ================= 404 =================

  {
    path: "*",
    element: (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        404 - Page Not Found
      </div>
    ),
  },

]);

export default AllRoutes;
