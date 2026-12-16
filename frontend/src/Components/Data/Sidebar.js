
import {
  LayoutDashboard,
  Building2,
  GraduationCap,
  FileText,
  Users,
  BookOpen,
  CalendarDays,
  UserCheck,
  ClipboardList,
  TrendingUp,
  BriefcaseBusiness,
  IndianRupee,
  BarChart3,
  Bell,
  Settings,
  UserPlus,
  ClipboardCheck,
  UserSearch,
  CalendarCheck,
  Building,
  Settings2,
} from "lucide-react";

export const Dashboard = {

  // ==================================================
  // SUPER ADMIN
  // ==================================================
  Superadmin: {
    role: "Super Administrator",

    sidebar: [
      { title: "Overview", icon: LayoutDashboard, path: "/superadmin/overview" },
      { title: "Branch Management", icon: Building2, path: "/superadmin/branches" },
      { title: "Students", icon: GraduationCap, path: "/superadmin/students" },
      { title: "Admissions", icon: FileText, path: "/superadmin/admissions" },
      { title: "Leads/Enquiries", icon: UserCheck, path: "/superadmin/leadsenquiries" },
      { title: "Courses", icon: BookOpen, path: "/superadmin/courses" },
      { title: "Batches", icon: CalendarDays, path: "/superadmin/batches" },
      { title: "Trainers", icon: Users, path: "/superadmin/trainers" },
      { title: "Attendance", icon: ClipboardList, path: "/superadmin/attendance" },
      { title: "Academic Progress", icon: TrendingUp, path: "/superadmin/academicprogress" },
      { title: "Examinations", icon: ClipboardList, path: "/superadmin/examinations" },
      { title: "HR", icon: BriefcaseBusiness, path: "/superadmin/hr" },
      { title: "Employees", icon: Users, path: "/superadmin/employees" },
      { title: "Fees", icon: IndianRupee, path: "/superadmin/fees" },
      { title: "Reports", icon: BarChart3, path: "/superadmin/reports" },
      { title: "Notification", icon:Bell, path: "/superadmin/notification"},
      { title: "Settings", icon:Settings2, path: "/superadmin/settings"}
    ],
  },

  // ==================================================
  // BRANCH MANAGER
  // ==================================================
  BranchManager: {
    role: "Branch Manager",

    sidebar: [
      { title: "Overview", icon: LayoutDashboard, path: "/branch/dashboard" },
      { title: "Students", icon: GraduationCap, path: "/branch/students" },
      { title: "Leads & Admissions", icon: UserPlus, path: "/branch/admissions" },
      { title: "Courses", icon: BookOpen, path: "/branch/courses" },
      { title: "Batches", icon: CalendarDays, path: "/branch/batches" },
      { title: "Trainers", icon: Users, path: "/branch/trainers" },
      { title: "Attendance", icon: ClipboardCheck, path: "/branch/attendance" },
      { title: "Academic Progress", icon: TrendingUp, path: "/branch/academic-progress" },
      { title: "Examinations", icon: FileText, path: "/branch/examinations" },
      { title: "Fees & Payments", icon: IndianRupee, path: "/branch/fees" },
      { title: "Employees", icon: BriefcaseBusiness, path: "/branch/employees" },
      { title: "Reports", icon: BarChart3, path: "/branch/reports" },
      { title: "Notifications", icon: Bell, path: "/branch/notifications", badge: 4 },
      { title: "Settings", icon: Settings, path: "/branch/settings" },
    ],
  },

  // ==================================================
  // HR MANAGER
  // ==================================================
  HRManager: {
    role: "HR Manager",

    sidebar: [
      { title: "Overview", icon: LayoutDashboard, path: "/hr/dashboard" },
      { title: "Job Openings", icon: BriefcaseBusiness, path: "/hr/job-openings" },
      { title: "Candidates", icon: UserSearch, path: "/hr/candidates" },
      { title: "Interviews", icon: CalendarCheck, path: "/hr/interviews" },
      { title: "Employees", icon: Users, path: "/hr/employees" },
      { title: "Departments", icon: Building, path: "/hr/departments" },
      { title: "Employee Attendance", icon: ClipboardCheck, path: "/hr/attendance" },
      { title: "Leave Management", icon: CalendarDays, path: "/hr/leave-management" },
      { title: "Reports", icon: BarChart3, path: "/hr/reports" },
      { title: "Notifications", icon: Bell, path: "/hr/notifications", badge: 4 },
      { title: "Settings", icon: Settings, path: "/hr/settings" },
    ],
  },

};
