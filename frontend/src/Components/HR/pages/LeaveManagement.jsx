
import React, { useState } from 'react';
import {
  FileText,
  Plus,
  TrendingUp,
  Check,
  Clock,
  Sparkles,
  Search,
  ChevronDown,
  XCircle,
  X,
} from 'lucide-react';

// Leave Management page for managing leave records and their status.
const LeaveManagement = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [recordFilter, setRecordFilter] = useState('All records');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const [records, setRecords] = useState([
    {
      employee: 'Monthly operations review',
      id: 'NET-24061',
      owner: 'Priya Shah',
      updated: 'Today',
      status: 'Active',
      statusStyle: 'bg-slate-100 text-slate-600',
    },
    {
      employee: 'Andheri branch update',
      id: 'NET-24060',
      owner: 'Rahul Sharma',
      updated: 'Yesterday',
      status: 'Completed',
      statusStyle: 'bg-emerald-50 text-emerald-700',
    },
    {
      employee: 'Academic cycle review',
      id: 'NET-24059',
      owner: 'Ankit Rao',
      updated: '22 Jun',
      status: 'In progress',
      statusStyle: 'bg-sky-50 text-sky-700',
    },
    {
      employee: 'System configuration',
      id: 'NET-24058',
      owner: 'Vikram Desai',
      updated: '20 Jun',
      status: 'Review',
      statusStyle: 'bg-amber-50 text-amber-700',
    },
  ]);

  const [newRecord, setNewRecord] = useState({
    employee: '',
    owner: '',
    status: 'Active',
  });

  const tabs = ['All', 'Active', 'Pending', 'Archived'];

  const stats = [
    {
      title: 'Total Leave Management',
      value: '186',
      subtitle: '↗ +12 this month',
      icon: TrendingUp,
      iconBg: 'bg-sky-50',
      iconColor: 'text-sky-600',
    },
    {
      title: 'Active',
      value: '172',
      subtitle: '92.5% of total',
      icon: Check,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      title: 'Pending review',
      value: '8',
      subtitle: 'Needs attention',
      icon: Clock,
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Updated today',
      value: '24',
      subtitle: 'Latest at 10:42 AM',
      icon: Sparkles,
      iconBg: 'bg-sky-50',
      iconColor: 'text-sky-600',
    },
  ];

  // Filter leave records according to tab, search and status selection.
  const filteredRecords = records.filter((row) => {
    const matchesSearch =
      row.employee.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.owner.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTab =
      activeTab === 'All' ||
      (activeTab === 'Active' && row.status === 'Active') ||
      (activeTab === 'Pending' &&
        ['In progress', 'Review'].includes(row.status)) ||
      (activeTab === 'Archived' && row.status === 'Completed');

    const matchesStatus =
      recordFilter === 'All records' || row.status === recordFilter;

    return matchesSearch && matchesTab && matchesStatus;
  });

  const recordsPerPage = 4;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredRecords.length / recordsPerPage)
  );

  const currentRecords = filteredRecords.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  // Reset all applied filters.
  const handleClearFilters = () => {
    setSearchQuery('');
    setRecordFilter('All records');
    setActiveTab('All');
    setCurrentPage(1);
  };

  // Export leave records as a CSV file.
  const handleExport = () => {
    const csvRows = [
      ['Record', 'Reference', 'Owner', 'Updated', 'Status'],
      ...filteredRecords.map((row) => [
        row.employee,
        row.id,
        row.owner,
        row.updated,
        row.status,
      ]),
    ];

    const csvContent = csvRows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')
      )
      .join('\n');

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'Leave-Management.csv';
    link.click();

    URL.revokeObjectURL(url);
  };

  // Add a new leave management record.
  const handleAddRecord = (event) => {
    event.preventDefault();

    const newEntry = {
      employee: newRecord.employee,
      id: `NET-${Date.now().toString().slice(-5)}`,
      owner: newRecord.owner,
      updated: 'Today',
      status: newRecord.status,
      statusStyle:
        newRecord.status === 'Active'
          ? 'bg-slate-100 text-slate-600'
          : newRecord.status === 'Completed'
          ? 'bg-emerald-50 text-emerald-700'
          : newRecord.status === 'In progress'
          ? 'bg-sky-50 text-sky-700'
          : 'bg-amber-50 text-amber-700',
    };

    setRecords((previous) => [newEntry, ...previous]);
    setNewRecord({
      employee: '',
      owner: '',
      status: 'Active',
    });
    setShowAddModal(false);
    setActiveTab('All');
    setRecordFilter('All records');
    setSearchQuery('');
    setCurrentPage(1);
  };

  // Remove a selected record.
  const handleDelete = (id) => {
    setRecords((previous) =>
      previous.filter((row) => row.id !== id)
    );
    setSelectedRecord(null);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-5 md:p-8 font-sans text-slate-800">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page heading and action buttons */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Leave Management
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage leave management records, activity and day-to-day operations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <FileText className="h-4 w-4 text-slate-500" />
              Export
            </button>

            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1e3b50] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#142e40]"
            >
              <Plus className="h-4 w-4" />
              Add new
            </button>
          </div>
        </div>

        {/* Summary metric cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const IconComponent = stat.icon;

            return (
              <div
                key={stat.title}
                className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <p className="mt-2 text-2xl font-bold text-slate-900">
                      {stat.value}
                    </p>
                  </div>

                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.iconBg}`}>
                    <IconComponent className={`h-4 w-4 ${stat.iconColor}`} />
                  </div>
                </div>

                <p className="mt-5 text-xs text-slate-400">
                  {stat.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Main content card */}
        <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">

          {/* Filter tabs */}
          <div className="flex items-center gap-6 border-b border-slate-200 px-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setCurrentPage(1);
                }}
                className={`border-b-2 py-5 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'border-[#278ba0] text-[#278ba0]'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search and filter bar */}
          <div className="flex flex-wrap items-center gap-3 p-5">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search leave management..."
                className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <div className="relative">
              <select
                value={recordFilter}
                onChange={(event) => {
                  setRecordFilter(event.target.value);
                  setCurrentPage(1);
                }}
                className="cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm text-slate-600 outline-none focus:ring-2 focus:ring-slate-200"
              >
                <option value="All records">All records</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
                <option value="In progress">In progress</option>
                <option value="Review">Review</option>
              </select>

              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>

            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50"
            >
              <XCircle className="h-4 w-4 text-slate-400" />
              Clear filters
            </button>
          </div>

          {/* Leave management records table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-y border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-4">Record</th>
                  <th className="px-4 py-4">Reference</th>
                  <th className="px-4 py-4">Owner</th>
                  <th className="px-4 py-4">Updated</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-sm">
                {currentRecords.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-5 font-semibold text-[#287d91]">
                      {row.employee}
                    </td>

                    <td className="px-4 py-5 text-slate-500">
                      {row.id}
                    </td>

                    <td className="px-4 py-5 text-slate-600">
                      {row.owner}
                    </td>

                    <td className="px-4 py-5 text-slate-500">
                      {row.updated}
                    </td>

                    <td className="px-4 py-5">
                      <span className={`inline-flex rounded-md px-2.5 py-1 text-xs font-medium ${row.statusStyle}`}>
                        {row.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedRecord(row)}
                          className="whitespace-nowrap rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
                        >
                          View details
                        </button>

                        <button
                          title="Document"
                          onClick={() => setSelectedRecord(row)}
                          className="rounded-md border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50"
                        >
                          <FileText className="h-4 w-4" />
                        </button>

                        <button
                          title="Remove"
                          onClick={() => handleDelete(row.id)}
                          className="rounded-md border border-slate-200 p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {currentRecords.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-5 py-10 text-center text-sm text-slate-500"
                    >
                      No records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table footer and pagination */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <p className="text-xs text-slate-400">
              Showing {filteredRecords.length === 0 ? 0 : (currentPage - 1) * recordsPerPage + 1}
              {' '}to {Math.min(currentPage * recordsPerPage, filteredRecords.length)}
              {' '}of {filteredRecords.length} records
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                className="rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`h-8 w-8 rounded-md text-xs font-medium transition ${
                    currentPage === page
                      ? 'bg-[#1e3b50] text-white'
                      : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                className="rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Add new record modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-800">
                  Add New Record
                </h2>

                <button onClick={() => setShowAddModal(false)}>
                  <X className="h-5 w-5 text-slate-500" />
                </button>
              </div>

              <form onSubmit={handleAddRecord} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Record name
                  </label>

                  <input
                    required
                    value={newRecord.employee}
                    onChange={(event) =>
                      setNewRecord({ ...newRecord, employee: event.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#278ba0]"
                    placeholder="Enter record name"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Owner
                  </label>

                  <input
                    required
                    value={newRecord.owner}
                    onChange={(event) =>
                      setNewRecord({ ...newRecord, owner: event.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#278ba0]"
                    placeholder="Enter owner name"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Status
                  </label>

                  <select
                    value={newRecord.status}
                    onChange={(event) =>
                      setNewRecord({ ...newRecord, status: event.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#278ba0]"
                  >
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                    <option value="In progress">In progress</option>
                    <option value="Review">Review</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#1e3b50] py-3 text-sm font-semibold text-white hover:bg-[#142e40]"
                >
                  Save Record
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Record details modal */}
        {selectedRecord && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-800">
                  Record Details
                </h2>

                <button onClick={() => setSelectedRecord(null)}>
                  <X className="h-5 w-5 text-slate-500" />
                </button>
              </div>

              <div className="space-y-4 text-sm">
                <p><strong>Record:</strong> {selectedRecord.employee}</p>
                <p><strong>Reference:</strong> {selectedRecord.id}</p>
                <p><strong>Owner:</strong> {selectedRecord.owner}</p>
                <p><strong>Updated:</strong> {selectedRecord.updated}</p>
                <p><strong>Status:</strong> {selectedRecord.status}</p>
              </div>

              <button
                onClick={() => setSelectedRecord(null)}
                className="mt-6 w-full rounded-lg bg-[#1e3b50] py-3 text-sm font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default LeaveManagement;
