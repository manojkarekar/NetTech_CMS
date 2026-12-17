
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
} from "lucide-react";

export const Dashboard = {

  // ==================================================
  // SUPER ADMIN
  // ==================================================
  Superadmin: {
    role: "Super Administrator",

    sidebar: [
      { title: "Dashboard", icon: LayoutDashboard, path: "/superadmin/dashboard" },
      { title: "Branch Management", icon: Building2, path: "/superadmin/branches" },
      { title: "Students", icon: GraduationCap, path: "/superadmin/students" },
      { title: "Admissions", icon: FileText, path: "/superadmin/admissions" },
      { title: "Leads", icon: UserCheck, path: "/superadmin/leads" },
      { title: "Courses", icon: BookOpen, path: "/superadmin/courses" },
      { title: "Batches", icon: CalendarDays, path: "/superadmin/batches" },
      { title: "Trainers", icon: Users, path: "/superadmin/trainers" },
      { title: "Attendance", icon: ClipboardList, path: "/superadmin/attendance" },
      { title: "Academic Progress", icon: TrendingUp, path: "/superadmin/academic-progress" },
      { title: "Examinations", icon: ClipboardList, path: "/superadmin/examinations" },
      { title: "HR", icon: BriefcaseBusiness, path: "/superadmin/hr" },
      { title: "Employees", icon: Users, path: "/superadmin/employees" },
      { title: "Fees", icon: IndianRupee, path: "/superadmin/fees" },
      { title: "Reports", icon: BarChart3, path: "/superadmin/reports" },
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
      { title: "Interviews", icon: CalendarCheck, path: "/hr/interviews" },
      { title: "Employees", icon: Users, path: "/hr/employees" },
      { title: "Employee Attendance", icon: ClipboardCheck, path: "/hr/attendance" },
      { title: "Admission", icon: FileText, path: "/hr/admission" },
      { title: "Leave Management", icon: CalendarDays, path: "/hr/leave-management" },
      { title: "Course and Enquiries", icon: BookOpen, path: "/hr/courseandenquire" },
      { title: "Target and Performance", icon: TrendingUp, path: "/hr/targetandperformance" },
      { title: "Reports", icon: BarChart3, path: "/hr/reports" },
      { title: "Notifications", icon: Bell, path: "/hr/notifications", badge: 4 },
      { title: "Settings", icon: Settings, path: "/hr/settings" },
    ],
  },

};
