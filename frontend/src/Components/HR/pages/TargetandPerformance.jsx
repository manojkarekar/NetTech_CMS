
import React from 'react';
import {
  Home,
  ChevronRight,
  CalendarDays,
} from 'lucide-react';

// Targets and Performance page showing monthly targets and admission progress.
const TargetandPerformance = () => {
  const admissionTarget = 50;
  const admissionsAchieved = 36;

  const revenueTarget = 1600000;
  const revenueAchieved = 1152000;

  const admissionPercentage =
    (admissionsAchieved / admissionTarget) * 100;

  const revenuePercentage =
    (revenueAchieved / revenueTarget) * 100;

  const admissionProgress = [
    {
      title: 'Total enquiries',
      value: 248,
      percentage: 100,
      color: 'bg-[#83c4cc]',
    },
    {
      title: 'Qualified leads',
      value: 150,
      percentage: 60.5,
      color: 'bg-[#55afbd]',
    },
    {
      title: 'Counselling completed',
      value: 90,
      percentage: 36.3,
      color: 'bg-[#2b8ba1]',
    },
    {
      title: 'Admissions confirmed',
      value: 36,
      percentage: 14.5,
      color: 'bg-[#22657e]',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f3f7f8] px-5 py-6 md:px-8">

      {/* Breadcrumb and date */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-[15px] text-[#536775]">
          <Home size={17} />

          <span>Sales Workspace</span>

          <ChevronRight size={17} className="text-[#829098]" />

          <span className="font-semibold text-[#263e4e]">
            Targets & Performance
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
          Targets & Performance
        </h1>

        <p className="mt-2 text-[16px] text-[#71818b]">
          Thane Branch · Sales & Counselling
        </p>
      </div>

      {/* Performance cards */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Monthly targets card */}
        <div className="min-h-[450px] rounded-2xl border border-[#dfe7e9] bg-white p-6">

          <h2 className="text-[21px] font-bold text-[#263e4e]">
            Targets & Performance
          </h2>

          <p className="mt-2 text-[16px] text-[#71818b]">
            Monthly progress · December 2026
          </p>

          {/* Admissions target progress */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-[16px] font-semibold text-[#263e4e]">
                Admissions achieved
              </span>

              <span className="text-[15px] text-[#687985]">
                {admissionsAchieved} / {admissionTarget}
              </span>
            </div>

            <div className="h-[13px] overflow-hidden rounded-full bg-[#edf1f3]">
              <div
                className="h-full rounded-full bg-[#2d8ca1] transition-all"
                style={{ width: `${admissionPercentage}%` }}
              />
            </div>
          </div>

          {/* Revenue target progress */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-[16px] font-semibold text-[#263e4e]">
                Revenue achieved
              </span>

              <span className="text-[15px] text-[#687985]">
                ₹11,52,000 / ₹16,00,000
              </span>
            </div>

            <div className="h-[13px] overflow-hidden rounded-full bg-[#edf1f3]">
              <div
                className="h-full rounded-full bg-[#51ad91] transition-all"
                style={{ width: `${revenuePercentage}%` }}
              />
            </div>
          </div>

          {/* Remaining target and conversion rate */}
          <div className="mt-7 grid grid-cols-2 gap-5 border-t border-[#e7edef] pt-6">

            <div>
              <p className="text-[16px] text-[#71818b]">
                Remaining admissions
              </p>

              <h3 className="mt-1 text-[25px] font-bold text-[#263e4e]">
                {admissionTarget - admissionsAchieved}
              </h3>
            </div>

            <div>
              <p className="text-[16px] text-[#71818b]">
                Rahul's conversion rate
              </p>

              <h3 className="mt-1 text-[25px] font-bold text-[#263e4e]">
                24%
              </h3>
            </div>

          </div>
        </div>

        {/* Admission performance card */}
        <div className="min-h-[450px] rounded-2xl border border-[#dfe7e9] bg-white p-6">

          <h2 className="text-[21px] font-bold text-[#263e4e]">
            Admission Performance
          </h2>

          <p className="mt-2 text-[16px] text-[#71818b]">
            Admission journey · December 2026
          </p>

          {/* Admission journey progress bars */}
          <div className="mt-7 space-y-3">

            {admissionProgress.map((item) => (
              <div key={item.title}>

                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-[16px] text-[#263e4e]">
                    {item.title}
                  </span>

                  <span className="text-[16px] font-bold text-[#263e4e]">
                    {item.value}
                  </span>
                </div>

                <div className="h-[15px] overflow-hidden rounded-full bg-[#edf1f3]">
                  <div
                    className={`h-full rounded-full ${item.color} transition-all`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>

              </div>
            ))}

          </div>

          {/* Revenue generated */}
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#e7edef] pt-6">
            <span className="text-[16px] text-[#71818b]">
              Revenue generated
            </span>

            <span className="text-[23px] font-bold text-[#263e4e]">
              ₹11,52,000
            </span>
          </div>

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

export default TargetandPerformance;
