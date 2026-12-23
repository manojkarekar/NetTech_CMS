
import React, { useCallback, useEffect, useState } from "react";
import { Download, Video, RefreshCw, FileText } from "lucide-react";
import studyMaterialService from "../../../Services/studyMaterialService";

const StudyMaterials = () => {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [materials, setMaterials] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMaterials = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await studyMaterialService.getMyMaterials(
        selectedCourse || null
      );

      const data = Array.isArray(response)
        ? response
        : response?.results || response?.data || [];

      setMaterials(data);

      const uniqueCourses = [
        ...new Map(
          data.map((material) => [
            material.course,
            {
              id: material.course,
              name: material.course_name,
            },
          ])
        ).values(),
      ];

      setCourses(uniqueCourses);
    } catch (err) {
      console.error("Failed to fetch study materials:", err);
      setError(
        err?.message || "Unable to load study materials. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [selectedCourse]);

  useEffect(() => {
    fetchMaterials();
  }, [fetchMaterials]);

  const getFormat = (format) => {
    switch (format) {
      case "VIDEO":
        return "Video";
      case "PDF":
        return "PDF";
      case "NOTES":
        return "Notes";
      case "DOCUMENT":
        return "Document";
      case "LINK":
        return "Link";
      default:
        return format;
    }
  };

  const isVideo = (format) => format === "VIDEO";

  const isDownload = (format) =>
    ["PDF", "NOTES", "DOCUMENT"].includes(format);

  const getActionLabel = (format) => {
    if (isVideo(format) || format === "LINK") {
      return "Open resource";
    }

    return "Download";
  };

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Study Materials
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Access notes, practice resources and learning videos.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchMaterials}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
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
              <option value="">All courses</option>

              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>

          {/* Error */}
          {error && (
            <div className="mx-4 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-sm text-red-700">{error}</p>

              <button
                type="button"
                onClick={fetchMaterials}
                className="rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
              >
                Retry
              </button>
            </div>
          )}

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
                {loading ? (
                  Array.from({ length: 4 }).map((_, index) => (
                    <tr key={index} className="border-t border-slate-200">
                      {Array.from({ length: 4 }).map((_, cell) => (
                        <td key={cell} className="px-5 py-5">
                          <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : materials.length === 0 && !error ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-12 text-center"
                    >
                      <FileText
                        size={36}
                        className="mx-auto mb-3 text-slate-300"
                      />

                      <h3 className="text-base font-semibold text-slate-700">
                        No study materials found
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        Your learning resources will appear here.
                      </p>
                    </td>
                  </tr>
                ) : (
                  materials.map((material) => (
                    <tr
                      key={material.id}
                      className="border-t border-slate-200 transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                        {material.title}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-700">
                        {material.course_name || "—"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            isVideo(material.material_format)
                              ? "bg-[#f0ebfa] text-[#74609f]"
                              : "bg-[#e7f4f6] text-[#28677b]"
                          }`}
                        >
                          {getFormat(material.material_format)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <a
                          href={material.resource_url}
                          target={
                            !isDownload(material.material_format)
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            !isDownload(material.material_format)
                              ? "noopener noreferrer"
                              : undefined
                          }
                          download={
                            isDownload(material.material_format)
                              ? true
                              : undefined
                          }
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50"
                        >
                          {isDownload(material.material_format) ? (
                            <Download size={16} />
                          ) : (
                            <Video size={16} />
                          )}

                          {getActionLabel(material.material_format)}
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>NetTech India Institute · Thane Campus</p>

          <p>Student Portal</p>
        </footer>
      </div>
    </div>
  );
};

export default StudyMaterials;
