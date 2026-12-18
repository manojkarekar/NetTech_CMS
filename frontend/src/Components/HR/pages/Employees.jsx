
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
} from 'lucide-react';

const Employees = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [recordFilter, setRecordFilter] = useState('All records');
  const [currentPage, setCurrentPage] = useState(3);

  const tabs = ['All', 'Active', 'Pending', 'Archived'];

  const stats = [
    {
      title: 'Total Employees',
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
      iconBg: 'bg-slate-100',
      iconColor: 'text-slate-600',
    },
  ];

  const records = [
    {
      employee: 'Monthly operations review',
      id: 'NET-24061',
      department: 'Priya Shah',
      branch: 'Today',
      status: 'Active',
      statusStyle: 'bg-slate-100 text-slate-600',
    },
    {
      employee: 'Andheri branch update',
      id: 'NET-24060',
      department: 'Rahul Sharma',
      branch: 'Yesterday',
      status: 'Completed',
      statusStyle: 'bg-emerald-50 text-emerald-700',
    },
    {
      employee: 'Academic cycle review',
      id: 'NET-24059',
      department: 'Ankit Rao',
      branch: '22 Jun',
      status: 'In progress',
      statusStyle: 'bg-sky-50 text-sky-700',
    },
    {
      employee: 'System configuration',
      id: 'NET-24058',
      department: 'Vikram Desai',
      branch: '20 Jun',
      status: 'Review',
      statusStyle: 'bg-amber-50 text-amber-700',
    },
  ];

  // Clear all selected tabs, search and filters.
  const handleClearFilters = () => {
    setSearchQuery('');
    setRecordFilter('All records');
    setActiveTab('All');
    setCurrentPage(3);
  };

  // Filter employee records using search, tabs and dropdown.
  const filteredRecords = records.filter((row) => {
    const matchesSearch =
      row.employee.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTab =
      activeTab === 'All' ||
      (activeTab === 'Active' && row.status === 'Active') ||
      (activeTab === 'Pending' &&
        ['In progress', 'Review'].includes(row.status)) ||
      (activeTab === 'Archived' && row.status === 'Completed');

    const matchesFilter =
      recordFilter === 'All records' || row.status === recordFilter;

    return matchesSearch && matchesTab && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6 md:p-8 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              Employees
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage employees records, activity and day-to-day operations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition shadow-xs"
            >
              <FileText className="w-4 h-4 text-slate-500" />
              Export
            </button>

            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1e293b] text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition shadow-xs"
            >
              <Plus className="w-4 h-4" />
              Add new
            </button>
          </div>
        </div>

        {/* Summary Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;

            return (
              <div
                key={index}
                className="bg-white border border-slate-200/80 rounded-xl p-5 flex flex-col justify-between shadow-2xs"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <p className="text-2xl font-bold text-slate-900 mt-2">
                      {stat.value}
                    </p>
                  </div>

                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${stat.iconBg}`}
                  >
                    <IconComponent className={`w-4 h-4 ${stat.iconColor}`} />
                  </div>
                </div>

                <p className="text-xs text-slate-400 mt-5">
                  {stat.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Main Content Card */}
        <div className="bg-white border border-slate-200/80 rounded-xl shadow-2xs overflow-hidden">

          {/* Filter Tabs */}
          <div className="border-b border-slate-200 px-6 flex items-center gap-6">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab);
                    setCurrentPage(1);
                  }}
                  className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                    isActive
                      ? 'border-slate-900 text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Search and Filter Bar */}
          <div className="p-6 flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search employees..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <div className="relative">
              <select
                value={recordFilter}
                onChange={(e) => {
                  setRecordFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="appearance-none bg-white border border-slate-200 rounded-lg pl-4 pr-9 py-2 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-200 cursor-pointer"
              >
                <option value="All records">All records</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
                <option value="In progress">In progress</option>
                <option value="Review">Review</option>
              </select>

              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition"
            >
              <XCircle className="w-4 h-4 text-slate-400" />
              Clear filters
            </button>
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left border-collapse">
              <thead>
                <tr className="border-y border-slate-100 bg-slate-50/40 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-6">Employee</th>
                  <th className="py-3.5 px-4">Employee ID</th>
                  <th className="py-3.5 px-4">Department</th>
                  <th className="py-3.5 px-4">Branch</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="py-4 px-6 font-medium text-slate-700">
                        {row.employee}
                      </td>

                      <td className="py-4 px-4 text-slate-500">
                        {row.id}
                      </td>

                      <td className="py-4 px-4 text-slate-600">
                        {row.department}
                      </td>

                      <td className="py-4 px-4 text-slate-500">
                        {row.branch}
                      </td>

                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${row.statusStyle}`}
                        >
                          {row.status}
                        </span>
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            className="px-3 py-1.5 border border-slate-200 rounded-md text-xs font-medium text-slate-600 hover:bg-slate-50 transition"
                          >
                            View details
                          </button>

                          <button
                            type="button"
                            title="Document"
                            className="p-1.5 border border-slate-200 rounded-md text-slate-500 hover:bg-slate-50 transition"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            title="Remove"
                            className="p-1.5 border border-slate-200 rounded-md text-slate-500 hover:bg-slate-50 transition"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="py-10 text-center text-sm text-slate-400"
                    >
                      No employee records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer and Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-slate-100">
            <p className="text-xs text-slate-400">
              Showing {filteredRecords.length} of {records.length} records
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.max(1, p - 1))
                }
                className="px-3 py-1.5 border border-slate-200 rounded-md text-xs text-slate-600 hover:bg-slate-50 transition"
              >
                Previous
              </button>

              {[1, 2, 3].map((page) => (
                <button
                  type="button"
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-md text-xs font-medium transition ${
                    currentPage === page
                      ? 'bg-[#1e293b] text-white'
                      : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.min(3, p + 1))
                }
                className="px-3 py-1.5 border border-slate-200 rounded-md text-xs text-slate-600 hover:bg-slate-50 transition"
              >
                Next
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Employees;
