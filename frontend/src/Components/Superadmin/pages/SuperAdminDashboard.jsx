
const SuperAdminDashboard = () => {
  return (
    <div className="p-8">

      <p className="text-xs font-bold text-[#2586a3] mb-2">
        SUPER ADMINISTRATOR
      </p>

      <h1 className="text-2xl font-bold text-[#17384f]">
        Super Admin Dashboard
      </h1>

      <p className="text-sm text-gray-500 mt-2">
        Manage organization-wide operations, branches,
        academics and finance.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

        {[
          ["Total Branches", "4"],
          ["Total Students", "3,842"],
          ["Active Employees", "186"],
          ["Active Courses", "28"],
          ["Running Batches", "86"],
          ["Total Admissions", "245"],
          ["Fee Collection", "₹42.8L"],
          ["Pending Fees", "₹8.5L"]
        ].map(([title, value]) => (
          <div
            key={title}
            className="bg-white border rounded-xl p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{title}</p>
            <h2 className="text-2xl font-bold text-[#17384f] mt-3">
              {value}
            </h2>
          </div>
        ))}

      </div>

    </div>
  );
};

export default SuperAdminDashboard;
