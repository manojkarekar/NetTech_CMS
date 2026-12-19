import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Mail, UserPlus } from "lucide-react";
import {
  listBranchesRequest,
  listUsersRequest,
  provisionUserRequest,
} from "../api/authApi";

const ROLE_OPTIONS = [
  { code: "BRANCH_MANAGER", label: "Branch Manager", defaultPwd: "manager@123" },
  { code: "HR", label: "HR", defaultPwd: "hr@123" },
  { code: "SALES", label: "Sales / Counsellor", defaultPwd: "sales@123" },
  { code: "TRAINER", label: "Trainer", defaultPwd: "trainer@123" },
  { code: "STUDENT", label: "Student", defaultPwd: "student@123" },
  { code: "EMPLOYEE", label: "Employee / Staff", defaultPwd: "employee@123" },
  { code: "SUPER_ADMIN", label: "Super Admin", defaultPwd: "admin@123" },
];

export const RoleProvisionPanel = () => {
  const [branches, setBranches] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    role_code: "HR",
    branch_id: "",
    password: "",
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [branchList, userList] = await Promise.all([
        listBranchesRequest(),
        listUsersRequest(),
      ]);
      setBranches(Array.isArray(branchList) ? branchList : []);
      setUsers(Array.isArray(userList) ? userList : []);
      if (Array.isArray(branchList) && branchList.length > 0 && !form.branch_id) {
        setForm((prev) => ({ ...prev, branch_id: String(branchList[0].id) }));
      }
    } catch {
      // Ignore initial load error if user has no branches yet
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedRole = ROLE_OPTIONS.find((r) => r.code === form.role_code);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", message: "" });
    setSubmitting(true);

    try {
      const payload = {
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        role_code: form.role_code,
        branch_id:
          form.role_code === "SUPER_ADMIN"
            ? null
            : form.branch_id
            ? Number(form.branch_id)
            : null,
        password: form.password.trim(),
      };

      const res = await provisionUserRequest(payload);
      setFeedback({
        type: "success",
        message: `Account created for ${res.user.email} (${selectedRole?.label}). Congratulations email sent${
          res.default_password_sent
            ? ` with default password "${selectedRole?.defaultPwd}".`
            : "."
        }`,
      });
      setForm((prev) => ({
        ...prev,
        full_name: "",
        email: "",
        phone: "",
        password: "",
      }));
      loadData();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Failed to provision user account.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-[#17384f]">
          Add User &amp; Assign Role
        </h3>
        <p className="text-[11px] text-slate-400 mt-1">
          Create an account for any role (Branch Manager, HR, Trainer, Sales, Student, Employee) and automatically send their welcome email with login credentials.
        </p>
      </div>

      {feedback.message && (
        <div
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${
            feedback.type === "error"
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
        >
          {feedback.type === "error" ? (
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="border border-slate-200 rounded-xl p-5 space-y-4 bg-[#f9fcfd]"
      >
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#17384f] mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              placeholder="e.g. Priya Shah"
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-xs bg-white outline-none focus:border-[#2586a3]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17384f] mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="user@nettechindia.in"
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-xs bg-white outline-none focus:border-[#2586a3]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17384f] mb-1.5">
              Role *
            </label>
            <select
              value={form.role_code}
              onChange={(e) => setForm({ ...form, role_code: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-xs bg-white outline-none focus:border-[#2586a3]"
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r.code} value={r.code}>
                  {r.label} (default: {r.defaultPwd})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17384f] mb-1.5">
              Assigned Branch {form.role_code === "SUPER_ADMIN" ? "(Global)" : "*"}
            </label>
            <select
              value={form.role_code === "SUPER_ADMIN" ? "" : form.branch_id}
              disabled={form.role_code === "SUPER_ADMIN"}
              required={form.role_code !== "SUPER_ADMIN"}
              onChange={(e) => setForm({ ...form, branch_id: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-xs bg-white outline-none focus:border-[#2586a3] disabled:bg-slate-100"
            >
              {form.role_code === "SUPER_ADMIN" ? (
                <option value="">All Branches</option>
              ) : branches.length === 0 ? (
                <option value="">Create a branch first</option>
              ) : (
                branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.code})
                  </option>
                ))
              )}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17384f] mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-xs bg-white outline-none focus:border-[#2586a3]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17384f] mb-1.5">
              Custom Password (Optional)
            </label>
            <input
              type="text"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder={`Leave blank for ${selectedRole?.defaultPwd}`}
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-xs bg-white outline-none focus:border-[#2586a3]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <Mail size={13} className="text-[#2586a3]" />
            <span>Sends welcome email with login credentials &amp; password setup link.</span>
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2586a3] hover:bg-[#1e6f88] text-white text-xs font-semibold transition cursor-pointer disabled:opacity-60"
          >
            <UserPlus size={14} />
            <span>{submitting ? "Creating..." : "Create & Send Welcome Email"}</span>
          </button>
        </div>
      </form>

      {/* Provisioned Users List */}
      <div className="border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 bg-[#f6f9fa] border-b border-slate-200 flex items-center justify-between">
          <h4 className="text-xs font-semibold text-[#17384f]">
            Provisioned Accounts ({users.length})
          </h4>
        </div>

        {loading ? (
          <div className="p-4 text-xs text-slate-400">Loading accounts...</div>
        ) : users.length === 0 ? (
          <div className="p-4 text-xs text-slate-400">No provisioned accounts yet.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {users.map((u) => (
              <div
                key={u.id}
                className="px-4 py-3 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800 truncate">
                    {u.full_name || u.email}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">{u.email}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {(u.roles || []).map((r) => (
                    <span
                      key={r.id}
                      className="px-2.5 py-1 rounded-md bg-[#f0f8fa] border border-[#cfe7ee] text-[#17384f] text-[11px] font-medium"
                    >
                      {r.role_name} · {r.branch_name || "All Branches"}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
