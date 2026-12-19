
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  CheckCircle,
  Clock,
  AlertCircle,
  CalendarDays,
  Trash2,
  X,
} from "lucide-react";

const initialTasks = [
  {
    id: 1,
    title: "Call Aarav Sharma",
    description: "Discuss Full Stack Development admission.",
    dueDate: "2026-12-19",
    priority: "High",
    status: "Pending",
    category: "Follow-up",
  },
  {
    id: 2,
    title: "Verify Priya's documents",
    description: "Check submitted academic documents.",
    dueDate: "2026-12-19",
    priority: "Medium",
    status: "In Progress",
    category: "Documentation",
  },
  {
    id: 3,
    title: "Send course details",
    description: "Share Data Science course brochure.",
    dueDate: "2026-12-20",
    priority: "Low",
    status: "Pending",
    category: "Communication",
  },
  {
    id: 4,
    title: "Complete admission review",
    description: "Review application and update admission status.",
    dueDate: "2026-12-18",
    priority: "High",
    status: "Completed",
    category: "Admission",
  },
];

const priorityStyles = {
  High: "bg-red-50 text-red-700",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-emerald-50 text-emerald-700",
};

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700",
  "In Progress": "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
};

function TasksReminders() {
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
    category: "Follow-up",
  });

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const query = search.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, statusFilter]);

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const addTask = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.dueDate) return;

    const newTask = {
      ...form,
      id: Date.now(),
      status: "Pending",
    };

    setTasks((previous) => [newTask, ...previous]);

    setForm({
      title: "",
      description: "",
      dueDate: "",
      priority: "Medium",
      category: "Follow-up",
    });

    setShowForm(false);
  };

  const updateStatus = (id, status) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((previous) => previous.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-4 md:p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Tasks & Reminders
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Organize your daily activities and important follow-ups.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#087f83] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#06696c]"
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Tasks",
            value: tasks.length,
            icon: CalendarDays,
            color: "bg-cyan-50 text-cyan-700",
          },
          {
            title: "Pending",
            value: pending,
            icon: Clock,
            color: "bg-amber-50 text-amber-700",
          },
          {
            title: "In Progress",
            value: inProgress,
            icon: AlertCircle,
            color: "bg-blue-50 text-blue-700",
          },
          {
            title: "Completed",
            value: completed,
            icon: CheckCircle,
            color: "bg-emerald-50 text-emerald-700",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.title}</p>
                  <h3 className="mt-2 text-2xl font-bold text-slate-800">
                    {item.value}
                  </h3>
                </div>
                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#087f83]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#087f83]"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex gap-4">
                <div className="mt-1">
                  {task.status === "Completed" ? (
                    <CheckCircle className="text-emerald-500" size={22} />
                  ) : (
                    <Clock className="text-amber-500" size={22} />
                  )}
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800">
                    {task.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {task.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                    <span className="flex items-center gap-1 text-slate-500">
                      <CalendarDays size={14} />
                      {task.dueDate}
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-1 font-semibold ${priorityStyles[task.priority]}`}
                    >
                      {task.priority} Priority
                    </span>

                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
                      {task.category}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={task.status}
                  onChange={(e) => updateStatus(task.id, e.target.value)}
                  className={`rounded-full border-0 px-3 py-2 text-xs font-semibold outline-none ${statusStyles[task.status]}`}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <button
                  onClick={() => deleteTask(task.id)}
                  title="Delete task"
                  className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredTasks.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white py-12 text-center text-slate-400">
            No tasks found.
          </div>
        )}
      </div>

      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowForm(false)}
        >
          <form
            onSubmit={addTask}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">Create Task</h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4">
              <input
                required
                placeholder="Task title"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#087f83]"
              />

              <textarea
                placeholder="Task description"
                rows="3"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#087f83]"
              />

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Due Date
                </label>
                <input
                  required
                  type="date"
                  value={form.dueDate}
                  onChange={(e) =>
                    setForm({ ...form, dueDate: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#087f83]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <select
                  value={form.priority}
                  onChange={(e) =>
                    setForm({ ...form, priority: e.target.value })
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none"
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                </select>

                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none"
                >
                  <option value="Follow-up">Follow-up</option>
                  <option value="Documentation">Documentation</option>
                  <option value="Communication">Communication</option>
                  <option value="Admission">Admission</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-[#087f83] py-2.5 font-semibold text-white hover:bg-[#06696c]"
            >
              Save Task
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default TasksReminders;
