
import { useState, useEffect } from "react";

import {
  Award,
  GraduationCap,
  Download,
  CalendarDays,
  CheckCircle,
  RefreshCw,
  FileText,
  AlertCircle,
} from "lucide-react";

import certificateService from "../../../services/certificateService";

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);

  const [loading, setLoading] = useState(true);

  const [downloading, setDownloading] = useState(null);

  const [error, setError] = useState("");

  // Fetch certificates from Django API
  const fetchCertificates = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await certificateService.getStudentCertificates();

      const data = Array.isArray(response)
        ? response
        : response.results || [];

      setCertificates(data);
    } catch (err) {
      setError(
        err.message || "Failed to fetch certificates."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  // Download actual HR uploaded PDF
  const downloadCertificate = async (certificate) => {
    try {
      setDownloading(certificate.id);
      setError("");

      const blob =
        await certificateService.downloadCertificate(
          certificate.id
        );

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download =
        `${certificate.certificate_number || certificate.id}.pdf`;

      document.body.appendChild(link);

      link.click();

      link.remove();

      setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 1000);
    } catch (err) {
      setError(
        err.message || "Unable to download certificate."
      );
    } finally {
      setDownloading(null);
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">

        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Certificates
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              View and download certificates issued by HR.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchCertificates}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={18} />

            <span>{error}</span>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">

            <RefreshCw
              size={30}
              className="mx-auto animate-spin text-[#286b7c]"
            />

            <p className="mt-4 text-sm text-slate-500">
              Loading certificates...
            </p>

          </div>
        ) : certificates.length === 0 ? (

          /* Empty State */
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">

            <div className="mx-auto mb-4 inline-flex rounded-full bg-slate-100 p-4">
              <Award size={35} className="text-slate-400" />
            </div>

            <h2 className="text-lg font-bold text-slate-800">
              No Certificates Available
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              HR has not issued any certificates to your account yet.
            </p>

            <button
              type="button"
              onClick={fetchCertificates}
              className="mt-5 rounded-lg bg-[#286b7c] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#205968]"
            >
              Refresh Certificates
            </button>

          </div>

        ) : (

          /* Certificate Cards */
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

            {certificates.map((certificate) => (

              <div
                key={certificate.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
              >

                {/* Icon */}
                <div className="mb-4 inline-flex rounded-lg bg-emerald-50 p-3">
                  <Award
                    size={24}
                    className="text-emerald-700"
                  />
                </div>

                {/* Certificate Title */}
                <h2 className="text-base font-bold text-slate-800">
                  {certificate.title}
                </h2>

                {/* Issued Date */}
                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={15} />

                  Issued on {formatDate(certificate.issued_date)}
                </div>

                {/* Certificate Number */}
                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <FileText size={15} />

                  Certificate ID: {certificate.certificate_number}
                </div>

                {/* Status */}
                <div className="mt-4 flex items-center gap-2">
                  <CheckCircle
                    size={16}
                    className="text-emerald-600"
                  />

                  <span className="text-xs font-semibold text-emerald-700">
                    Certificate Available
                  </span>
                </div>

                {/* Download */}
                <button
                  type="button"
                  onClick={() =>
                    downloadCertificate(certificate)
                  }
                  disabled={downloading === certificate.id}
                  className="mt-5 flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-[#286b7c] transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download size={17} />

                  {downloading === certificate.id
                    ? "Downloading..."
                    : "Download Certificate"}
                </button>

              </div>

            ))}

            {/* Course Certificates Info */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

              <div className="mb-4 inline-flex rounded-lg bg-violet-50 p-3">
                <GraduationCap
                  size={24}
                  className="text-violet-700"
                />
              </div>

              <h2 className="text-base font-bold text-slate-800">
                Course Certificates
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Course certificates become available after
                completing all required modules and assessments.
              </p>

              <div className="mt-5 rounded-lg bg-violet-50 p-3">
                <p className="text-sm font-medium text-violet-800">
                  Complete your courses to unlock certificates.
                </p>
              </div>

            </div>

          </div>

        )}

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">

          <p>NetTech India Institute · Thane Campus</p>

          <p>Student Portal</p>

        </footer>

      </div>
    </div>
  );
};

export default Certificates;
