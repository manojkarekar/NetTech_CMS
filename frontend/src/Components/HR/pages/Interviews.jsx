
import { useMemo, useState } from "react";
import {
  LineChart,
  Check,
  Clock3,
  Sparkles,
  FileText,
  Plus,
  Search,
  Settings2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  Download,
} from "lucide-react";

// Sample interview records displayed in the interviews table.
const interviewData = [
  {
    record: "Monthly operations review",
    reference: "NET-24061",
    owner: "Priya Shah",
    updated: "Today",
    status: "Active",
  },
  {
    record: "Andheri branch update",
    reference: "NET-24060",
    owner: "Rahul Sharma",
    updated: "Yesterday",
    status: "Completed",
  },
  {
    record: "Academic cycle review",
    reference: "NET-24059",
    owner: "Ankit Rao",
    updated: "22 Jun",
    status: "In progress",
  },
  {
    record: "System configuration",
    reference: "NET-24058",
    owner: "Vikram Desai",
    updated: "20 Jun",
    status: "Review",
  },
];

const tabs = ["All", "Active", "Pending", "Archived"];

// Main Interviews page with summary cards, filters and records table.
const Interviews = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [recordFilter, setRecordFilter] = useState("All records");
  const [currentPage, setCurrentPage] = useState(3);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [records, setRecords] = useState(interviewData);

  // Filter interview records according to tab, search and dropdown.
  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const matchesSearch =
        item.record.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.owner.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Active" && item.status === "Active") ||
        (activeTab === "Pending" &&
          ["In progress", "Review"].includes(item.status)) ||
        (activeTab === "Archived" && item.status === "Completed");

      const matchesFilter =
        recordFilter === "All records" ||
        item.status === recordFilter;

      return matchesSearch && matchesTab && matchesFilter;
    });
  }, [records, activeTab, searchTerm, recordFilter]);

  // Export currently filtered records as a CSV file.
  const handleExport = () => {
    const headers = ["Record", "Reference", "Owner", "Updated", "Status"];

    const rows = filteredRecords.map((item) => [
      item.record,
      item.reference,
      item.owner,
      item.updated,
      item.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((value) => `"${value}"`).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "interviews.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Remove an interview record after confirmation.
  const handleDelete = (reference) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (confirmed) {
      setRecords((previous) =>
        previous.filter((item) => item.reference !== reference)
      );
    }
  };

  // Add a new interview record to the table.
  const handleAddInterview = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const newRecord = {
      record: formData.get("record"),
      reference: `NET-${Math.floor(24062 + Math.random() * 900)}`,
      owner: formData.get("owner"),
      updated: "Today",
      status: "Active",
    };

    setRecords((previous) => [newRecord, ...previous]);
    setShowAddModal(false);
  };

  // Return the correct status badge styling.
  const getStatusStyle = (status) => {
    const styles = {
      Active: "bg-[#eef4f1] text-[#638477]",
      Completed: "bg-[#edf7f1] text-[#63927b]",
      "In progress": "bg-[#eaf5f6] text-[#5c8990]",
      Review: "bg-[#fff5e4] text-[#a58a5d]",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-full bg-[#f3f7f8] px-6 py-7 md:px-9">

      {/* Page heading and top actions */}
      <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#278ca4]"></span>
            <span className="text-[11px] font-bold uppercase tracking-[1.3px] text-[#39869a]">
              HR MANAGER
            </span>
          </div>

          <h1 className="text-[30px] font-medium leading-tight text-[#173b50]">
            Interviews
          </h1>

          <p className="mt-3 text-[13px] text-[#89969c]">
            Manage interviews records, activity and day-to-day operations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="flex h-11 items-center gap-2 rounded-lg border border-[#e1e8ea] bg-white px-4 text-[12px] font-medium text-[#61747c] transition hover:bg-gray-50"
          >
            <FileText size={16} />
            Export
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex h-11 items-center gap-2 rounded-lg bg-[#153e57] px-5 text-[12px] font-semibold text-white transition hover:bg-[#20546e]"
          >
            <Plus size={17} />
            Add new
          </button>
        </div>
      </div>

      {/* Interview summary cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="flex min-h-[167px] flex-col justify-between rounded-2xl border border-[#e5ebed] bg-white p-5 shadow-[0_2px_8px_rgba(20,55,70,0.025)]">
          <div className="flex items-start justify-between">
            <p className="text-[12px] text-[#839197]">Total Interviews</p>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf6f7] text-[#35889b]">
              <LineChart size={22} />
            </div>
          </div>
          <h2 className="text-[28px] font-bold text-[#173b50]">186</h2>
          <p className="text-[10px] text-[#76978b]">↗ +12 this month</p>
        </div>

        <div className="flex min-h-[167px] flex-col justify-between rounded-2xl border border-[#e5ebed] bg-white p-5 shadow-[0_2px_8px_rgba(20,55,70,0.025)]">
          <div className="flex items-start justify-between">
            <p className="text-[12px] text-[#839197]">Active</p>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf7f1] text-[#5b927c]">
              <Check size={22} />
            </div>
          </div>
          <h2 className="text-[28px] font-bold text-[#173b50]">172</h2>
          <p className="text-[10px] text-[#8c999d]">92.5% of total</p>
        </div>

        <div className="flex min-h-[167px] flex-col justify-between rounded-2xl border border-[#e5ebed] bg-white p-5 shadow-[0_2px_8px_rgba(20,55,70,0.025)]">
          <div className="flex items-start justify-between">
            <p className="text-[12px] text-[#839197]">Pending review</p>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff5e7] text-[#b38b49]">
              <Clock3 size={22} />
            </div>
          </div>
          <h2 className="text-[28px] font-bold text-[#173b50]">8</h2>
          <p className="text-[10px] text-[#8c999d]">Needs attention</p>
        </div>

        <div className="flex min-h-[167px] flex-col justify-between rounded-2xl border border-[#e5ebed] bg-white p-5 shadow-[0_2px_8px_rgba(20,55,70,0.025)]">
          <div className="flex items-start justify-between">
            <p className="text-[12px] text-[#839197]">Updated today</p>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf6f7] text-[#35889b]">
              <Sparkles size={22} />
            </div>
          </div>
          <h2 className="text-[28px] font-bold text-[#173b50]">24</h2>
          <p className="text-[10px] text-[#8c999d]">Latest at 10:42 AM</p>
        </div>

      </div>

      {/* Tabs, filters and interview records table */}
      <div className="overflow-hidden rounded-2xl border border-[#e5ebed] bg-white shadow-[0_2px_8px_rgba(20,55,70,0.025)]">

        <div className="flex gap-7 border-b border-[#e8edef] px-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative py-5 text-[11px] font-medium transition ${
                activeTab === tab
                  ? "text-[#32869a]"
                  : "text-[#8b969b] hover:text-[#32869a]"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#32869a]"></span>
              )}
            </button>
          ))}
        </div>

        {/* Search and dropdown filters */}
        <div className="flex flex-col gap-3 border-b border-[#edf0f1] px-5 py-5 sm:flex-row sm:items-center">

          <div className="relative w-full sm:max-w-[337px]">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9aa6aa]"
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search interviews..."
              className="h-[43px] w-full rounded-lg border border-[#e2e8ea] bg-white pl-10 pr-4 text-[12px] text-[#53666e] outline-none placeholder:text-[#a0aaae] focus:border-[#398ca0]"
            />
          </div>

          <div className="relative">
            <select
              value={recordFilter}
              onChange={(event) => setRecordFilter(event.target.value)}
              className="h-[43px] min-w-[110px] appearance-none rounded-lg border border-[#e2e8ea] bg-white px-4 pr-9 text-[11px] text-[#68777d] outline-none focus:border-[#398ca0]"
            >
              <option>All records</option>
              <option>Active</option>
              <option>Completed</option>
              <option>In progress</option>
              <option>Review</option>
            </select>
            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#738187]"
            />
          </div>

          <button
            onClick={() => {
              setSearchTerm("");
              setRecordFilter("All records");
              setActiveTab("All");
              setCurrentPage(3);
            }}
            className="flex h-[43px] items-center justify-center gap-2 rounded-lg border border-[#e2e8ea] px-4 text-[11px] font-medium text-[#75848a] transition hover:bg-gray-50"
          >
            <Settings2 size={15} />
            Clear filters
          </button>
        </div>

        {/* Interview records table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left">

            <thead>
              <tr className="h-[37px] bg-[#f9fafb] text-[9px] font-semibold uppercase tracking-[0.5px] text-[#879399]">
                <th className="px-5 font-medium">Record</th>
                <th className="px-4 font-medium">Reference</th>
                <th className="px-4 font-medium">Owner</th>
                <th className="px-4 font-medium">Updated</th>
                <th className="px-4 font-medium">Status</th>
                <th className="px-4 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.map((item) => (
                  <tr
                    key={item.reference}
                    className="h-[60px] border-t border-[#edf0f1] text-[10px] text-[#879398] transition hover:bg-[#fbfcfc]"
                  >
                    <td className="px-5">
                      <span className="font-semibold text-[#397f91]">
                        {item.record}
                      </span>
                    </td>

                    <td className="px-4">{item.reference}</td>

                    <td className="px-4">{item.owner}</td>

                    <td className="px-4">{item.updated}</td>

                    <td className="px-4">
                      <span
                        className={`inline-flex rounded-md px-2 py-1 text-[9px] font-medium ${getStatusStyle(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-4">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedRecord(item)}
                          className="h-[33px] rounded-lg border border-[#e2e8ea] px-2.5 text-[9px] text-[#62818c] transition hover:bg-[#edf6f7]"
                        >
                          View details
                        </button>

                        <button
                          onClick={() => setSelectedRecord(item)}
                          title="View document"
                          className="flex h-[33px] w-[35px] items-center justify-center rounded-lg border border-[#e2e8ea] text-[#71848b] transition hover:bg-[#edf6f7]"
                        >
                          <FileText size={15} />
                        </button>

                        <button
                          onClick={() => handleDelete(item.reference)}
                          title="Delete record"
                          className="flex h-[33px] w-[35px] items-center justify-center rounded-lg border border-[#e2e8ea] text-[#b66f70] transition hover:bg-red-50"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="h-28 text-center text-[12px] text-[#8b999e]"
                  >
                    No interview records found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Table footer and pagination */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#edf0f1] px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-[10px] text-[#929da1]">
            Showing {filteredRecords.length} of {records.length} records
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              className="h-[33px] rounded-lg border border-[#e3e9eb] px-2.5 text-[10px] text-[#849196] hover:bg-gray-50"
            >
              Previous
            </button>

            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-[33px] w-[34px] rounded-lg border text-[10px] transition ${
                  currentPage === page
                    ? "border-[#153e57] bg-[#153e57] font-semibold text-white"
                    : "border-[#e3e9eb] text-[#849196] hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((page) => Math.min(3, page + 1))}
              className="flex h-[33px] items-center gap-1 rounded-lg border border-[#e3e9eb] px-2.5 text-[10px] text-[#849196] hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        </div>

      </div>

      {/* Add new interview modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#173b50]">
                Add New Interview
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddInterview} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs text-[#68777d]">
                  Interview Name
                </label>
                <input
                  name="record"
                  required
                  placeholder="Enter interview name"
                  className="h-11 w-full rounded-lg border border-[#e2e8ea] px-3 text-sm outline-none focus:border-[#398ca0]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#68777d]">
                  Owner
                </label>
                <input
                  name="owner"
                  required
                  placeholder="Enter owner name"
                  className="h-11 w-full rounded-lg border border-[#e2e8ea] px-3 text-sm outline-none focus:border-[#398ca0]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg border border-[#e2e8ea] px-4 py-2.5 text-xs text-[#68777d]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#153e57] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#20546e]"
                >
                  Add Interview
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Interview details modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#173b50]">
                Interview Details
              </h2>
              <button
                onClick={() => setSelectedRecord(null)}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs text-gray-400">Record</p>
                <p className="mt-1 font-medium text-[#397f91]">
                  {selectedRecord.record}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Reference</p>
                <p className="mt-1 text-[#53666e]">
                  {selectedRecord.reference}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Owner</p>
                <p className="mt-1 text-[#53666e]">
                  {selectedRecord.owner}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Updated</p>
                <p className="mt-1 text-[#53666e]">
                  {selectedRecord.updated}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Status</p>
                <span
                  className={`mt-1 inline-flex rounded-md px-2 py-1 text-xs ${getStatusStyle(
                    selectedRecord.status
                  )}`}
                >
                  {selectedRecord.status}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSelectedRecord(null)}
              className="mt-6 w-full rounded-lg bg-[#153e57] py-3 text-xs font-semibold text-white hover:bg-[#20546e]"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Page footer */}
      <div className="mt-9 flex flex-col justify-between gap-2 text-[10px] text-[#a0aaae] sm:flex-row">
        <p>© 2025 Nettech India <span className="mx-2">·</span> Institute Management System</p>
        <p>Secure workspace</p>
      </div>

    </div>
  );
};

export default Interviews;
