
import { useState, useRef } from "react";
import { Upload, ExternalLink } from "lucide-react";

const StudyMaterials = () => {
  const [selectedBatch, setSelectedBatch] = useState("All batches");
  const [materials, setMaterials] = useState([
    {
      id: 1,
      resource: "React component patterns",
      course: "Full Stack Development",
      batch: "FSD-101",
      type: "Notes",
      added: "16 Dec 2026",
      action: "Preview",
    },
    {
      id: 2,
      resource: "Python practice walkthrough",
      course: "Python Programming",
      batch: "PY-102",
      type: "Video link",
      added: "15 Dec 2026",
      action: "Open",
      url: "https://www.youtube.com",
    },
    {
      id: 3,
      resource: "Pandas revision notes",
      course: "Data Science",
      batch: "DS-103",
      type: "Notes",
      added: "14 Dec 2026",
      action: "Preview",
    },
  ]);

  const fileInputRef = useRef(null);

  const batches = [
    "All batches",
    "FSD-101",
    "FSD-105",
    "PY-102",
    "PY-106",
    "DS-103",
    "DS-107",
    "CS-104",
    "CS-108",
  ];

  const filteredMaterials =
    selectedBatch === "All batches"
      ? materials
      : materials.filter(
          (material) => material.batch === selectedBatch
        );

  const handleUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();

    const newMaterial = {
      id: Date.now(),
      resource: file.name,
      course: "Full Stack Development",
      batch:
        selectedBatch === "All batches"
          ? "FSD-101"
          : selectedBatch,
      type:
        extension === "pdf"
          ? "Notes"
          : extension === "mp4"
          ? "Video"
          : "File",
      added: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      action: "Preview",
      file,
    };

    setMaterials((prev) => [newMaterial, ...prev]);

    event.target.value = "";
  };

  const handleAction = (material) => {
    if (material.url) {
      window.open(
        material.url,
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }

    if (material.file) {
      const fileUrl = URL.createObjectURL(material.file);

      window.open(fileUrl, "_blank", "noopener,noreferrer");
      return;
    }

    alert(`Preview: ${material.resource}`);
  };

  return (
    <div className="min-h-full bg-[#f1f7f7] px-5 py-6 sm:px-8">

      {/* Header */}

      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-[#203746]">
            Study Materials
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Share learning resources with the right course and batch.
          </p>
        </div>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#176b80] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#12586a]"
        >
          <Upload size={16} />
          Upload Material
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.ppt,.pptx,.mp4,.txt"
          className="hidden"
          onChange={handleUpload}
        />

      </div>

      {/* Materials Table */}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* Filter */}

        <div className="border-b border-slate-100 p-4">

          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#176b80] sm:w-44"
          >
            {batches.map((batch) => (
              <option key={batch} value={batch}>
                {batch}
              </option>
            ))}
          </select>

        </div>

        {/* Table */}

        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[800px] border-collapse text-left">

            <thead className="bg-[#f5f9fa]">

              <tr className="text-sm text-slate-500">

                <th className="px-4 py-3 font-medium">
                  Resource
                </th>

                <th className="px-4 py-3 font-medium">
                  Course
                </th>

                <th className="px-4 py-3 font-medium">
                  Batch
                </th>

                <th className="px-4 py-3 font-medium">
                  Type
                </th>

                <th className="px-4 py-3 font-medium">
                  Added
                </th>

                <th className="px-4 py-3 font-medium">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredMaterials.length > 0 ? (
                filteredMaterials.map((material) => (

                  <tr
                    key={material.id}
                    className="border-t border-slate-200 text-sm text-slate-600 transition hover:bg-slate-50"
                  >

                    <td className="px-4 py-4 font-medium text-[#203746]">
                      {material.resource}
                    </td>

                    <td className="px-4 py-4">
                      {material.course}
                    </td>

                    <td className="px-4 py-4">
                      {material.batch}
                    </td>

                    <td className="px-4 py-4">

                      <span className="inline-flex rounded-full bg-[#e7f4f7] px-3 py-1 text-xs font-medium text-[#176b80]">
                        {material.type}
                      </span>

                    </td>

                    <td className="px-4 py-4">
                      {material.added}
                    </td>

                    <td className="px-4 py-3">

                      <button
                        onClick={() => handleAction(material)}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-[#176b80] transition hover:border-[#176b80] hover:bg-[#f0f8fa]"
                      >

                        {material.action}

                        {material.action === "Open" && (
                          <ExternalLink size={14} />
                        )}

                      </button>

                    </td>

                  </tr>

                ))
              ) : (

                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-sm text-slate-500"
                  >
                    No study materials found for this batch.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Footer */}

      <footer className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">

        <span>
          Nettech India Institute Management System
        </span>

        <span>
          Trainer workspace · Demo session
        </span>

      </footer>

    </div>
  );
};

export default StudyMaterials;
