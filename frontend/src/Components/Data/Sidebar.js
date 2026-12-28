import {
  LayoutDashboard, Building2, GraduationCap, FileText, Users, BookOpen, CalendarDays, UserCheck, ClipboardList, TrendingUp, BriefcaseBusiness, IndianRupee, BarChart3, Bell, Settings, UserPlus, ClipboardCheck, UserSearch, CalendarCheck, Building, Settings2, ChartNoAxesCombined, MessageCircleQuestion, CalendarClock, FolderOpen,
  NotebookPen, Star, User, Wallet, Certificate, MessageSquare,
  CircleX,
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
      { title: "Notification", icon: Bell, path: "/superadmin/notification" },
      { title: "Settings", icon: Settings2, path: "/superadmin/settings" }
    ],
  },

  // ==================================================
  // BRANCH MANAGER
  // ==================================================
  BranchManager: {
    role: "Branch Manager",

    sidebar: [
      { title: "Overview", icon: LayoutDashboard, path: "/branch-manager/overview" },
      { title: "Students", icon: GraduationCap, path: "/branch-manager/students" },
      { title: "Admissions", icon: UserPlus, path: "/branch-manager/addmissions" },
      { title: "Leads", icon: CircleX, path: "/branch-manager/leads" },
      { title: "Courses", icon: BookOpen, path: "/branch-manager/courses" },
      { title: "Batches", icon: CalendarDays, path: "/branch-manager/batches" },
      { title: "Trainers", icon: Users, path: "/branch-manager/trainers" },
      { title: "Attendance", icon: ClipboardCheck, path: "/branch-manager/attendance" },
      { title: "Academic Progress", icon: TrendingUp, path: "/branch-manager/academic-progress" },
      { title: "Examinations", icon: FileText, path: "/branch-manager/examinations" },
      { title: "Fees & Payments", icon: IndianRupee, path: "/branch-manager/fees" },
      { title: "Employees", icon: BriefcaseBusiness, path: "/branch-manager/employees" },
      { title: "Reports", icon: BarChart3, path: "/branch-manager/reports" },
      { title: "Notifications", icon: Bell, path: "/branch-manager/notifications", badge: 4 },
      { title: "Settings", icon: Settings, path: "/branch-manager/settings" },
    ],
  },

  // ==================================================
  // HR MANAGER
  // ==================================================
  HRManager: {
    role: "HR Manager",

    sidebar: [
      { title: "Overview", icon: LayoutDashboard, path: "/hr/overview" },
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

  Trainer: {
    role: "Trainer",

    sidebar: [
      { title: "Overview", icon: LayoutDashboard, path: "/trainer/overview" },
      { title: "My Courses", icon: BookOpen, path: "/trainer/my-courses" },
      { title: "My Batches", icon: Users, path: "/trainer/my-batches" },
      { title: "My Students", icon: GraduationCap, path: "/trainer/my-students" },
      { title: "Class Schedules", icon: CalendarDays, path: "/trainer/class-schedules" },
      { title: "Attendance", icon: ClipboardCheck, path: "/trainer/attendance" },
      { title: "Assignments", icon: FileText, path: "/trainer/assignments" },
      { title: "Examinations", icon: NotebookPen, path: "/trainer/examinations" },
      { title: "Academic Progress", icon: ChartNoAxesCombined, path: "/trainer/academic-progress" },
      { title: "Study Materials", icon: FolderOpen, path: "/trainer/study-materials" },
      { title: "Doubt Management", icon: MessageCircleQuestion, path: "/trainer/doubt-management" },
      { title: "Student Feedback", icon: Star, path: "/trainer/student-feedback" },
      { title: "Leave Requests", icon: CalendarClock, path: "/trainer/leave-requests" },
      { title: "Reports", icon: BarChart3, path: "/trainer/reports" },
      { title: "Notifications", icon: Bell, path: "/trainer/notifications", badge: 4 },
      { title: "Settings", icon: Settings, path: "/trainer/settings" },
    ],
  },
  Students: {
    role: "Students",

    sidebar: [
      { title: "Overview", icon: LayoutDashboard, path: "/student/overview" },
      { title: "My Profile", icon: User, path: "/student/my-profile" },
      { title: "My Courses", icon: BookOpen, path: "/student/my-courses" },
      { title: "My Batches", icon: Users, path: "/student/my-batches" },
      { title: "Class Schedules", icon: CalendarDays, path: "/student/class-schedules" },
      { title: "Attendance", icon: ClipboardCheck, path: "/student/attendance" },
      { title: "Academic Progress", icon: ChartNoAxesCombined, path: "/student/academic-progress" },
      { title: "Assignments", icon: FileText, path: "/student/assignments" },
      { title: "Examinations", icon: NotebookPen, path: "/student/examinations" },
      { title: "Study Materials", icon: FolderOpen, path: "/student/study-materials" },
      { title: "Doubt Management", icon: MessageCircleQuestion, path: "/student/doubt-management" },
      { title: "Leave Requests", icon: CalendarClock, path: "/student/leave-requests" },
      { title: "Fees & Payments", icon: Wallet, path: "/student/fees-payments" },
      { title: "Certificate", icon: Certificate, path: "/student/certificate" },
      { title: "Notifications", icon: Bell, path: "/student/notifications", badge: 4 },
      { title: "Settings", icon: Settings, path: "/student/settings" },
    ],
  },
  Counsellor: {
    role: "Counsellor",

    sidebar: [
      { title: "Overview", icon: LayoutDashboard, path: "/counsellor/overview" },
      { title: "My Leads", icon: BriefcaseBusiness, path: "/counsellor/my-leads" },
      { title: "All Enquiries", icon: UserSearch, path: "/counsellor/all-enquiries" },
      { title: "Follow-ups", icon: CalendarCheck, path: "/counsellor/follow-ups" },
      { title: "Counselling Sessions", icon: Users, path: "/counsellor/counselling-sessions" },
      { title: "Admissions", icon: Building, path: "/counsellor/admissions" },
      { title: "Student Applications", icon: ClipboardCheck, path: "/counsellor/student-applications" },
      { title: "Course Enquiries", icon: BookOpen, path: "/counsellor/course-enquiries" },
      { title: "Tasks & Reminders", icon: CalendarClock, path: "/counsellor/tasks-reminders" },
      { title: "Communication History", icon: MessageSquare, path: "/counsellor/communication-history" },
      { title: "Targets & Performance", icon: TrendingUp, path: "/counsellor/targets-performance" },
      { title: "Reports", icon: BarChart3, path: "/counsellor/reports" },
      { title: "Notifications", icon: Bell, path: "/counsellor/notifications", badge: 4 },
      { title: "Settings", icon: Settings, path: "/counsellor/settings" },
    ],
  },

};
