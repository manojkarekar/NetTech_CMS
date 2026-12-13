
// import React from "react";
import {
  createBrowserRouter,
  Navigate
} from "react-router-dom";

// Super Admin
import SuperAdminLayout from "../Components/Superadmin/SuperAdminLayout";
import SuperAdminDashboard from "../Components/Superadmin/pages/SuperAdminDashboard";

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
