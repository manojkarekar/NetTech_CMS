import { useEffect, useState } from "react";
import { apiRequest } from "../../../features/auth/api/authApi";
import { createHR } from "../../../Services/hrService";

const DESIGNATION_OPTIONS = [
  { value: "HR_MANAGER", label: "HR Manager" },
  { value: "SENIOR_HR_MANAGER", label: "Senior HR Manager" },
  { value: "HR_EXECUTIVE", label: "HR Executive" },
  { value: "HR_ASSISTANT", label: "HR Assistant" },
];

const formatDesignation = (value) => {
  const match = DESIGNATION_OPTIONS.find((opt) => opt.value === value);
  return match ? match.label : value || "-";
};

const initialForm = {
  employee_name: "",
  email: "",
  password: "",
  confirm_password: "",
  branch: "",
  designation: "HR_MANAGER",
};

const HR = () => {
  const [hrUsers, setHrUsers] = useState([]);
  const [branches, setBranches] = useState([]);

  const [formData, setFormData] = useState(initialForm);

  const [showModal, setShowModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // -------------------------------
  // FETCH HR USERS
  // -------------------------------

  const fetchHRUsers = async () => {
    try {
      setFetching(true);

      const response = await apiRequest("/hr/");

      const data = Array.isArray(response)
        ? response
        : response?.results || response?.data || [];

      setHrUsers(data);
    } catch (err) {
      console.error("Fetch HR error:", err);
      setError(err.message || "Failed to load HR users.");
    } finally {
      setFetching(false);
    }
  };

  // -------------------------------
  // FETCH BRANCHES
  // -------------------------------

  const fetchBranches = async () => {
    try {
      const response = await apiRequest("/branches/");

      const data = Array.isArray(response)
        ? response
        : response?.results || response?.data || [];

      setBranches(data);
    } catch (err) {
      console.error("Fetch branches error:", err);
    }
  };

  useEffect(() => {
    fetchHRUsers();
    fetchBranches();
  }, []);

  // -------------------------------
  // INPUT CHANGE
  // -------------------------------

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -------------------------------
  // OPEN MODAL
  // -------------------------------

  const openModal = () => {
    setFormData(initialForm);
    setError("");
    setSuccess("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setShowModal(true);
  };

  // -------------------------------
  // CLOSE MODAL
  // -------------------------------

  const closeModal = () => {
    if (loading) return;

    setShowModal(false);
    setFormData(initialForm);
    setError("");
  };

  // -------------------------------
  // CREATE HR ACCOUNT
  // -------------------------------

  const handleAddHR = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const payload = {
        employee_name: formData.employee_name,
        email: formData.email,
        password: formData.password,
        confirm_password: formData.confirm_password,
        branch: Number(formData.branch),
        designation: formData.designation,
      };

      const response = await createHR(payload);

      console.log("HR created successfully:", response);

      setSuccess("HR account created successfully.");
      setFormData(initialForm);
      setShowModal(false);
      await fetchHRUsers();
    } catch (error) {
      console.error("Create HR Error:", error);
      setError(error.message || "Failed to create HR account");
    } finally {
      setLoading(false);
    }
  };

  // -------------------------------
  // SEARCH HR
  // -------------------------------

  const filteredHR = hrUsers.filter((hr) => {
    const name =
      hr.employee_name ||
      hr.user?.full_name ||
      hr.user?.first_name ||
      hr.full_name ||
      "";

    const email = hr.email || hr.user?.email || "";

    const branch =
      hr.branch_name ||
      hr.branch?.name ||
      hr.branch?.branch_name ||
      "";

    const designation = formatDesignation(hr.designation);

    const searchText = search.toLowerCase();

    return (
      name.toLowerCase().includes(searchText) ||
      email.toLowerCase().includes(searchText) ||
      branch.toLowerCase().includes(searchText) ||
      designation.toLowerCase().includes(searchText)
    );
  });

  // -------------------------------
  // UI
  // -------------------------------

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-4 md:p-8">
      {/* HEADER */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            HR Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage HR accounts and branch assignments.
          </p>
        </div>

        <button
          onClick={openModal}
          className="rounded-lg bg-[#278799] px-5 py-3 text-sm font-semibold text-white hover:bg-[#206f7e]"
        >
          + Add HR
        </button>
      </div>

      {/* SUCCESS */}

      {success && (
        <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* ERROR */}

      {error && !showModal && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* SEARCH AND ACTIONS */}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <input
          type="text"
          placeholder="Search HR employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#278799]"
        />

        <div className="flex gap-3">
          <button
            onClick={fetchHRUsers}
            disabled={fetching}
            className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
          >
            {fetching ? "Refreshing..." : "↻ Refresh"}
          </button>
        </div>
      </div>

      {/* HR TABLE */}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[750px] text-left">
          <thead className="bg-slate-50 text-sm text-slate-600">
            <tr>
              <th className="px-5 py-4">Employee Name</th>
              <th className="px-5 py-4">Email</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4">Designation</th>
              <th className="px-5 py-4">Role</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {fetching && hrUsers.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-5 py-10 text-center text-slate-500"
                >
                  Loading HR accounts...
                </td>
              </tr>
            )}

            {!fetching && filteredHR.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-5 py-10 text-center text-slate-500"
                >
                  No HR accounts found.
                </td>
              </tr>
            )}

            {filteredHR.map((hr) => {
              const name =
                hr.employee_name ||
                hr.user?.full_name ||
                hr.user?.first_name ||
                hr.full_name ||
                "-";

              const email = hr.email || hr.user?.email || "-";

              const branch =
                hr.branch_name ||
                hr.branch?.name ||
                hr.branch?.branch_name ||
                "-";

              const designation = formatDesignation(hr.designation);

              return (
                <tr
                  key={hr.id || hr.user_id || email}
                  className="hover:bg-slate-50"
                >
                  <td className="px-5 py-5 text-sm font-medium text-slate-800">
                    {name}
                  </td>

                  <td className="px-5 py-5 text-sm text-slate-600">
                    {email}
                  </td>

                  <td className="px-5 py-5 text-sm text-slate-600">
                    {branch}
                  </td>

                  <td className="px-5 py-5 text-sm text-slate-600">
                    {designation}
                  </td>

                  <td className="px-5 py-5">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      HR
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ADD HR MODAL */}

            {/* ADD HR MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Add HR</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Create HR login credentials and assign a branch.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                disabled={loading}
                className="text-2xl text-slate-400 hover:text-slate-700"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddHR} className="space-y-5 p-6">
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Employee Name *
                  </label>
                  <input
                    type="text"
                    name="employee_name"
                    value={formData.employee_name}
                    onChange={handleInputChange}
                    placeholder="Enter employee name"
                    required
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#278799]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                    required
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#278799]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Enter password"
                      required
                      className="w-full rounded-lg border border-slate-200 px-3 py-3 pr-14 text-sm outline-none focus:border-[#278799]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-3 text-sm text-slate-500"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirm_password"
                      value={formData.confirm_password}
                      onChange={handleInputChange}
                      placeholder="Confirm password"
                      required
                      className="w-full rounded-lg border border-slate-200 px-3 py-3 pr-14 text-sm outline-none focus:border-[#278799]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className="absolute right-3 top-3 text-sm text-slate-500"
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Branch *
                  </label>
                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#278799]"
                  >
                    <option value="">Select Branch</option>
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name || branch.branch_name || branch.branch_code}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Designation *
                  </label>
                  <select
                    name="designation"
                    value={formData.designation}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#278799]"
                  >
                    {DESIGNATION_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={loading}
                  className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-[#278799] px-5 py-3 text-sm font-semibold text-white hover:bg-[#206f7e] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Creating HR..." : "Add HR"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HR;

              
