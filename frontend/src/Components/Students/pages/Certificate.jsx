
// import React from "react";
import {
  Award,
  GraduationCap,
  Download,
  CalendarDays,
  CheckCircle,
} from "lucide-react";

const Certificates = () => {
  const completedCertificates = [
    {
      id: 1,
      title: "IT Foundations Workshop",
      completedOn: "12 Nov 2026",
      status: "Available",
    },
  ];

  const downloadCertificate = (certificate) => {
    const certificateContent = `
NETTECH INDIA INSTITUTE
THANE CAMPUS

CERTIFICATE OF COMPLETION

This certificate is awarded to

AARAV SHARMA
Student ID: NI-ST-2601

For successfully completing

${certificate.title}

Completed on: ${certificate.completedOn}

NETTECH INDIA INSTITUTE
    `;

    const blob = new Blob([certificateContent], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${certificate.title.replace(/\s+/g, "_")}_Certificate.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Certificates
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Track certificate eligibility and download available documents.
          </p>
        </div>

        {/* Certificate Cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Completed Certificate */}
          {completedCertificates.map((certificate) => (
            <div
              key={certificate.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 inline-flex rounded-lg bg-emerald-50 p-3">
                <Award size={24} className="text-emerald-700" />
              </div>

              <h2 className="text-base font-bold text-slate-800">
                {certificate.title}
              </h2>

              <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                <CalendarDays size={15} />

                Completed on {certificate.completedOn}
              </div>

              <div className="mt-3 flex items-center gap-2">
                <CheckCircle size={15} className="text-emerald-600" />

                <span className="text-xs font-semibold text-emerald-700">
                  Certificate available
                </span>
              </div>

              <button
                type="button"
                onClick={() => downloadCertificate(certificate)}
                className="mt-5 flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-[#286b7c] transition hover:bg-cyan-50"
              >
                <Download size={17} />
                Download Certificate
              </button>
            </div>
          ))}

          {/* Course Certificates */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 inline-flex rounded-lg bg-violet-50 p-3">
              <GraduationCap size={24} className="text-violet-700" />
            </div>

            <h2 className="text-base font-bold text-slate-800">
              Course Certificates
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Course certificates become available after you complete all
              required modules and assessments.
            </p>

            <div className="mt-5 rounded-lg bg-violet-50 p-3">
              <p className="text-sm font-medium text-violet-800">
                Complete your courses to unlock certificates.
              </p>
            </div>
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

export default Certificates;
