
import { useState } from "react";
import { Plus, X, Search, Users, Pencil, Trash2 } from "lucide-react";

const Employees = () => {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@nettech.com",
      phone: "9876543210",
      department: "Development",
      designation: "Frontend Developer",
      joiningDate: "2026-01-10",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Patil",
      email: "priya@nettech.com",
      phone: "9876543211",
      department: "HR",
      designation: "HR Executive",
      joiningDate: "2026-02-15",
      status: "Active",
    },
  ]);

  const initialForm = {
    name: "",
    email: "",
    phone: "",
    department: "Development",
    designation: "",
    joiningDate: "",
    status: "Active",
  };

  const [formData, setFormData] = useState(initialForm);

  // Open employee modal
  const handleOpenModal = () => {
    setFormData(initialForm);
    setShowModal(true);
  };

  // Close employee modal
  const handleCloseModal = () => {
    setShowModal(false);
  };

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add employee
  const handleAddEmployee = (e) => {
    e.preventDefault();

    const newEmployee = {
      ...formData,
      id: Date.now(),
    };

    setEmployees((prev) => [newEmployee, ...prev]);

    setShowModal(false);
    setFormData(initialForm);
  };

  // Delete employee
  const handleDeleteEmployee = (id) => {
    setEmployees((prev) =>
      prev.filter((employee) => employee.id !== id)
    );
  };

  // Search employee
  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F3F7F8] p-4 sm:p-6 lg:p-8">

      {/* HEADER */}

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-3xl font-bold text-[#173B57]">
            Employees
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage employee information and records.
          </p>
        </div>

        {/* ADD NEW EMPLOYEE BUTTON */}

        <button
          type="button"
          onClick={handleOpenModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2586A6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D6D89]"
        >
          <Plus size={18} />
          Add New Employee
        </button>

      </div>

      {/* EMPLOYEE COUNT */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Total Employees
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#173B57]">
                {employees.length}
              </h2>
            </div>

            <Users size={28} className="text-[#2586A6]" />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Active Employees
          </p>

          <h2 className="mt-2 text-3xl font-bold text-emerald-600">
            {employees.filter((e) => e.status === "Active").length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Departments
          </p>

          <h2 className="mt-2 text-3xl font-bold text-purple-600">
            {new Set(employees.map((e) => e.department)).size}
          </h2>
        </div>

      </div>

      {/* EMPLOYEE TABLE */}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* SEARCH */}

        <div className="border-b border-slate-100 p-4">

          <div className="flex w-full max-w-sm items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5">

            <Search size={17} className="text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employees..."
              className="w-full text-sm outline-none"
            />

          </div>

        </div>

        {/* TABLE */}

        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[900px] border-collapse text-left text-sm">

            <thead className="bg-[#F3F7F8] text-slate-600">

              <tr>
                <th className="px-5 py-4 font-semibold">
                  Employee
                </th>

                <th className="px-5 py-4 font-semibold">
                  Department
                </th>

                <th className="px-5 py-4 font-semibold">
                  Designation
                </th>

                <th className="px-5 py-4 font-semibold">
                  Joining Date
                </th>

                <th className="px-5 py-4 font-semibold">
                  Status
                </th>

                <th className="px-5 py-4 font-semibold">
                  Actions
                </th>
              </tr>

            </thead>

            <tbody>

              {filteredEmployees.map((employee) => (

                <tr
                  key={employee.id}
                  className="border-t border-slate-100 transition hover:bg-slate-50"
                >

                  <td className="px-5 py-4">

                    <p className="font-semibold text-[#173B57]">
                      {employee.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {employee.email}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {employee.phone}
                    </p>

                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {employee.department}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {employee.designation}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {employee.joiningDate || "-"}
                  </td>

                  <td className="px-5 py-4">

                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                      {employee.status}
                    </span>

                  </td>

                  <td className="px-5 py-4">

                    <button
                      type="button"
                      onClick={() => handleDeleteEmployee(employee.id)}
                      className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                      title="Delete employee"
                    >
                      <Trash2 size={17} />
                    </button>

                  </td>

                </tr>

              ))}

              {filteredEmployees.length === 0 && (

                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-slate-400"
                  >
                    No employees found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ADD EMPLOYEE MODAL */}

      {showModal && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={handleCloseModal}
        >

          <div
            className="w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

              <div>
                <h2 className="text-xl font-bold text-[#173B57]">
                  Add New Employee
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enter employee details below.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>

            </div>

            {/* FORM */}

            <form onSubmit={handleAddEmployee}>

              <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2">

                {/* NAME */}

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Full Name
                  </label>

                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2586A6]"
                  />
                </div>

                {/* EMAIL */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address
                  </label>

                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="employee@example.com"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2586A6]"
                  />
                </div>

                {/* PHONE */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Phone Number
                  </label>

                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2586A6]"
                  />
                </div>

                {/* DEPARTMENT */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Department
                  </label>

                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#2586A6]"
                  >
                    <option value="Development">Development</option>
                    <option value="HR">HR</option>
                    <option value="Sales">Sales</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Finance">Finance</option>
                    <option value="Training">Training</option>
                    <option value="Administration">Administration</option>
                  </select>
                </div>

                {/* DESIGNATION */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Designation
                  </label>

                  <input
                    required
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    placeholder="Enter designation"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2586A6]"
                  />
                </div>

                {/* JOINING DATE */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Joining Date
                  </label>

                  <input
                    type="date"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2586A6]"
                  />
                </div>

                {/* STATUS */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Status
                  </label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#2586A6]"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

              </div>

              {/* MODAL FOOTER */}

              <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-4 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2586A6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D6D89]"
                >
                  <Plus size={17} />
                  Save Employee
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default Employees;
