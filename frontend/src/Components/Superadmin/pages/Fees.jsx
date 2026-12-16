
import { useMemo, useState, useEffect } from "react";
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
} from "lucide-react";

// ================= SAMPLE DATA =================

const initialPayments = [
  { id: 1, receiptId: "RCP-5020", student: "Aarav Sharma", branch: "Thane", amount: 12000, method: "Bank Transfer", date: "16 Dec 2026", status: "Pending" },
  { id: 2, receiptId: "RCP-5021", student: "Ishita Patel", branch: "Andheri", amount: 12420, method: "UPI", date: "14 Dec 2026", status: "Paid" },
  { id: 3, receiptId: "RCP-5022", student: "Rohan Mehta", branch: "Borivali", amount: 12840, method: "Bank Transfer", date: "12 Dec 2026", status: "Paid" },
  { id: 4, receiptId: "RCP-5023", student: "Ananya Desai", branch: "Dadar", amount: 13260, method: "UPI", date: "10 Dec 2026", status: "Paid" },
  { id: 5, receiptId: "RCP-5024", student: "Vedant Joshi", branch: "Navi Mumbai", amount: 13680, method: "Bank Transfer", date: "08 Dec 2026", status: "Pending" },
  { id: 6, receiptId: "RCP-5025", student: "Meera Nair", branch: "Panvel", amount: 14100, method: "UPI", date: "06 Dec 2026", status: "Paid" },
  { id: 7, receiptId: "RCP-5026", student: "Kabir Shah", branch: "Thane", amount: 14520, method: "Bank Transfer", date: "04 Dec 2026", status: "Paid" },
  { id: 8, receiptId: "RCP-5027", student: "Aditi Rao", branch: "Andheri", amount: 15000, method: "Cash", date: "02 Dec 2026", status: "Paid" },
  { id: 9, receiptId: "RCP-5028", student: "Neha Patil", branch: "Borivali", amount: 15500, method: "UPI", date: "30 Nov 2026", status: "Pending" },
  { id: 10, receiptId: "RCP-5029", student: "Rahul Verma", branch: "Dadar", amount: 16000, method: "Bank Transfer", date: "28 Nov 2026", status: "Paid" },
  { id: 11, receiptId: "RCP-5030", student: "Priya Shah", branch: "Navi Mumbai", amount: 16500, method: "UPI", date: "26 Nov 2026", status: "Paid" },
  { id: 12, receiptId: "RCP-5031", student: "Omkar Patil", branch: "Panvel", amount: 17000, method: "Cash", date: "24 Nov 2026", status: "Pending" },
  { id: 13, receiptId: "RCP-5032", student: "Sahil Khan", branch: "Thane", amount: 17500, method: "UPI", date: "22 Nov 2026", status: "Paid" },
  { id: 14, receiptId: "RCP-5033", student: "Sneha Desai", branch: "Andheri", amount: 18000, method: "Bank Transfer", date: "20 Nov 2026", status: "Paid" },
  { id: 15, receiptId: "RCP-5034", student: "Karan Mehta", branch: "Borivali", amount: 18500, method: "Cash", date: "18 Nov 2026", status: "Pending" },
  { id: 16, receiptId: "RCP-5035", student: "Tara Menon", branch: "Dadar", amount: 19000, method: "UPI", date: "16 Nov 2026", status: "Paid" },
  { id: 17, receiptId: "RCP-5036", student: "Dev Joshi", branch: "Navi Mumbai", amount: 19500, method: "Bank Transfer", date: "14 Nov 2026", status: "Paid" },
  { id: 18, receiptId: "RCP-5037", student: "Mira Shah", branch: "Panvel", amount: 20000, method: "UPI", date: "12 Nov 2026", status: "Pending" },
  { id: 19, receiptId: "RCP-5038", student: "Aryan Rao", branch: "Thane", amount: 20500, method: "Cash", date: "10 Nov 2026", status: "Paid" },
  { id: 20, receiptId: "RCP-5039", student: "Riya More", branch: "Andheri", amount: 21000, method: "UPI", date: "08 Nov 2026", status: "Paid" },
  { id: 21, receiptId: "RCP-5040", student: "Nikhil More", branch: "Borivali", amount: 21500, method: "Bank Transfer", date: "06 Nov 2026", status: "Pending" },
  { id: 22, receiptId: "RCP-5041", student: "Pooja Nair", branch: "Dadar", amount: 22000, method: "UPI", date: "04 Nov 2026", status: "Paid" },
  { id: 23, receiptId: "RCP-5042", student: "Aditya Nair", branch: "Navi Mumbai", amount: 22500, method: "Cash", date: "02 Nov 2026", status: "Paid" },
  { id: 24, receiptId: "RCP-5043", student: "Sana Patil", branch: "Panvel", amount: 23000, method: "Bank Transfer", date: "30 Oct 2026", status: "Pending" },
];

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

