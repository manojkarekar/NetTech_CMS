
import { Outlet, useLocation } from "react-router-dom";

import { Sidebar } from "../Resuable/Sidebar";
import { Topbar } from "../Resuable/Topbar";
import { Dashboard } from "../Data/Sidebar";

const CounsellorLayout = () => {

  const location = useLocation();

  const dashboardData = Dashboard.Counsellor;

  const user = {
    name: "Vikram Desai",
    designation: "Counsellor",
    initials: "VD",
    branch: "Head Office"
  };

  const currentMenu = dashboardData.sidebar.find(
    (item) => item.path === location.pathname
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#f3f7f8]">

      <Sidebar
        menuItems={dashboardData.sidebar}
        role={dashboardData.role}
        user={user}
      />

      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">

        <Topbar
          role="Counsellor"
          title={currentMenu?.title || "Dashboard"}
          user={user}
          notificationCount={4}
        />

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default CounsellorLayout;
