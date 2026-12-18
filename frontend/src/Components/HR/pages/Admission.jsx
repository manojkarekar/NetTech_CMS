
import {
  Home,
  ChevronRight,
  CalendarDays,
  Plus,
} from "lucide-react";

// Admission page showing confirmed student admissions and admission performance.
const Admission = () => {
  const admissions = [
    {
      initials: "KV",
      name: "Kabir Verma",
      course: "Digital Marketing",
      counsellor: "Rahul Patil",
      date: "17 Dec 2026",
      revenue: "₹32,000",
      color: "bg-[#fbf0dc] text-[#98713b]",
    },
    {
      initials: "DS",
      name: "Diya Shah",
      course: "Data Science & AI",
      counsellor: "Rahul Patil",
      date: "16 Dec 2026",
      revenue: "₹36,000",
      color: "bg-[#e0f3f5] text-[#327b8a]",
    },
    {
      initials: "DR",
      name: "Dev Roy",
      course: "Digital Marketing",
      counsellor: "Rahul Patil",
      date: "15 Dec 2026",
      revenue: "₹40,000",
      color: "bg-[#eee9f8] text-[#7967a7]",
    },
    {
      initials: "RR",
      name: "Riya Roy",
      course: "Data Science & AI",
      counsellor: "Rahul Patil",
      date: "14 Dec 2026",
      revenue: "₹24,000",
      color: "bg-[#e2f3e9] text-[#43846a]",
    },
    {
      initials: "NR",
      name: "Neel Roy",
      course: "Digital Marketing",
      counsellor: "Neha Shah",
      date: "13 Dec 2026",
      revenue: "₹28,000",
      color: "bg-[#fbf0dc] text-[#98713b]",
    },
    {
      initials: "DK",
      name: "Dev Kadam",
      course: "Digital Marketing",
      counsellor: "Neha Shah",
      date: "17 Dec 2026",
      revenue: "₹28,000",
      color: "bg-[#fbf0dc] text-[#98713b]",
    },
    {
      initials: "RK",
      name: "Riya Kadam",
      course: "Data Science & AI",
      counsellor: "Rahul Patil",
      date: "16 Dec 2026",
      revenue: "₹32,000",
      color: "bg-[#e0f3f5] text-[#327b8a]",
    },
  ];

  const performance = [
    {
      title: "Total enquiries",
      value: 248,
      percentage: 100,
    },
    {
      title: "Qualified leads",
      value: 150,
      percentage: 60,
    },
    {
      title: "Counselling completed",
      value: 90,
      percentage: 36,
    },
    {
      title: "Admissions confirmed",
      value: 36,
      percentage: 14,
    },
  ];

  return (
    <div className="min-h-full bg-[#f4f8f9] px-4 py-6 sm:px-6 lg:px-8">

      {/* Page heading and breadcrumb */}
      <div className="mb-7">

        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-3 text-sm text-[#687984]">
            <Home size={17} />

            <span>Sales Workspace</span>

            <ChevronRight size={16} className="text-[#9ba8ae]" />

            <span className="font-semibold text-[#263e4c]">
              Admissions
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#687984]">
            <CalendarDays size={17} />
            <span>Thu, 17 Dec, 2026</span>
          </div>

        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[#193f57] sm:text-[38px]">
          Admissions
        </h1>

        <p className="mt-2 text-base text-[#74838b]">
          Thane Branch · Sales & Counselling
        </p>

      </div>

      {/* Confirmed admissions table */}
      <section className="mb-5 overflow-hidden rounded-2xl border border-[#e1e8eb] bg-white">

        {/* Table heading */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e7edef] px-5 py-5 sm:px-6">

          <div>
            <h2 className="text-xl font-semibold text-[#263f4e]">
              Confirmed Admissions
            </h2>

            <p className="mt-2 text-base text-[#74838b]">
              36 admissions · December 2026
            </p>
          </div>

          <button
            type="button"
            className="flex items-center justify-center gap-3 rounded-xl bg-[#24788a] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#1c6373]"
          >
            <Plus size={19} />
            Register Admission
          </button>

        </div>

        {/* Responsive admissions table */}
        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[850px] border-collapse text-left">

            <thead>
              <tr className="border-b border-[#e7edef] bg-[#f6f9fa]">

                <th className="px-6 py-4 text-sm font-semibold text-[#60717c]">
                  Student Name
                </th>

                <th className="px-5 py-4 text-sm font-semibold text-[#60717c]">
                  Course
                </th>

                <th className="px-5 py-4 text-sm font-semibold text-[#60717c]">
                  Counsellor
                </th>

                <th className="px-5 py-4 text-sm font-semibold text-[#60717c]">
                  Admission Date
                </th>

                <th className="px-5 py-4 text-sm font-semibold text-[#60717c]">
                  Revenue
                </th>

                <th className="px-5 py-4 text-sm font-semibold text-[#60717c]">
                  Status
                </th>

              </tr>
            </thead>

            <tbody>

              {admissions.map((student) => (

                <tr
                  key={student.initials + student.name}
                  className="border-b border-[#e9eef0] transition hover:bg-[#fafcfc] last:border-b-0"
                >

                  {/* Student name and avatar */}
                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${student.color}`}
                      >
                        {student.initials}
                      </div>

                      <span className="whitespace-nowrap text-base font-semibold text-[#304957]">
                        {student.name}
                      </span>

                    </div>

                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-base text-[#304957]">
                    {student.course}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-base text-[#304957]">
                    {student.counsellor}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-base text-[#304957]">
                    {student.date}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-base font-medium text-[#304957]">
                    {student.revenue}
                  </td>

                  <td className="px-5 py-4">

                    <span className="inline-flex whitespace-nowrap rounded-full bg-[#e8f5ef] px-3 py-1.5 text-sm font-semibold text-[#38785e]">
                      Confirmed
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* Admission performance */}
      <section className="mb-7 rounded-2xl border border-[#e1e8eb] bg-white p-5 sm:p-6">

        <div className="mb-8">

          <h2 className="text-xl font-semibold text-[#263f4e]">
            Admission Performance
          </h2>

          <p className="mt-2 text-base text-[#74838b]">
            Admission journey · December 2026
          </p>

        </div>

        {/* Performance progress bars */}
        <div className="space-y-4">

          {performance.map((item) => (

            <div key={item.title}>

              <div className="mb-2 flex items-center justify-between gap-3">

                <span className="text-base font-medium text-[#344c58]">
                  {item.title}
                </span>

                <span className="text-base font-semibold text-[#263f4e]">
                  {item.value}
                </span>

              </div>

              <div className="relative h-[15px] w-full overflow-hidden rounded-full bg-[#edf2f3]">

                <div
                  className="absolute top-0 h-full rounded-full bg-gradient-to-r from-[#87cbd0] to-[#56aebc]"
                  style={{
                    width: `${item.percentage}%`,
                    left: `${(100 - item.percentage) / 2}%`,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

        {/* Revenue generated */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6ebed] pt-6">

          <span className="text-base text-[#74838b]">
            Revenue generated
          </span>

          <span className="text-2xl font-bold tracking-tight text-[#193f57] sm:text-[27px]">
            ₹11,52,000
          </span>

        </div>

      </section>

      {/* Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e0e8eb] py-5 text-sm text-[#829099]">

        <p>
          Nettech India · Sales & Counselling Workspace
        </p>

        <p>
          Thane Branch · Sample data · Changes reset on reload
        </p>

      </footer>

    </div>
  );
};

export default Admission;
