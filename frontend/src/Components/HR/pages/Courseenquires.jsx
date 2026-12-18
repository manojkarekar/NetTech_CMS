
import {
  Home,
  ChevronRight,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

// Course Enquiries page showing course-wise enquiry, qualified lead and admission data.
const Courseenquires = () => {
  const courses = [
    {
      id: 1,
      name: "Full Stack Development",
      totalEnquiries: 48,
      qualifiedLeads: 27,
      admissions: 0,
    },
    {
      id: 2,
      name: "Data Science & AI",
      totalEnquiries: 46,
      qualifiedLeads: 18,
      admissions: 18,
    },
    {
      id: 3,
      name: "Cyber Security",
      totalEnquiries: 30,
      qualifiedLeads: 30,
      admissions: 0,
    },
    {
      id: 4,
      name: "Cloud & DevOps",
      totalEnquiries: 48,
      qualifiedLeads: 27,
      admissions: 0,
    },
    {
      id: 5,
      name: "Digital Marketing",
      totalEnquiries: 46,
      qualifiedLeads: 18,
      admissions: 18,
    },
    {
      id: 6,
      name: "Python Programming",
      totalEnquiries: 30,
      qualifiedLeads: 30,
      admissions: 0,
    },
  ];

  // Open the enquiry list for the selected course.
  const handleViewEnquiries = (course) => {
    console.log("Selected course:", course.name);
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] px-5 py-5 md:px-7">

      {/* Breadcrumb and current date */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-2 text-[15px] text-[#536775]">
          <Home size={17} />

          <span>Sales Workspace</span>

          <ChevronRight size={17} className="text-[#829098]" />

          <span className="font-semibold text-[#263e4e]">
            Course Enquiries
          </span>
        </div>

        <div className="flex items-center gap-2 text-[15px] text-[#687985]">
          <CalendarDays size={18} />
          <span>Thu, 17 Dec, 2026</span>
        </div>

      </div>

      {/* Page heading */}
      <div className="mb-7">
        <h1 className="text-[32px] font-bold leading-tight text-[#18384c] md:text-[40px]">
          Course Enquiries
        </h1>

        <p className="mt-2 text-[16px] text-[#71818b]">
          Thane Branch · Sales & Counselling
        </p>
      </div>

      {/* Course enquiry table */}
      <div className="overflow-hidden rounded-2xl border border-[#dfe7e9] bg-white">

        {/* Table heading */}
        <div className="border-b border-[#e5ebed] px-6 py-6">
          <h2 className="text-[21px] font-bold text-[#263e4e]">
            Enquiries by Course
          </h2>

          <p className="mt-2 text-[16px] text-[#71818b]">
            Explore demand and enquiry outcomes across your course catalogue.
          </p>
        </div>

        {/* Responsive table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[750px] border-collapse text-left">

            <thead>
              <tr className="h-[55px] bg-[#f5f8f9] text-[16px] font-semibold text-[#526a79]">
                <th className="px-6">Course</th>
                <th className="px-6">Total Enquiries</th>
                <th className="px-6">Qualified Leads</th>
                <th className="px-6">Admissions</th>
                <th className="px-6 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {courses.map((course) => (
                <tr
                  key={course.id}
                  className="h-[71px] border-t border-[#e9edef] text-[16px] text-[#263e4e] transition hover:bg-[#fafcfc]"
                >
                  <td className="px-6 font-semibold">
                    {course.name}
                  </td>

                  <td className="px-6">
                    {course.totalEnquiries}
                  </td>

                  <td className="px-6">
                    {course.qualifiedLeads}
                  </td>

                  <td className="px-6">
                    {course.admissions}
                  </td>

                  <td className="px-6">
                    <button
                      onClick={() => handleViewEnquiries(course)}
                      className="ml-auto flex items-center justify-end gap-3 whitespace-nowrap font-semibold text-[#34798a] transition hover:text-[#174e60]"
                    >
                      View enquiries
                      <ArrowRight size={19} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>

      {/* Page footer */}
      <footer className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#dfe7e9] pt-4 text-[14px] text-[#71818b]">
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

export default Courseenquires;
