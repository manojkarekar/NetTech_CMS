
import {
  createBrowserRouter,
  Navigate
} from "react-router-dom";

// ================= SUPER ADMIN =================
import SuperAdminLayout from "../Components/Superadmin/SuperAdminLayout";
import SuperAdminDashboard from "../Components/Superadmin/pages/SuperAdminDashboard";

// ================= HR LAYOUT =================
import HRLayout from "../Components/HR/HRLayout";

// ================= HR PAGES =================
import HRDashboard from "../Components/HR/pages/Dashboard";
import Admission from "../Components/HR/pages/Admission";
import Attendance from "../Components/HR/pages/Attendance";
import Courseenquires from "../Components/HR/pages/Courseenquires";
import Employees from "../Components/HR/pages/Employees";
import Interviews from "../Components/HR/pages/Interviews";
import LeaveManagement from "../Components/HR/pages/LeaveManagement";
import Notifications from "../Components/HR/pages/Notifications";
import Reports from "../Components/HR/pages/Reports";
import Settings from "../Components/HR/pages/Settings";
import TargetandPerformance from "../Components/HR/pages/TargetandPerformance";



const AllRoutes = createBrowserRouter([

  // ================= SUPER ADMIN =================
  {
    path: "/superadmin",
    element: <SuperAdminLayout />,
    children: [

      {
        index: true,
        element: <Navigate to="dashboard" replace />
      },

      {
        path: "dashboard",
        element: <SuperAdminDashboard />
      }

    ]
  },

  // ================= HR =================
  {
    path: "/hr",
    element: <HRLayout />,
    children: [

      {
        index: true,
        element: <Navigate to="dashboard" replace />
      },

      {
        path: "dashboard",
        element: <HRDashboard />
      },

      {
        path: "admission",
        element: <Admission />
      },

      {
        path: "attendance",
        element: <Attendance />
      },

      {
        path: "courseandenquire",
        element: <Courseenquires />
      },

      {
        path: "employees",
        element: <Employees />
      },

      {
        path: "interviews",
        element: <Interviews />
      },

      {
        path: "leave-management",
        element: <LeaveManagement />
      },

      {
        path: "notifications",
        element: <Notifications />
      },

      {
        path: "reports",
        element: <Reports />
      },

      {
        path: "settings",
        element: <Settings />
      },

      {
        path: "targetandperformance",
        element: <TargetandPerformance />
      }

    ]
  },

  // ================= DEFAULT ROUTE =================
  {
    path: "/",
    element: <Navigate to="/superadmin/dashboard" replace />
  },

  // ================= 404 =================
  {
    path: "*",
    element: (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        404 - Page Not Found
      </div>
    )
  }

]);

export default AllRoutes;
