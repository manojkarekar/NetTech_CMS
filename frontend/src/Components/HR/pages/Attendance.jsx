 
import React, { useState } from 'react';
import {
  TrendingUp,
  Check,
  Clock,
  Sparkles,
  Search,
  ChevronDown,
  XCircle,
  FileText,
} from 'lucide-react';

const Attendance = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [recordFilter, setRecordFilter] = useState('All records');
  const [currentPage, setCurrentPage] = useState(1);

  const tabs = ['All', 'Active', 'Pending', 'Archived'];

  // Attendance summary cards.
  const stats = [
    {
      title: 'Total Employee Attendance',
      value: '92%',
      subtitle: '+12 this month',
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

  // Sample employee attendance records.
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

  // Apply search, tab and dropdown filters.
  const filteredRecords = records.filter((row) => {
    const searchMatch =
      row.employee.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.department.toLowerCase().includes(searchQuery.toLowerCase());

    const tabMatch =
      activeTab === 'All' ||
      (activeTab === 'Active' && row.status === 'Active') ||
      (activeTab === 'Pending' &&
        (row.status === 'Review' || row.status === 'In progress')) ||
      (activeTab === 'Archived' && row.status === 'Completed');

    const filterMatch =
      recordFilter === 'All records' || row.status === recordFilter;

    return searchMatch && tabMatch && filterMatch;
  });

  const handleClearFilters = () => {
    setSearchQuery('');
    setRecordFilter('All records');
    setActiveTab('All');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-5 md:p-8 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Page Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
            Employee Attendance
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Manage employee attendance records, activity and day-to-day operations.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;

            return (
              <div
                key={index}
                className="bg-white border border-slate-200/80 rounded-xl p-5 flex flex-col justify-between shadow-sm min-h-[165px]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <p className="text-2xl font-bold text-slate-900 mt-3">
                      {stat.value}
                    </p>
                  </div>

                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.iconBg}`}
                  >
                    <IconComponent
                      className={`w-5 h-5 ${stat.iconColor}`}
                    />
                  </div>
                </div>

                <p className="text-xs text-slate-400 mt-5">
                  {index === 0 && '↗ '}
                  {stat.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Attendance Table Card */}
        <div className="bg-white border border-slate-200/80 rounded-xl shadow-sm overflow-hidden">

          {/* Tabs */}
          <div className="border-b border-slate-200 px-6 flex items-center gap-7 overflow-x-auto">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setCurrentPage(1);
                  }}
                  className={`py-5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-[#25869a] text-[#25869a]'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Search and Filters */}
          <div className="p-5 flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search employee attendance..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <div className="relative">
              <select
                value={recordFilter}
                onChange={(e) => {
                  setRecordFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="appearance-none bg-white border border-slate-200 rounded-lg pl-4 pr-10 py-3 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-200 cursor-pointer"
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
              onClick={handleClearFilters}
              className="inline-flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition"
            >
              <XCircle className="w-4 h-4 text-slate-400" />
              Clear filters
            </button>
          </div>

          {/* Attendance Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-y border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-4 px-6">Employee</th>
                  <th className="py-4 px-4">Employee ID</th>
                  <th className="py-4 px-4">Department</th>
                  <th className="py-4 px-4">Branch</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-6">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="py-5 px-6 font-medium text-[#287b8e]">
                        {row.employee}
                      </td>

                      <td className="py-5 px-4 text-slate-500">
                        {row.id}
                      </td>

                      <td className="py-5 px-4 text-slate-600">
                        {row.department}
                      </td>

                      <td className="py-5 px-4 text-slate-500">
                        {row.branch}
                      </td>

                      <td className="py-5 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${row.statusStyle}`}
                        >
                          {row.status}
                        </span>
                      </td>

                      <td className="py-5 px-6">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => alert(`Viewing ${row.employee}`)}
                            className="px-3 py-2 border border-slate-200 rounded-md text-xs font-medium text-slate-600 hover:bg-slate-50 transition whitespace-nowrap"
                          >
                            View details
                          </button>

                          <button
                            title="Document"
                            onClick={() => alert(`Document: ${row.id}`)}
                            className="p-2 border border-slate-200 rounded-md text-slate-500 hover:bg-slate-50 transition"
                          >
                            <FileText className="w-4 h-4" />
                          </button>

                          <button
                            title="Remove"
                            onClick={() =>
                              alert(`Remove action for ${row.id}`)
                            }
                            className="p-2 border border-slate-200 rounded-md text-slate-500 hover:text-red-500 hover:bg-red-50 transition"
                          >
                            <span className="text-lg leading-none">×</span>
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
                      No attendance records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer and Pagination */}
          <div className="px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400">
              Showing {filteredRecords.length} of {records.length} records
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                className="px-3 py-2 border border-slate-200 rounded-md text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 rounded-md text-xs font-medium transition ${
                    currentPage === page
                      ? 'bg-[#1e4058] text-white'
                      : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() =>
                  setCurrentPage((page) => Math.min(3, page + 1))
                }
                className="px-3 py-2 border border-slate-200 rounded-md text-xs text-slate-600 hover:bg-slate-50"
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

export default Attendance;
