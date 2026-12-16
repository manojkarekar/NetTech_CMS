
// import React from "react";
import {
  createBrowserRouter,
  Navigate
} from "react-router-dom";

// Super Admin
import SuperAdminLayout from "../Components/Superadmin/SuperAdminLayout";
import Overview from "../Components/Superadmin/pages/Overview";
import BranchManagement from "../Components/Superadmin/pages/BranchManagement"
import Students from "../Components/Superadmin/pages/Students";
import Admissions from "../Components/Superadmin/pages/Admissions";
import Leads from "../Components/Superadmin/pages/LeadsEnquiries";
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
import LeadsEnquiries from "../Components/Superadmin/pages/LeadsEnquiries";


const AllRoutes = createBrowserRouter([

  // ================= SUPER ADMIN =================
  {
    path: "/superadmin",
    element: <SuperAdminLayout />,
    children: [

      {
        index: true,
        element: <Navigate to="overview" replace />
      },

      {
        path: "overview",
        element: <Overview />
      },

      {
        path: "branches",
        element: <BranchManagement />
      },

      {
        path: "students",
        element: <Students />
      },

      {
        path: "admissions",
        element: <Admissions />
      },

      {
        path: "leadsenquiries",
        element: <LeadsEnquiries />
      },

      
      {
        path: "courses",
        element: <Courses />
      },

      {
        path: "batches",
        element: <Batches />
      },

      {
        path: "trainers",
        element: <Trainers />
      },
      
      {
        path: "attendance",
        element: <Attendance />
      },

      {
        path: "academicprogress",
        element: <AcademicProgress />
      },

      {
        path: "examinations",
        element: <Examinations />
      },

      {
        path: "hr",
        element: <HR />
      },

      {
        path: "employees",
        element: <Employees/>
      },

      {
        path: "fees",
        element: <Fees/>
      },

      {
        path: "reports",
        element: <Reports/>
      },
      
      {
        path: "notification",
        element: <Notifications/>
      },

      {
        path: "settings",
        element: <Setting/>
      },
    ]
  },

  // ================= DEFAULT ROUTE =================
  {
    path: "/",
    element: <Navigate to="/superadmin/Overview" replace />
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
