
import React, { useState } from 'react';
import {
  Home,
  ChevronRight,
  CalendarDays,
} from 'lucide-react';

// Settings page for managing workspace preferences.
const Settings = () => {
  const [admissionTarget, setAdmissionTarget] = useState(50);
  const [revenueTarget, setRevenueTarget] = useState(1600000);
  const [showBranchSummary, setShowBranchSummary] = useState(true);
  const [saved, setSaved] = useState(false);

  // Save the workspace preferences for the current preview session.
  const handleSavePreferences = (event) => {
    event.preventDefault();

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] px-5 py-6 md:px-7">

      {/* Breadcrumb and current date */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-2 text-[15px] text-[#536775]">
          <Home size={17} />

          <span>Sales Workspace</span>

          <ChevronRight size={17} className="text-[#829098]" />

          <span className="font-semibold text-[#263e4e]">
            Settings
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
          Settings
        </h1>

        <p className="mt-2 text-[16px] text-[#71818b]">
          Thane Branch · Sales & Counselling
        </p>
      </div>

      {/* Workspace preferences card */}
      <div className="w-full max-w-[840px] rounded-2xl border border-[#dfe7e9] bg-white p-6">

        <h2 className="text-[21px] font-bold text-[#263e4e]">
          Workspace Preferences
        </h2>

        <p className="mt-2 text-[16px] text-[#71818b]">
          These changes apply to this preview session only.
        </p>

        {/* Current user information */}
        <p className="mt-6 text-[16px] text-[#687985]">
          <span className="font-semibold text-[#536775]">
            Rahul Patil
          </span>
          {' '}· Student Counsellor
        </p>

        <form onSubmit={handleSavePreferences}>

          {/* Monthly admission target */}
          <div className="mt-6">
            <label
              htmlFor="admissionTarget"
              className="mb-2 block text-[16px] font-semibold text-[#263e4e]"
            >
              Monthly admission target
            </label>

            <input
              id="admissionTarget"
              type="number"
              min="0"
              value={admissionTarget}
              onChange={(event) =>
                setAdmissionTarget(event.target.value)
              }
              className="h-[56px] w-full rounded-xl border border-[#dfe5e7] bg-white px-4 text-[16px] font-medium text-[#263e4e] outline-none transition focus:border-[#31899d] focus:ring-2 focus:ring-[#31899d]/10"
            />
          </div>

          {/* Monthly revenue target */}
          <div className="mt-5">
            <label
              htmlFor="revenueTarget"
              className="mb-2 block text-[16px] font-semibold text-[#263e4e]"
            >
              Monthly revenue target (INR)
            </label>

            <input
              id="revenueTarget"
              type="number"
              min="0"
              value={revenueTarget}
              onChange={(event) =>
                setRevenueTarget(event.target.value)
              }
              className="h-[56px] w-full rounded-xl border border-[#dfe5e7] bg-white px-4 text-[16px] font-medium text-[#263e4e] outline-none transition focus:border-[#31899d] focus:ring-2 focus:ring-[#31899d]/10"
            />
          </div>

          {/* Branch summary preference */}
          <div className="mt-8 flex items-center gap-3">
            <input
              id="branchSummary"
              type="checkbox"
              checked={showBranchSummary}
              onChange={(event) =>
                setShowBranchSummary(event.target.checked)
              }
              className="h-5 w-5 cursor-pointer accent-[#27879a]"
            />

            <label
              htmlFor="branchSummary"
              className="cursor-pointer text-[16px] text-[#536775]"
            >
              Show a branch summary in the footer
            </label>
          </div>

          {/* Save preferences button */}
          <div className="mt-9">
            <button
              type="submit"
              className="rounded-xl bg-[#267d91] px-5 py-4 text-[16px] font-semibold text-white transition hover:bg-[#1d687b]"
            >
              Save Preferences
            </button>

            {saved && (
              <p className="mt-3 text-sm font-medium text-emerald-700">
                Preferences saved successfully for this preview session.
              </p>
            )}
          </div>

        </form>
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

export default Settings;
