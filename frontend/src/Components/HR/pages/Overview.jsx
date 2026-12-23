
import { useState } from "react";
import {
  Users,
  UserCheck,
  BriefcaseBusiness,
  CalendarDays,
  Plus,
  X,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  CircleDot,
  ClipboardList,
  Search,
} from "lucide-react";

// ================= DEMO DATA =================

const initialActions = [
  {
    id: 1,
    title: "Review shortlisted candidates",
    type: "Recruitment",
    dueDate: "2026-12-20",
    description: "Review candidates for the frontend developer position.",
    status: "Pending",
  },
  {
    id: 2,
    title: "Schedule employee interviews",
    type: "Interview",
    dueDate: "2026-12-21",
    description: "Arrange interviews with shortlisted applicants.",
    status: "Pending",
  },
  {
    id: 3,
    title: "Update employee records",
    type: "Employee Management",
    dueDate: "2026-12-22",
    description: "Update employee information in the HR system.",
    status: "Completed",
  },
];

// ================= COMPONENT =================

const Overview = () => {
  const [actions, setActions] = useState(initialActions);

  const [showModal, setShowModal] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [newAction, setNewAction] = useState({
    title: "",
    type: "Recruitment",
    dueDate: "",
    description: "",
  });

  // ================= OPEN MODAL =================

  const handleOpenModal = () => {
    setNewAction({
      title: "",
      type: "Recruitment",
      dueDate: "",
      description: "",
    });

    setShowModal(true);
  };

  // ================= CLOSE MODAL =================

  const handleCloseModal = () => {
    setShowModal(false);
  };

  // ================= FORM CHANGE =================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setNewAction((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= CREATE ACTION =================

  const handleCreateAction = (e) => {
    e.preventDefault();

    if (!newAction.title.trim()) {
      return;
    }

    const action = {
      id: Date.now(),
      title: newAction.title.trim(),
      type: newAction.type,
      dueDate: newAction.dueDate,
      description: newAction.description.trim(),
      status: "Pending",
    };

    setActions((prev) => [action, ...prev]);

    setShowModal(false);

    setNewAction({
      title: "",
      type: "Recruitment",
      dueDate: "",
      description: "",
    });
  };

  // ================= UPDATE ACTION STATUS =================

  const handleToggleStatus = (id) => {
    setActions((prev) =>
      prev.map((action) =>
        action.id === id
          ? {
              ...action,
              status:
                action.status === "Pending"
                  ? "Completed"
                  : "Pending",
            }
          : action
      )
    );
  };

  // ================= FILTER ACTIONS =================

  const filteredActions = actions.filter((action) =>
    action.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pendingActions = actions.filter(
    (action) => action.status === "Pending"
  ).length;

  const completedActions = actions.filter(
    (action) => action.status === "Completed"
  ).length;

  // ================= UI =================

  return (
    <div className="min-h-screen bg-[#F3F7F8] p-4 text-[#173B57] sm:p-6 lg:p-8">

      {/* ================= HEADER ================= */}

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#173B57]">
            Overview
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Monitor recruitment, employees, and HR activities.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2586A6] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D6D89] active:scale-[0.98]"
        >
          <Plus size={18} />
          New Action
        </button>

      </div>

      {/* ================= KPI CARDS ================= */}

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {/* TOTAL EMPLOYEES */}

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Employees
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#173B57]">
                186
              </h2>

              <p className="mt-2 text-xs text-emerald-600">
                Active workforce
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Users size={24} />
            </div>

          </div>

        </div>

        {/* ACTIVE EMPLOYEES */}

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Active Employees
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#173B57]">
                172
              </h2>

              <p className="mt-2 text-xs text-emerald-600">
                Currently employed
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <UserCheck size={24} />
            </div>

          </div>

        </div>

        {/* JOB OPENINGS */}

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Job Openings
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#173B57]">
                12
              </h2>

              <p className="mt-2 text-xs text-slate-500">
                Active vacancies
              </p>
            </div>

            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <BriefcaseBusiness size={24} />
            </div>

          </div>

        </div>

        {/* INTERVIEWS */}

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Scheduled Interviews
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#173B57]">
                16
              </h2>

              <p className="mt-2 text-xs text-amber-600">
                Upcoming interviews
              </p>
            </div>

            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <CalendarDays size={24} />
            </div>

          </div>

        </div>

      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* QUICK ACTIONS */}

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <h2 className="text-lg font-bold text-[#173B57]">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage your HR operations.
          </p>

          <div className="mt-5 space-y-3">

            <button
              type="button"
              onClick={handleOpenModal}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 p-4 text-left transition hover:border-[#2586A6] hover:bg-blue-50"
            >

              <div className="flex items-center gap-3">

                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <BriefcaseBusiness size={18} />
                </div>

                <span className="text-sm font-medium text-slate-700">
                  Create Job Opening
                </span>

              </div>

              <ArrowUpRight size={17} className="text-slate-400" />

            </button>

            <button
              type="button"
              onClick={handleOpenModal}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 p-4 text-left transition hover:border-[#2586A6] hover:bg-blue-50"
            >

              <div className="flex items-center gap-3">

                <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                  <Users size={18} />
                </div>

                <span className="text-sm font-medium text-slate-700">
                  Add Candidate
                </span>

              </div>

              <ArrowUpRight size={17} className="text-slate-400" />

            </button>

            <button
              type="button"
              onClick={handleOpenModal}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 p-4 text-left transition hover:border-[#2586A6] hover:bg-blue-50"
            >

              <div className="flex items-center gap-3">

                <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                  <CalendarDays size={18} />
                </div>

                <span className="text-sm font-medium text-slate-700">
                  Schedule Interview
                </span>

              </div>

              <ArrowUpRight size={17} className="text-slate-400" />

            </button>

            <button
              type="button"
              onClick={handleOpenModal}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 p-4 text-left transition hover:border-[#2586A6] hover:bg-blue-50"
            >

              <div className="flex items-center gap-3">

                <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                  <UserCheck size={18} />
                </div>

                <span className="text-sm font-medium text-slate-700">
                  Add Employee
                </span>

              </div>

              <ArrowUpRight size={17} className="text-slate-400" />

            </button>

          </div>

        </div>

        {/* ACTION LIST */}

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-lg font-bold text-[#173B57]">
                Recent Actions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Track your HR activities.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">

              <Search size={16} className="text-slate-400" />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search actions"
                className="w-full text-sm outline-none sm:w-36"
              />

            </div>

          </div>

          {/* ACTION COUNTS */}

          <div className="my-5 flex flex-wrap gap-3">

            <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
              Pending: {pendingActions}
            </span>

            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
              Completed: {completedActions}
            </span>

          </div>

          {/* ACTIONS */}

          <div className="space-y-3">

            {filteredActions.map((action) => (

              <div
                key={action.id}
                className="flex flex-col justify-between gap-3 rounded-lg border border-slate-100 p-4 transition hover:bg-slate-50 sm:flex-row sm:items-center"
              >

                <div className="flex items-start gap-3">

                  <div className="mt-1 text-[#2586A6]">
                    <ClipboardList size={20} />
                  </div>

                  <div>

                    <h3 className="text-sm font-semibold text-slate-700">
                      {action.title}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {action.type}
                    </p>

                    {action.description && (
                      <p className="mt-2 text-xs text-slate-500">
                        {action.description}
                      </p>
                    )}

                    <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                      <Clock size={13} />
                      {action.dueDate || "No due date"}
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={() => handleToggleStatus(action.id)}
                  className={`flex shrink-0 items-center gap-2 self-start rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    action.status === "Completed"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                  }`}
                >

                  {action.status === "Completed" ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <CircleDot size={14} />
                  )}

                  {action.status}

                </button>

              </div>

            ))}

            {filteredActions.length === 0 && (
              <p className="py-8 text-center text-sm text-slate-400">
                No actions found.
              </p>
            )}

          </div>

        </div>

      </div>

      {/* ================= NEW ACTION MODAL ================= */}

      {showModal && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={handleCloseModal}
        >

          <div
            className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-6 py-5">

              <div>

                <h2 className="text-xl font-bold text-[#173B57]">
                  New Action
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Create and manage a new HR activity.
                </p>

              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>

            </div>

            {/* MODAL FORM */}

            <form
              onSubmit={handleCreateAction}
              className="flex min-h-0 flex-1 flex-col"
            >

              {/* SCROLLABLE CONTENT */}

              <div className="space-y-5 overflow-y-auto px-6 py-5">

                {/* ACTION TITLE */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Action Title
                  </label>

                  <input
                    required
                    name="title"
                    value={newAction.title}
                    onChange={handleInputChange}
                    placeholder="Enter action title"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-[#2586A6] focus:ring-2 focus:ring-[#2586A6]/10"
                  />

                </div>

                {/* ACTION TYPE */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Action Type
                  </label>

                  <select
                    name="type"
                    value={newAction.type}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-[#2586A6] focus:ring-2 focus:ring-[#2586A6]/10"
                  >

                    <option value="Recruitment">
                      Recruitment
                    </option>

                    <option value="Interview">
                      Interview
                    </option>

                    <option value="Employee Management">
                      Employee Management
                    </option>

                    <option value="Attendance">
                      Attendance
                    </option>

                    <option value="Leave Management">
                      Leave Management
                    </option>

                    <option value="Payroll">
                      Payroll
                    </option>

                    <option value="Other">
                      Other
                    </option>

                  </select>

                </div>

                {/* DUE DATE */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Due Date
                  </label>

                  <input
                    type="date"
                    name="dueDate"
                    value={newAction.dueDate}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-[#2586A6] focus:ring-2 focus:ring-[#2586A6]/10"
                  />

                </div>

                {/* DESCRIPTION */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Description
                  </label>

                  <textarea
                    name="description"
                    value={newAction.description}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Enter action details..."
                    className="w-full resize-none rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-[#2586A6] focus:ring-2 focus:ring-[#2586A6]/10"
                  />

                </div>

              </div>

              {/* MODAL FOOTER */}

              <div className="flex shrink-0 flex-col gap-3 border-t border-slate-100 bg-white px-6 py-4 sm:flex-row">

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 rounded-lg border border-slate-200 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#2586A6] py-3 text-sm font-semibold text-white transition hover:bg-[#1D6D89]"
                >
                  Save Action
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default Overview;
