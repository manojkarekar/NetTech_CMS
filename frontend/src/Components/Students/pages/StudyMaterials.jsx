
import React, { useState } from "react";
import { Download, Video } from "lucide-react";

const StudyMaterials = () => {
  const [selectedCourse, setSelectedCourse] = useState("All courses");

  const materials = [
    {
      title: "React Hooks Quick Reference",
      course: "Full Stack Development",
      format: "PDF",
      action: "Download",
      icon: "download",
      url: "#",
    },
    {
      title: "Python Functions & Modules",
      course: "Python Programming",
      format: "Notes",
      action: "Download",
      icon: "download",
      url: "#",
    },
    {
      title: "Power BI Learning Path",
      course: "Data Analytics",
      format: "Video",
      action: "Open resource",
      icon: "video",
      url: "https://www.youtube.com/",
    },
  ];

  const filteredMaterials = materials.filter((material) => {
    return (
      selectedCourse === "All courses" ||
      material.course === selectedCourse
    );
  });

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Study Materials
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Access notes, practice resources and learning videos.
          </p>
        </div>

        {/* Materials Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {/* Filter */}
          <div className="p-4">
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-cyan-700 sm:w-52"
            >
              <option>All courses</option>
              <option>Full Stack Development</option>
              <option>Python Programming</option>
              <option>Data Analytics</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Resource
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Course
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Format
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredMaterials.map((material) => (
                  <tr
                    key={material.title}
                    className="border-t border-slate-200 transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      {material.title}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {material.course}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          material.format === "Video"
                            ? "bg-[#f0ebfa] text-[#74609f]"
                            : "bg-[#e7f4f6] text-[#28677b]"
                        }`}
                      >
                        {material.format}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <a
                        href={material.url}
                        target={
                          material.icon === "video"
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          material.icon === "video"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        download={
                          material.icon === "download"
                            ? true
                            : undefined
                        }
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50"
                      >
                        {material.icon === "download" ? (
                          <Download size={16} />
                        ) : (
                          <Video size={16} />
                        )}

                        {material.action}
                      </a>
                    </td>
                  </tr>
                ))}

                {filteredMaterials.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-10 text-center text-sm text-slate-500"
                    >
                      No study materials found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>Nettech India Institute · Thane Campus</p>

          <p>Student portal · Demo session</p>
        </footer>
      </div>
    </div>
  );
};

export default StudyMaterials;
