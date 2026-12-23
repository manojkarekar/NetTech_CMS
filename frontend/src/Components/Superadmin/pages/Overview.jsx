
import { useEffect, useMemo, useState } from "react";
import branchService from "../../../Services/branchService";

import {
  CalendarDays,
  Building2,
  GraduationCap,
  Clock,
  ChevronDown,
  TrendingUp,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

// ================= HELPERS =================

const formatNumber = (value) =>
  Number(value || 0).toLocaleString("en-IN");

const normalizeStatus = (status) =>
  String(status || "").toUpperCase();

const getManagerName = (manager) => {
  if (!manager) return "Not Assigned";

  if (typeof manager === "string") return manager;

  return manager.name || manager.full_name || manager.email || "Not Assigned";
};

// ================= STAT CARD =================

function StatCard({ item }) {
  const Icon = item.icon;

  const colorStyles = {
    blue: "bg-sky-50 text-sky-700",
    green: "bg-emerald-50 text-emerald-700",
    purple: "bg-purple-50 text-purple-700",
    orange: "bg-orange-50 text-orange-700",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 transition hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className={`rounded-lg p-2.5 ${colorStyles[item.color]}`}>
          <Icon size={20} />
        </div>

        <p className="text-sm font-medium text-slate-600">
          {item.title}
        </p>
      </div>

      <h2 className="mt-3 text-2xl font-bold text-slate-800">
        {item.value}
      </h2>

      <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
        <span>{item.description}</span>
      </div>
    </div>
  );
}

// ================= BRANCH STATUS CHART =================

function AnalyticsChart({ activeBranches, inactiveBranches, totalBranches }) {
  const maxValue = Math.max(activeBranches, inactiveBranches, 1);

  const chartItems = [
    {
      name: "Active",
      value: activeBranches,
      color: "bg-[#27899F]",
    },
    {
      name: "Inactive",
      value: inactiveBranches,
      color: "bg-[#79B9C2]",
    },
  ];

  return (
    <div className="mt-6 w-full">
      {totalBranches === 0 ? (
        <div className="flex h-[210px] items-center justify-center text-sm text-slate-500">
          No branch data available.
        </div>
      ) : (
        <div className="flex h-[210px]">
          <div className="flex flex-col justify-between pb-7 pr-3 text-right text-xs text-slate-500">
            <span>{formatNumber(maxValue)}</span>
            <span>{formatNumber(Math.round(maxValue * 0.75))}</span>
            <span>{formatNumber(Math.round(maxValue * 0.5))}</span>
            <span>{formatNumber(Math.round(maxValue * 0.25))}</span>
            <span>0</span>
          </div>

          <div className="relative flex flex-1 items-end justify-around border-b border-slate-200">
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-7">
              {[0, 1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="w-full border-t border-dashed border-slate-200"
                />
              ))}
            </div>

            {chartItems.map((item) => (
              <div
                key={item.name}
                className="relative z-10 flex h-full flex-1 flex-col items-center justify-end"
              >
                <div
                  className={`w-10 rounded-t-md transition-all sm:w-14 ${item.color}`}
                  style={{
                    height: `${(item.value / maxValue) * 180}px`,
                  }}
                  title={`${item.name}: ${item.value}`}
                />

                <span className="absolute -bottom-7 text-xs text-slate-500">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ================= BRANCH DISTRIBUTION =================

function BranchDistribution({ activeBranches, inactiveBranches }) {
  const total = activeBranches + inactiveBranches;

  const activePercentage =
    total > 0 ? (activeBranches / total) * 100 : 0;

  const inactivePercentage =
    total > 0 ? (inactiveBranches / total) * 100 : 0;

  const circumference = 2 * Math.PI * 48;

  const activeDash = (activePercentage / 100) * circumference;
  const inactiveDash = (inactivePercentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
      <div className="relative h-40 w-40 shrink-0">
        <svg viewBox="0 0 120 120" className="-rotate-90">
          <circle
            cx="60"
            cy="60"
            r="48"
            fill="none"
            stroke="#E8EFF0"
            strokeWidth="13"
          />

          {total > 0 && (
            <>
              <circle
                cx="60"
                cy="60"
                r="48"
                fill="none"
                stroke="#27899F"
                strokeWidth="13"
                strokeDasharray={`${activeDash} ${circumference - activeDash}`}
              />

              <circle
                cx="60"
                cy="60"
                r="48"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="13"
                strokeDasharray={`${inactiveDash} ${circumference - inactiveDash}`}
                strokeDashoffset={-activeDash}
              />
            </>
          )}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-slate-800">
            {formatNumber(total)}
          </span>

          <span className="text-xs text-slate-500">
            Total branches
          </span>
        </div>
      </div>

      <div className="w-full space-y-4">
        <div className="flex items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#27899F]" />
            <span className="text-slate-600">Active Branches</span>
          </div>

          <span className="font-semibold text-slate-800">
            {formatNumber(activeBranches)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-amber-500" />
            <span className="text-slate-600">Inactive Branches</span>
          </div>

          <span className="font-semibold text-slate-800">
            {formatNumber(inactiveBranches)}
          </span>
        </div>

        <div className="border-t border-slate-100 pt-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Active Rate</span>

            <span className="font-semibold text-slate-800">
              {total > 0 ? `${activePercentage.toFixed(1)}%` : "0%"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ================= BRANCH TABLE =================

function BranchOverview({ branches, loading, error, onRetry }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h3 className="font-semibold text-slate-800">
            Branch Overview
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Live branch information from your backend
          </p>
        </div>

        <button
          type="button"
          onClick={onRetry}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh Branches
        </button>
      </div>

      {error && (
        <div className="mx-5 mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Failed to load branches</p>
            <p>{error}</p>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[950px] text-left text-sm">
          <thead className="bg-slate-50 text-xs text-slate-600">
            <tr>
              {[
                "Branch Name",
                "Branch Code",
                "Branch Manager",
                "Total Students",
                "Total Employees",
                "Monthly Revenue",
                "Status",
              ].map((heading) => (
                <th key={heading} className="px-4 py-4 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {loading && branches.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-slate-500"
                >
                  <div className="flex items-center justify-center gap-2">
                    <RefreshCw size={17} className="animate-spin" />
                    Loading branches from backend...
                  </div>
                </td>
              </tr>
            )}

            {!loading && !error && branches.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-slate-500"
                >
                  No branches found. Create your first branch.
                </td>
              </tr>
            )}

            {branches.map((branch) => {
              const active =
                normalizeStatus(branch.status) === "ACTIVE";

              return (
                <tr
                  key={branch.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-4 py-4 font-semibold text-slate-800">
                    {branch.name || "Unnamed Branch"}
                  </td>

                  <td className="px-4 py-4 text-slate-600">
                    {branch.code || "-"}
                  </td>

                  <td className="px-4 py-4 text-slate-600">
                    {getManagerName(branch.manager)}
                  </td>

                  <td className="px-4 py-4 text-slate-600">
                    -
                  </td>

                  <td className="px-4 py-4 text-slate-600">
                    -
                  </td>

                  <td className="px-4 py-4 text-slate-600">
                    -
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        active
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          active ? "bg-emerald-600" : "bg-amber-500"
                        }`}
                      />

                      {branch.status || "UNKNOWN"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
        Student count, employee count, and monthly revenue require separate backend data.
      </div>
    </div>
  );
}

// ================= MAIN OVERVIEW =================

const Overview = () => {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState("Branch Status");
  const [period, setPeriod] = useState("Current");

  const tabs = ["Branch Status"];

  // ================= FETCH BRANCHES =================

  const loadBranches = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await branchService.getBranches();

      const branchList = Array.isArray(data)
        ? data
        : Array.isArray(data?.results)
          ? data.results
          : Array.isArray(data?.data)
            ? data.data
            : [];

      setBranches(branchList);
    } catch (err) {
      console.error("Branch loading error:", err);

      setError(
        err.message ||
          "Unable to load branch information. Check your API and authentication."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const fetchBranches = async () => {
    try {
      setError("");

      const data = await branchService.getBranches();

      const branchList = Array.isArray(data)
        ? data
        : Array.isArray(data.results)
          ? data.results
          : Array.isArray(data.data)
            ? data.data
            : [];

      setBranches(branchList);
    } catch (err) {
      console.error("Branch loading error:", err);

      setError(
        err.message ||
          "Unable to load branch information."
      );
    } finally {
      setLoading(false);
    }
  };

  fetchBranches();
}, []);

  // ================= DYNAMIC BRANCH METRICS =================

  const branchStats = useMemo(() => {
    const totalBranches = branches.length;

    const activeBranches = branches.filter(
      (branch) => normalizeStatus(branch.status) === "ACTIVE"
    ).length;

    const inactiveBranches = branches.filter(
      (branch) => normalizeStatus(branch.status) === "INACTIVE"
    ).length;

    const otherBranches = totalBranches - activeBranches - inactiveBranches;

    const activeRate =
      totalBranches > 0
        ? ((activeBranches / totalBranches) * 100).toFixed(1)
        : "0.0";

    return {
      totalBranches,
      activeBranches,
      inactiveBranches,
      otherBranches,
      activeRate,
    };
  }, [branches]);

  const stats = [
    {
      title: "Total Branches",
      value: loading && branches.length === 0
        ? "..."
        : formatNumber(branchStats.totalBranches),
      description: "Branches registered in the system",
      icon: Building2,
      color: "blue",
    },
    {
      title: "Active Branches",
      value: loading && branches.length === 0
        ? "..."
        : formatNumber(branchStats.activeBranches),
      description: "Currently active branches",
      icon: GraduationCap,
      color: "green",
    },
    {
      title: "Inactive Branches",
      value: loading && branches.length === 0
        ? "..."
        : formatNumber(branchStats.inactiveBranches),
      description: "Branches marked inactive",
      icon: Clock,
      color: "orange",
    },
    {
      title: "Branch Active Rate",
      value: loading && branches.length === 0
        ? "..."
        : `${branchStats.activeRate}%`,
      description: "Percentage of active branches",
      icon: TrendingUp,
      color: "purple",
    },
  ];

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#F3F7F8] p-4 sm:p-6 lg:p-7">
      <div className="mx-auto max-w-[1600px] space-y-5">

        {/* BREADCRUMB */}

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Building2 size={16} />
          <span>Workspace</span>
          <span>/</span>

          <span className="font-semibold text-slate-800">
            Overview
          </span>
        </div>

        {/* WELCOME BANNER */}

        <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#12394D] via-[#17576B] to-[#27899F] px-6 py-7 text-white sm:px-8">
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-200">
                <CalendarDays size={16} />
                {today}
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Welcome back, Super Admin!
              </h1>

              <p className="mt-2 text-sm text-slate-200">
                Here's your current branch overview across Nettech India Institute.
              </p>
            </div>

            <button
              type="button"
              onClick={loadBranches}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border border-white/30 bg-[#102F43]/80 px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#102F43] disabled:opacity-50"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh Data
            </button>
          </div>

          <Building2
            className="absolute -bottom-8 right-36 h-40 w-40 text-white opacity-[0.08]"
            strokeWidth={0.7}
          />

          <TrendingUp
            className="absolute right-8 top-5 h-28 w-28 text-white opacity-[0.08]"
            strokeWidth={0.7}
          />
        </section>

        {/* INSTITUTE SNAPSHOT */}

        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Institute Snapshot
              </h2>

              <p className="text-sm text-slate-500">
                Live branch metrics from the backend
              </p>
            </div>

            <div className="rounded-full border border-[#CDE3E5] bg-[#EAF5F5] px-4 py-2 text-xs font-semibold text-[#287D8E]">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#27899F]" />
              All Branches
              <ChevronDown className="ml-2 inline-block" size={14} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        {/* ANALYTICS + BRANCH DISTRIBUTION */}

        <section className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[1.55fr_1fr]">

          {/* BRANCH ANALYTICS */}

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-800">
                  Branch Analytics
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Current active and inactive branch counts
                </p>
              </div>

              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#27899F]"
              >
                <option>Current</option>
              </select>
            </div>

            <div className="mt-5 flex gap-1 overflow-x-auto border-b border-slate-200">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm font-semibold transition ${
                    activeTab === tab
                      ? "border-[#27899F] bg-[#EDF7F7] text-[#287D8E]"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <AnalyticsChart
              activeBranches={branchStats.activeBranches}
              inactiveBranches={branchStats.inactiveBranches}
              totalBranches={branchStats.totalBranches}
            />
          </div>

          {/* BRANCH DISTRIBUTION */}

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="font-bold text-slate-800">
              Branch Distribution
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Active and inactive branch breakdown
            </p>

            <div className="mt-6">
              <BranchDistribution
                activeBranches={branchStats.activeBranches}
                inactiveBranches={branchStats.inactiveBranches}
              />
            </div>
          </div>
        </section>

        {/* BRANCH OVERVIEW */}

        <BranchOverview
          branches={branches}
          loading={loading}
          error={error}
          onRetry={loadBranches}
        />

        {/* FOOTER */}

        <p className="pb-2 text-xs text-slate-500">
          Nettech India Institute · Live branch data from backend
        </p>
      </div>
    </div>
  );
};

export default Overview;
