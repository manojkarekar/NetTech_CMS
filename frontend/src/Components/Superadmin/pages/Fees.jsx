import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  X,
  Wallet,
  Clock,
  IndianRupee,
  ShieldAlert,
} from "lucide-react";
import feeService from "../../../Services/feeService"; 

const branches = [
  "Thane",
  "Andheri",
  "Borivali",
  "Dadar",
  "Navi Mumbai",
  "Panvel",
];

const emptyForm = {
  student: "",
  branch: "Thane",
  amount: "",
  method: "UPI",
  date: "",
  status: "Paid",
};

const SUPER_ADMIN_CODES = new Set([
  "SUPER_ADMIN",
  "SUPERADMIN",
  "SUPER_ADMINISTRATOR",
  "SUPER_ADMINISTRATOR_ROLE",
]);

function normalizeRoleCode(value) {
  return String(value || "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
}

function collectRoleHints(node, out) {
  if (!node) return;
  if (typeof node === "string") {
    out.push(node);
    return;
  }
  if (Array.isArray(node)) {
    node.forEach((item) => collectRoleHints(item, out));
    return;
  }
  if (typeof node === "object") {
    if (node.is_superuser === true || node.isSuperuser === true) {
      out.push("SUPER_ADMIN");
    }
    ["role", "role_code", "roleCode", "code", "name", "role_name", "roleName"].forEach(
      (key) => {
        if (typeof node[key] === "string") out.push(node[key]);
      }
    );
    ["roles", "assignments", "user_roles", "branches", "user"].forEach((key) => {
      if (node[key]) collectRoleHints(node[key], out);
    });
  }
}

function checkIsSuperAdmin() {
  const hints = [];

  for (const key of ["cms_user", "user", "auth_user", "roles", "user_roles"]) {
    const raw = localStorage.getItem(key) || sessionStorage.getItem(key);
    if (!raw) continue;
    try {
      collectRoleHints(JSON.parse(raw), hints);
    } catch {
      hints.push(raw);
    }
  }

  if (hints.some((hint) => SUPER_ADMIN_CODES.has(normalizeRoleCode(hint)))) {
    return true;
  }

  const hasCmsToken = Boolean(
    localStorage.getItem("cms_access_token") || localStorage.getItem("token")
  );
  const onSuperAdminRoute = window.location.pathname
    .toLowerCase()
    .startsWith("/superadmin");

  return hasCmsToken && onSuperAdminRoute;
}

function isForbiddenError(error) {
  const status = error?.status ?? error?.response?.status;
  if (status === 403) return true;
  const msg = String(error?.message || "").toLowerCase();
  return (
    msg.includes("403") ||
    msg.includes("forbidden") ||
    msg.includes("permission")
  );
}

function extractList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function formatDisplayDate(rawDate) {
  if (!rawDate) return "—";
  const parsed = new Date(`${String(rawDate).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return String(rawDate);
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatMethodLabel(rawMethod) {
  const map = {
    UPI: "UPI",
    CASH: "Cash",
    BANK_TRANSFER: "Bank Transfer",
    CARD: "Card",
    ONLINE: "Online",
    CHEQUE: "Cheque",
  };
  const key = String(rawMethod || "").toUpperCase();
  return map[key] || rawMethod || "UPI";
}

function formatStatusLabel(rawStatus) {
  const key = String(rawStatus || "").toUpperCase();
  if (key === "PAID") return "Paid";
  if (key === "FAILED") return "Failed";
  return "Pending";
}

function normalizePayment(item) {
  return {
    id: item.id,
    receiptId: item.receipt_id || item.receipt_number || item.receipt || `RCP-${item.id}`,
    student: item.student_name || `Student #${item.student}`,
    branch: item.branch_name || "Borivali",
    amount: Number(item.amount ?? 0) || 0,
    method: formatMethodLabel(item.payment_method || item.method),
    date: formatDisplayDate(item.payment_date || item.date),
    status: formatStatusLabel(item.status),
    transactionReference: item.transaction_reference || "",
  };
}

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function StatusBadge({ status }) {
  const styles = {
    Paid: "bg-[#E7F5EF] text-[#176A50]",
    Pending: "bg-[#FFF2DA] text-[#946315]",
    Failed: "bg-[#FCEAEA] text-[#B42318]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function PaymentModal({ show, onClose, onSave, editingPayment }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (show) {
      setForm(
        editingPayment
          ? {
              student: editingPayment.student,
              branch: editingPayment.branch,
              amount: String(editingPayment.amount),
              method: editingPayment.method,
              date: editingPayment.date,
              status: editingPayment.status,
            }
          : { ...emptyForm }
      );
    }
  }, [show, editingPayment]);

  if (!show) return null;

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#27899F]";

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(form.amount) <= 0) {
      alert("Please enter a valid payment amount.");
      return;
    }

    onSave({
      ...form,
      amount: Number(form.amount),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingPayment ? "Edit Payment" : "Add Payment"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage student fee payments and receipts.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="text-xs font-semibold text-slate-700">
              Student Name *
            </label>
            <input
              name="student"
              value={form.student}
              onChange={handleChange}
              placeholder="Enter student name"
              className={inputClass}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Branch *
              </label>
              <select
                name="branch"
                value={form.branch}
                onChange={handleChange}
                className={inputClass}
              >
                {branches.map((branch) => (
                  <option key={branch}>{branch}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Amount (₹) *
              </label>
              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                min="1"
                placeholder="Enter amount"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Payment Method *
              </label>
              <select
                name="method"
                value={form.method}
                onChange={handleChange}
                className={inputClass}
              >
                <option>UPI</option>
                <option>Bank Transfer</option>
                <option>Cash</option>
                <option>Card</option>
                <option>Online</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Payment Date *
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className={inputClass}
                required={!editingPayment}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Payment Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Paid</option>
                <option>Pending</option>
                <option>Failed</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
            >
              {editingPayment ? "Save Changes" : "Add Payment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Fees() {
  const isSuperAdmin = useMemo(() => checkIsSuperAdmin(), []);

  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortDirection, setSortDirection] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [viewPayment, setViewPayment] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  const loadFeesData = useCallback(async () => {
    if (!isSuperAdmin) {
      setAccessDenied(true);
      setLoading(false);
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setAccessDenied(false);

    try {
      const [paymentsRes, summaryRes] = await Promise.all([
        feeService.getPayments(),
        feeService.getSummary().catch(() => null),
      ]);

      setPayments(extractList(paymentsRes).map(normalizePayment));
      setSummary(summaryRes);
    } catch (err) {
      if (isForbiddenError(err)) {
        setAccessDenied(true);
        setPayments([]);
      } else {
        setErrorMessage(err?.message || "Failed to load fees and payments.");
      }
    } finally {
      setLoading(false);
    }
  }, [isSuperAdmin]);

  useEffect(() => {
    loadFeesData();
  }, [loadFeesData]);

  const feeCollection = useMemo(() => {
    if (summary?.fee_collection !== undefined) {
      return Number(summary.fee_collection) || 0;
    }
    return payments
      .filter((payment) => payment.status === "Paid")
      .reduce((total, payment) => total + payment.amount, 0);
  }, [payments, summary]);

  const pendingPayments = useMemo(() => {
    if (summary?.pending_payments !== undefined) {
      return Number(summary.pending_payments) || 0;
    }
    return payments
      .filter((payment) => payment.status === "Pending")
      .reduce((total, payment) => total + payment.amount, 0);
  }, [payments, summary]);

  const branchRevenue = useMemo(() => {
    if (summary?.branch_revenue !== undefined) {
      return Number(summary.branch_revenue) || 0;
    }
    return payments.reduce((total, payment) => total + payment.amount, 0);
  }, [payments, summary]);

  const filteredPayments = useMemo(() => {
    let result = payments.filter((payment) => {
      const query = search.toLowerCase();
      const matchesSearch =
        payment.receiptId.toLowerCase().includes(query) ||
        payment.student.toLowerCase().includes(query) ||
        payment.branch.toLowerCase().includes(query) ||
        payment.method.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === "All" || payment.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    if (sortDirection !== "none") {
      result = [...result].sort((a, b) => {
        const comparison = a.branch.localeCompare(b.branch);
        return sortDirection === "asc" ? comparison : -comparison;
      });
    }

    return result;
  }, [payments, search, statusFilter, sortDirection]);

  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleBranchSort = () => {
    setSortDirection((prev) =>
      prev === "none" ? "asc" : prev === "asc" ? "desc" : "none"
    );
    setCurrentPage(1);
  };

  const openAddModal = () => {
    if (!isSuperAdmin) return;
    setEditingPayment(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (payment) => {
    if (!isSuperAdmin) return;
    setEditingPayment(payment);
    setShowModal(true);
    setActiveMenu(null);
    setViewPayment(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingPayment(null);
  };

  const handleSave = useCallback(
    (form) => {
      if (!isSuperAdmin) return;

      if (editingPayment) {
        setPayments((prev) =>
          prev.map((payment) =>
            payment.id === editingPayment.id ? { ...payment, ...form } : payment
          )
        );
      } else {
        const date = form.date
          ? formatDisplayDate(form.date)
          : formatDisplayDate(new Date().toISOString().slice(0, 10));

        setPayments((prev) => [
          {
            ...form,
            id: Date.now(),
            receiptId: `RCP-${Date.now().toString().slice(-4)}`,
            date,
          },
          ...prev,
        ]);
        setCurrentPage(1);
      }

      closeModal();
    },
    [editingPayment, isSuperAdmin]
  );

  const handleDelete = useCallback(
    (id) => {
      if (!isSuperAdmin) return;
      if (!window.confirm("Are you sure you want to delete this payment?")) {
        return;
      }

      setPayments((prev) => prev.filter((payment) => payment.id !== id));
      setActiveMenu(null);
      setViewPayment(null);
    },
    [isSuperAdmin]
  );

  const handleExport = () => {
    if (!isSuperAdmin) return;

    const headers = [
      "Receipt ID",
      "Student",
      "Branch",
      "Amount",
      "Payment Method",
      "Date",
      "Status",
    ];

    const rows = filteredPayments.map((payment) => [
      payment.receiptId,
      payment.student,
      payment.branch,
      payment.amount,
      payment.method,
      payment.date,
      payment.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nettech-fees-payments.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (accessDenied) {
    return (
      <div className="min-h-screen bg-[#F2F7F7] p-4 sm:p-6 lg:p-7">
        <div className="mx-auto max-w-[1600px]">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-900 shadow-sm">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 shrink-0 text-amber-700" size={20} />
              <div>
                <h2 className="text-sm font-bold">Super Admin Access Required</h2>
                <p className="mt-1 text-xs text-amber-800">
                  Fees and payment records can only be viewed by Super Admins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const selectClass =
    "h-[38px] appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-8 text-xs font-medium text-slate-700 outline-none focus:border-[#27899F]";

  return (
    <div
      className="min-h-screen bg-[#F2F7F7] p-4 sm:p-6 lg:p-7"
      onClick={() => activeMenu && setActiveMenu(null)}
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <span>Workspace</span>
          <span>›</span>
          <span className="font-semibold text-slate-800">Fees & Payments</span>
        </div>

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Fees & Payments
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Monitor fee collection, outstanding balances and payment history.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Payment
          </button>
        </div>

        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2.5">
              <div className="rounded-lg bg-[#E4F4EF] p-2 text-[#288C75]">
                <Wallet size={17} />
              </div>
              <span className="text-xs font-medium text-slate-600">
                Fee Collection
              </span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#193747]">
              {formatCurrency(feeCollection)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2.5">
              <div className="rounded-lg bg-[#FFF1DF] p-2 text-[#C18A36]">
                <Clock size={17} />
              </div>
              <span className="text-xs font-medium text-slate-600">
                Pending Payments
              </span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#193747]">
              {formatCurrency(pendingPayments)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2.5">
              <div className="rounded-lg bg-[#E6F4F8] p-2 text-[#25849A]">
                <IndianRupee size={17} />
              </div>
              <span className="text-xs font-medium text-slate-600">
                Branch Revenue
              </span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#193747]">
              {formatCurrency(branchRevenue)}
            </h2>
          </div>
        </div>

        <div className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-3 sm:flex-row sm:items-center">
            <div className="flex flex-col flex-wrap gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  type="text"
                  placeholder="Search fees & payments..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-[38px] w-full rounded-lg border border-slate-200 pl-9 pr-3 text-xs outline-none placeholder:text-slate-400 focus:border-[#27899F] sm:w-[320px]"
                />
              </div>

              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className={`${selectClass} w-full sm:w-[110px]`}
                >
                  <option value="All">All Statuses</option>
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                </select>
                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>
            </div>

            <button
              onClick={handleExport}
              className="flex h-[38px] items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Download size={15} />
              Export
            </button>
          </div>

          {errorMessage && (
            <div className="border-b border-red-100 bg-red-50 px-4 py-3 text-xs text-red-700">
              {errorMessage}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Receipt ID
                  </th>
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Student
                  </th>
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    <button
                      onClick={handleBranchSort}
                      className="flex items-center gap-1.5 whitespace-nowrap hover:text-[#217C91]"
                      title="Sort by branch"
                    >
                      Branch
                      {sortDirection === "none" && <ArrowUpDown size={13} />}
                      {sortDirection === "asc" && (
                        <ArrowUp size={13} className="text-[#217C91]" />
                      )}
                      {sortDirection === "desc" && (
                        <ArrowDown size={13} className="text-[#217C91]" />
                      )}
                    </button>
                  </th>
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Amount
                  </th>
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Payment Method
                  </th>
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Date
                  </th>
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Status
                  </th>
                  <th className="px-3 py-3.5 text-center text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {loading ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      Loading fee payments...
                    </td>
                  </tr>
                ) : (
                  paginatedPayments.map((payment) => (
                    <tr key={payment.id} className="transition hover:bg-[#F8FAFA]">
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {payment.receiptId}
                      </td>
                      <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                        {payment.student}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {payment.branch}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-600">
                        {formatCurrency(payment.amount)}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {payment.method}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-600">
                        {payment.date}
                      </td>
                      <td className="px-3 py-3.5">
                        <StatusBadge status={payment.status} />
                      </td>
                      <td className="relative px-3 py-3.5 text-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenu(
                              activeMenu === payment.id ? null : payment.id
                            );
                          }}
                          className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                        >
                          <MoreHorizontal size={18} />
                        </button>

                        {activeMenu === payment.id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-8 top-10 z-30 w-44 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                          >
                            <button
                              onClick={() => {
                                setViewPayment(payment);
                                setActiveMenu(null);
                              }}
                              className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                            >
                              <Eye size={14} />
                              View Details
                            </button>

                            <button
                              onClick={() => openEditModal(payment)}
                              className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                            >
                              <Pencil size={14} />
                              Edit Payment
                            </button>

                            <button
                              onClick={() => handleDelete(payment.id)}
                              className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={14} />
                              Delete Payment
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}

                {!loading && paginatedPayments.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No payment records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-3 py-3 sm:flex-row sm:items-center sm:px-4">
            <p className="text-xs text-slate-500">
              Showing{" "}
              {filteredPayments.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –{Math.min(currentPage * itemsPerPage, filteredPayments.length)}{" "}
              of {filteredPayments.length}
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={15} />
              </button>

              <span className="text-xs text-slate-500">
                Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage >= totalPages || totalPages === 0}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-5 text-xs text-slate-500">
          Nettech India Institute · Live API connected to /fees/payments/
        </p>
      </div>

      <PaymentModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSave}
        editingPayment={editingPayment}
      />

      {viewPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Payment Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Receipt information
                </p>
              </div>

              <button
                onClick={() => setViewPayment(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Receipt ID", viewPayment.receiptId],
                ["Student", viewPayment.student],
                ["Branch", viewPayment.branch],
                ["Amount", formatCurrency(viewPayment.amount)],
                ["Payment Method", viewPayment.method],
                ["Date", viewPayment.date],
                ["Status", viewPayment.status],
                ...(viewPayment.transactionReference
                  ? [["Reference", viewPayment.transactionReference]]
                  : []),
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="text-slate-500">{label}</span>
                  <span className="text-right font-semibold text-slate-800">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 p-5">
              <button
                onClick={() => setViewPayment(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600"
              >
                Close
              </button>

              <button
                onClick={() => openEditModal(viewPayment)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Fees;