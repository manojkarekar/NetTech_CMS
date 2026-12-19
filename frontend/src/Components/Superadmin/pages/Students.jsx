
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Download,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  listBranchesRequest,
  listUsersByRoleRequest,
  provisionUserRequest,
} from "../../../features/auth/api/authApi";

// ================= SAMPLE STUDENT DATA =================

const initialStudents = [
  {
    id: 1,
    studentId: "NI-2401",
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "9876543210",
    branch: "Thane",
    course: "Full Stack Development",
    batch: "WD-THN01",
    admissionDate: "16 Dec 2026",
    feeStatus: "Pending",
    status: "Active",
  },
  {
    id: 2,
    studentId: "NI-2402",
    name: "Ishita Patel",
    email: "ishita.patel@example.com",
    phone: "9876543211",
    branch: "Andheri",
    course: "Cyber Security",
    batch: "WD-AND01",
    admissionDate: "14 Dec 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 3,
    studentId: "NI-2403",
    name: "Rohan Mehta",
    email: "rohan.mehta@example.com",
    phone: "9876543212",
    branch: "Borivali",
    course: "Cloud Computing",
    batch: "WD-BOR01",
    admissionDate: "12 Dec 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 4,
    studentId: "NI-2404",
    name: "Ananya Desai",
    email: "ananya.desai@example.com",
    phone: "9876543213",
    branch: "Dadar",
    course: "Data Science",
    batch: "WD-DDR01",
    admissionDate: "10 Dec 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 5,
    studentId: "NI-2405",
    name: "Vedant Joshi",
    email: "vedant.joshi@example.com",
    phone: "9876543214",
    branch: "Navi Mumbai",
    course: "Digital Marketing",
    batch: "WD-NVM01",
    admissionDate: "08 Dec 2026",
    feeStatus: "Pending",
    status: "Active",
  },
  {
    id: 6,
    studentId: "NI-2406",
    name: "Meera Nair",
    email: "meera.nair@example.com",
    phone: "9876543215",
    branch: "Panvel",
    course: "Graphic Design",
    batch: "WD-PNV01",
    admissionDate: "06 Dec 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 7,
    studentId: "NI-2407",
    name: "Kabir Shah",
    email: "kabir.shah@example.com",
    phone: "9876543216",
    branch: "Thane",
    course: "Python Programming",
    batch: "WD-THN01",
    admissionDate: "04 Dec 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 8,
    studentId: "NI-2408",
    name: "Sana Khan",
    email: "sana.khan@example.com",
    phone: "9876543217",
    branch: "Andheri",
    course: "Full Stack Development",
    batch: "WD-AND02",
    admissionDate: "02 Dec 2026",
    feeStatus: "Pending",
    status: "Active",
  },
  {
    id: 9,
    studentId: "NI-2409",
    name: "Arjun Rao",
    email: "arjun.rao@example.com",
    phone: "9876543218",
    branch: "Borivali",
    course: "Data Science",
    batch: "WD-BOR02",
    admissionDate: "30 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 10,
    studentId: "NI-2410",
    name: "Diya Kulkarni",
    email: "diya.kulkarni@example.com",
    phone: "9876543219",
    branch: "Dadar",
    course: "Cyber Security",
    batch: "WD-DDR01",
    admissionDate: "28 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 11,
    studentId: "NI-2411",
    name: "Vivaan Gupta",
    email: "vivaan.gupta@example.com",
    phone: "9876543220",
    branch: "Thane",
    course: "Cloud Computing",
    batch: "WD-THN02",
    admissionDate: "26 Nov 2026",
    feeStatus: "Pending",
    status: "Inactive",
  },
  {
    id: 12,
    studentId: "NI-2412",
    name: "Anika Shah",
    email: "anika.shah@example.com",
    phone: "9876543221",
    branch: "Panvel",
    course: "Graphic Design",
    batch: "WD-PNV01",
    admissionDate: "24 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 13,
    studentId: "NI-2413",
    name: "Aditya More",
    email: "aditya.more@example.com",
    phone: "9876543222",
    branch: "Andheri",
    course: "Python Programming",
    batch: "WD-AND03",
    admissionDate: "22 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 14,
    studentId: "NI-2414",
    name: "Sara Fernandes",
    email: "sara.fernandes@example.com",
    phone: "9876543223",
    branch: "Borivali",
    course: "Digital Marketing",
    batch: "WD-BOR01",
    admissionDate: "20 Nov 2026",
    feeStatus: "Pending",
    status: "Active",
  },
  {
    id: 15,
    studentId: "NI-2415",
    name: "Omkar Patil",
    email: "omkar.patil@example.com",
    phone: "9876543224",
    branch: "Navi Mumbai",
    course: "Full Stack Development",
    batch: "WD-NVM02",
    admissionDate: "18 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 16,
    studentId: "NI-2416",
    name: "Aisha Shaikh",
    email: "aisha.shaikh@example.com",
    phone: "9876543225",
    branch: "Thane",
    course: "Data Science",
    batch: "WD-THN03",
    admissionDate: "16 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 17,
    studentId: "NI-2417",
    name: "Rahul Verma",
    email: "rahul.verma@example.com",
    phone: "9876543226",
    branch: "Dadar",
    course: "Cloud Computing",
    batch: "WD-DDR02",
    admissionDate: "14 Nov 2026",
    feeStatus: "Pending",
    status: "Inactive",
  },
  {
    id: 18,
    studentId: "NI-2418",
    name: "Pooja Naik",
    email: "pooja.naik@example.com",
    phone: "9876543227",
    branch: "Panvel",
    course: "Cyber Security",
    batch: "WD-PNV02",
    admissionDate: "12 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 19,
    studentId: "NI-2419",
    name: "Karan Malhotra",
    email: "karan.m@example.com",
    phone: "9876543228",
    branch: "Andheri",
    course: "Graphic Design",
    batch: "WD-AND04",
    admissionDate: "10 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 20,
    studentId: "NI-2420",
    name: "Riya Singh",
    email: "riya.singh@example.com",
    phone: "9876543229",
    branch: "Borivali",
    course: "Python Programming",
    batch: "WD-BOR03",
    admissionDate: "08 Nov 2026",
    feeStatus: "Pending",
    status: "Active",
  },
  {
    id: 21,
    studentId: "NI-2421",
    name: "Dev Joshi",
    email: "dev.joshi@example.com",
    phone: "9876543230",
    branch: "Thane",
    course: "Digital Marketing",
    batch: "WD-THN04",
    admissionDate: "06 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 22,
    studentId: "NI-2422",
    name: "Nisha Rao",
    email: "nisha.rao@example.com",
    phone: "9876543231",
    branch: "Navi Mumbai",
    course: "Full Stack Development",
    batch: "WD-NVM03",
    admissionDate: "04 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
  {
    id: 23,
    studentId: "NI-2423",
    name: "Siddharth Jain",
    email: "siddharth.j@example.com",
    phone: "9876543232",
    branch: "Dadar",
    course: "Data Science",
    batch: "WD-DDR03",
    admissionDate: "02 Nov 2026",
    feeStatus: "Pending",
    status: "Active",
  },
  {
    id: 24,
    studentId: "NI-2424",
    name: "Tara Menon",
    email: "tara.menon@example.com",
    phone: "9876543233",
    branch: "Panvel",
    course: "Cyber Security",
    batch: "WD-PNV03",
    admissionDate: "01 Nov 2026",
    feeStatus: "Paid",
    status: "Active",
  },
];

const emptyForm = {
  studentId: "",
  name: "",
  email: "",
  phone: "",
  branch: "Thane",
  course: "",
  batch: "",
  admissionDate: "",
  feeStatus: "Pending",
  status: "Active",
};

// ================= STUDENT FORM MODAL =================

function StudentModal({
  show,
  onClose,
  onSave,
  editingStudent,
  branchOptions,
}) {
  const [form, setForm] = useState(emptyForm);

  const [previousStudent, setPreviousStudent] = useState(null);

  if (show && previousStudent !== editingStudent) {
    setPreviousStudent(editingStudent);

    setForm(
      editingStudent
        ? {
            ...editingStudent,
            admissionDate: editingStudent.admissionDate,
          }
        : emptyForm
    );
  }

  if (!show) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#27899F] focus:ring-2 focus:ring-[#27899F]/10";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingStudent ? "Edit Student" : "Add New Student"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Enter student information and enrollment details.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Student ID *
              </label>
              <input
                name="studentId"
                value={form.studentId}
                onChange={handleChange}
                placeholder="NI-2425"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Student Name *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter student name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@example.com"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Contact Number
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Branch
              </label>
              <select
                name="branch"
                value={form.branch}
                onChange={handleChange}
                className={inputClass}
              >
                {(branchOptions && branchOptions.length > 0
                  ? branchOptions.map((b) => b.name)
                  : [
                      "Thane",
                      "Andheri",
                      "Borivali",
                      "Dadar",
                      "Navi Mumbai",
                      "Panvel",
                    ]
                ).map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Course *
              </label>
              <input
                name="course"
                value={form.course}
                onChange={handleChange}
                placeholder="Enter course"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Batch
              </label>
              <input
                name="batch"
                value={form.batch}
                onChange={handleChange}
                placeholder="Example: WD-THN01"
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Admission Date
              </label>
              <input
                type="date"
                name="admissionDate"
                value={form.admissionDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Fee Status
              </label>
              <select
                name="feeStatus"
                value={form.feeStatus}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Partial">Partial</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Student Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
            >
              {editingStudent ? "Save Changes" : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ================= STATUS BADGE =================

function StatusBadge({ value, type }) {
  const styles =
    type === "fee"
      ? {
          Paid: "bg-[#E7F5EF] text-[#176A50]",
          Pending: "bg-[#FFF3DC] text-[#9A6515]",
          Partial: "bg-blue-50 text-blue-700",
        }
      : {
          Active: "bg-[#E7F5EF] text-[#176A50]",
          Inactive: "bg-red-50 text-red-600",
          Completed: "bg-blue-50 text-blue-700",
        };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${
        styles[value] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {value}
    </span>
  );
}

// ================= MAIN STUDENTS COMPONENT =================

function Students() {
  const [students, setStudents] = useState([]);
  const [apiBranches, setApiBranches] = useState([]);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [feeFilter, setFeeFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewStudent, setViewStudent] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  useEffect(() => {
    let active = true;
    Promise.all([listBranchesRequest(), listUsersByRoleRequest(["STUDENT"])])
      .then(([branchList, studentUsers]) => {
        if (!active) return;
        if (Array.isArray(branchList)) setApiBranches(branchList);
        setStudents(
          studentUsers.map((u) => ({
            id: u.id,
            studentId: `STU-${u.id}`,
            name: u.full_name || u.email,
            email: u.email,
            phone: u.phone || "—",
            branch: u.roles?.[0]?.branch_name || "Unassigned",
            course: "—",
            batch: "—",
            admissionDate: "—",
            feeStatus: "Pending",
            status: u.is_active ? "Active" : "Inactive",
          }))
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // ================= SEARCH AND FILTER =================

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase();

      const matchesSearch =
        student.studentId.toLowerCase().includes(query) ||
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.branch.toLowerCase().includes(query) ||
        student.course.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      const matchesFee =
        feeFilter === "All" || student.feeStatus === feeFilter;

      return matchesSearch && matchesStatus && matchesFee;
    });
  }, [students, search, statusFilter, feeFilter]);

  const totalPages = Math.ceil(
    filteredStudents.length / itemsPerPage
  );

  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ================= ADD / EDIT =================

  const openAddModal = () => {
    setEditingStudent(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setShowModal(true);
    setActiveMenu(null);
    setViewStudent(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingStudent(null);
  };

  const handleSaveStudent = async (form) => {
    setFeedback({ type: "", message: "" });

    if (editingStudent) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...form }
            : student
        )
      );
      closeModal();
      return;
    }

    const matchedBranch =
      apiBranches.find(
        (b) => b.name.toLowerCase() === (form.branch || "").toLowerCase()
      ) || apiBranches[0];

    if (matchedBranch && form.email) {
      try {
        await provisionUserRequest({
          email: form.email.trim(),
          full_name: form.name.trim(),
          phone: (form.phone || "").trim(),
          role_code: "STUDENT",
          branch_id: matchedBranch.id,
        });
        setFeedback({
          type: "success",
          message: `Student "${form.name}" added and welcome email sent to ${form.email} (default password: student@123).`,
        });
      } catch (err) {
        setFeedback({
          type: "error",
          message:
            err.message ||
            "Student added to list, but could not send welcome email.",
        });
      }
    } else if (form.email) {
      setFeedback({
        type: "error",
        message:
          "No branch found in database yet. Create a branch in Branch Management first so student login & email can be sent.",
      });
    }

    const newStudent = {
      ...form,
      id: Date.now(),
      admissionDate: form.admissionDate
        ? new Date(form.admissionDate).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : "Not set",
    };

    setStudents((prev) => [newStudent, ...prev]);
    setCurrentPage(1);
    closeModal();
  };

  // ================= DELETE =================

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    );

    setActiveMenu(null);
    setViewStudent(null);
  };

  // ================= CSV EXPORT =================

  const handleExport = () => {
    const headers = [
      "Student ID",
      "Student Name",
      "Email",
      "Contact",
      "Branch",
      "Course",
      "Batch",
      "Admission Date",
      "Fee Status",
      "Status",
    ];

    const rows = filteredStudents.map((student) => [
      student.studentId,
      student.name,
      student.email,
      student.phone,
      student.branch,
      student.course,
      student.batch,
      student.admissionDate,
      student.feeStatus,
      student.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nettech-students.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // ================= FILTER HANDLER =================

  const resetPage = () => setCurrentPage(1);

  const selectClass =
    "h-[38px] appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-8 text-xs font-medium text-slate-700 outline-none focus:border-[#27899F]";

  // ================= RENDER =================

  return (
    <div
      className="min-h-screen bg-[#F2F7F7] p-4 sm:p-6 lg:p-7"
      onClick={() => activeMenu && setActiveMenu(null)}
    >
      <div className="mx-auto max-w-[1600px]">

        {/* BREADCRUMB */}
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <span>Workspace</span>
          <span>›</span>
          <span className="font-semibold text-slate-800">
            Students
          </span>
        </div>

        {/* PAGE HEADER */}
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Students
            </h1>

            <p className="mt-1 text-xs text-slate-500">
              Manage student records, enrollments and fee status across branches.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Student
          </button>
        </div>

        {feedback.message && (
          <div
            className={`mb-4 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
              feedback.type === "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            <div className="flex items-center gap-2">
              {feedback.type === "error" ? (
                <AlertCircle size={16} />
              ) : (
                <CheckCircle2 size={16} />
              )}
              <span>{feedback.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback({ type: "", message: "" })}
              className="text-current opacity-70 hover:opacity-100"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* STUDENT TABLE */}
        <div className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* TOOLBAR */}
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-3 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">

              {/* SEARCH */}
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    resetPage();
                  }}
                  placeholder="Search students..."
                  className="h-[38px] w-full rounded-lg border border-slate-200 pl-9 pr-3 text-xs outline-none placeholder:text-slate-400 focus:border-[#27899F] sm:w-[320px]"
                />
              </div>

              {/* STUDENT STATUS */}
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    resetPage();
                  }}
                  className={selectClass + " w-full sm:w-[110px]"}
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Completed">Completed</option>
                </select>

                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>

              {/* FEE STATUS */}
              <div className="relative">
                <select
                  value={feeFilter}
                  onChange={(e) => {
                    setFeeFilter(e.target.value);
                    resetPage();
                  }}
                  className={selectClass + " w-full sm:w-[132px]"}
                >
                  <option value="All">All Fee Statuses</option>
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Partial">Partial</option>
                </select>

                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>
            </div>

            {/* EXPORT */}
            <button
              onClick={handleExport}
              className="flex h-[38px] items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Download size={15} />
              Export
            </button>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1250px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  {[
                    "Student ID",
                    "Student Name",
                    "Contact",
                    "Branch",
                    "Course",
                    "Batch",
                    "Admission Date",
                    "Fee Status",
                    "Status",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {paginatedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {student.studentId}
                    </td>

                    <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                      {student.name}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {student.email}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {student.branch}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {student.course}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {student.batch}
                    </td>

                    <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-600">
                      {student.admissionDate}
                    </td>

                    <td className="px-3 py-3.5">
                      <StatusBadge
                        value={student.feeStatus}
                        type="fee"
                      />
                    </td>

                    <td className="px-3 py-3.5">
                      <StatusBadge
                        value={student.status}
                        type="student"
                      />
                    </td>

                    {/* ACTIONS */}
                    <td className="relative px-3 py-3.5 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(
                            activeMenu === student.id
                              ? null
                              : student.id
                          );
                        }}
                        className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {activeMenu === student.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-8 top-10 z-30 w-40 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                        >
                          <button
                            onClick={() => {
                              setViewStudent(student);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={14} />
                            View Details
                          </button>

                          <button
                            onClick={() => openEditModal(student)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Student
                          </button>

                          <button
                            onClick={() => handleDelete(student.id)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete Student
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {paginatedStudents.length === 0 && (
                  <tr>
                    <td
                      colSpan="10"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No students found. Try changing your search or filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-3 py-3 sm:flex-row sm:items-center sm:px-4">
            <p className="text-xs text-slate-500">
              Showing{" "}
              {filteredStudents.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredStudents.length
              )}{" "}
              of {filteredStudents.length}
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((prev) => Math.max(1, prev - 1))
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={15} />
              </button>

              <span className="text-xs text-slate-500">
                Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
              </span>

              <button
                disabled={
                  currentPage >= totalPages || totalPages === 0
                }
                onClick={() =>
                  setCurrentPage((prev) =>
                    Math.min(totalPages, prev + 1)
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <p className="mt-5 text-xs text-slate-500">
          Nettech India Institute · Sample data · Changes last for this session only
        </p>
      </div>

      {/* ADD / EDIT STUDENT MODAL */}
      <StudentModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSaveStudent}
        editingStudent={editingStudent}
        branchOptions={apiBranches}
      />

      {/* VIEW STUDENT MODAL */}
      {viewStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Student Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {viewStudent.studentId}
                </p>
              </div>

              <button
                onClick={() => setViewStudent(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Student Name", viewStudent.name],
                ["Student ID", viewStudent.studentId],
                ["Email", viewStudent.email],
                ["Contact", viewStudent.phone],
                ["Branch", viewStudent.branch],
                ["Course", viewStudent.course],
                ["Batch", viewStudent.batch],
                ["Admission Date", viewStudent.admissionDate],
                ["Fee Status", viewStudent.feeStatus],
                ["Student Status", viewStudent.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="text-slate-500">{label}</span>
                  <span className="text-right font-semibold text-slate-800">
                    {value || "Not provided"}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 p-5">
              <button
                onClick={() => setViewStudent(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>

              <button
                onClick={() => openEditModal(viewStudent)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit Student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Students;