// ================= HELPERS =================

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
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= PAYMENT MODAL =================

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

          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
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
                <option>Cheque</option>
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

// ================= MAIN COMPONENT =================

function Fees() {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortDirection, setSortDirection] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [viewPayment, setViewPayment] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  // SUMMARY CALCULATIONS

  const feeCollection = payments
    .filter((payment) => payment.status === "Paid")
    .reduce((total, payment) => total + payment.amount, 0);

  const pendingPayments = payments
    .filter((payment) => payment.status === "Pending")
    .reduce((total, payment) => total + payment.amount, 0);

  const branchRevenue = payments.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  // SEARCH, FILTER AND SORT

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

  // BRANCH SORT

  const handleBranchSort = () => {
    setSortDirection((prev) => {
      if (prev === "none") return "asc";
      if (prev === "asc") return "desc";
      return "none";
    });

    setCurrentPage(1);
  };

  // ADD / EDIT

  const openAddModal = () => {
    setEditingPayment(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (payment) => {
    setEditingPayment(payment);
    setShowModal(true);
    setActiveMenu(null);
    setViewPayment(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingPayment(null);
  };

  const handleSave = (form) => {
    if (editingPayment) {
      setPayments((prev) =>
        prev.map((payment) =>
          payment.id === editingPayment.id
            ? { ...payment, ...form }
            : payment
        )
      );
    } else {
      const nextNumber =
        Math.max(
          5019,
          ...payments.map((payment) =>
            Number(payment.receiptId.replace("RCP-", ""))
          )
        ) + 1;

      const date = new Date(form.date + "T00:00:00").toLocaleDateString(
        "en-GB",
        { day: "2-digit", month: "short", year: "numeric" }
      );

      setPayments((prev) => [
        ...prev,
        {
          ...form,
          id: Date.now(),
          receiptId: `RCP-${nextNumber}`,
          date,
        },
      ]);

      setCurrentPage(1);
    }

    closeModal();
  };

  // DELETE

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this payment?")) {
      return;
    }

    setPayments((prev) =>
      prev.filter((payment) => payment.id !== id)
    );

    setActiveMenu(null);
    setViewPayment(null);
  };

  // CSV EXPORT

  const handleExport = () => {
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
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nettech-fees-payments.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const selectClass =
    "h-[38px] appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-8 text-xs font-medium text-slate-700 outline-none focus:border-[#27899F]";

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
            Fees & Payments
          </span>
        </div>

        {/* PAGE HEADER */}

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

        {/* SUMMARY CARDS */}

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

        {/* PAYMENT TABLE */}

        <div className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* TOOLBAR */}

          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-3 sm:flex-row sm:items-center">
            <div className="flex flex-col flex-wrap gap-2 sm:flex-row">

              {/* SEARCH */}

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

              {/* STATUS FILTER */}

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

                      {sortDirection === "none" && (
                        <ArrowUpDown size={13} />
                      )}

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
                {paginatedPayments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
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

                    {/* ACTIONS */}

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
                ))}

                {paginatedPayments.length === 0 && (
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

          {/* PAGINATION */}

          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-3 py-3 sm:flex-row sm:items-center sm:px-4">
            <p className="text-xs text-slate-500">
              Showing{" "}
              {filteredPayments.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredPayments.length
              )}{" "}
              of {filteredPayments.length}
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
                disabled={currentPage >= totalPages || totalPages === 0}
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

      {/* ADD / EDIT MODAL */}

      <PaymentModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSave}
        editingPayment={editingPayment}
      />

      {/* VIEW PAYMENT DETAILS */}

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
