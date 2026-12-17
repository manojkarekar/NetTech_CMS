
import React, { useState } from 'react';
import {
  Home,
  ChevronRight,
  CalendarDays,
  Download,
} from 'lucide-react';

// Reports page displaying lead trends, lead sources and admission performance.
const Reports = () => {
  const [period, setPeriod] = useState('6');

  const monthlyData = {
    6: [
      { month: 'Jul', enquiries: 116, qualified: 75, admissions: 10 },
      { month: 'Aug', enquiries: 153, qualified: 85, admissions: 15 },
      { month: 'Sept', enquiries: 136, qualified: 99, admissions: 16 },
      { month: 'Oct', enquiries: 190, qualified: 88, admissions: 25 },
      { month: 'Nov', enquiries: 210, qualified: 130, admissions: 28 },
      { month: 'Dec', enquiries: 248, qualified: 150, admissions: 36 },
    ],
    3: [
      { month: 'Oct', enquiries: 190, qualified: 88, admissions: 25 },
      { month: 'Nov', enquiries: 210, qualified: 130, admissions: 28 },
      { month: 'Dec', enquiries: 248, qualified: 150, admissions: 36 },
    ],
    12: [
      { month: 'Jan', enquiries: 95, qualified: 60, admissions: 8 },
      { month: 'Feb', enquiries: 105, qualified: 65, admissions: 10 },
      { month: 'Mar', enquiries: 120, qualified: 72, admissions: 12 },
      { month: 'Apr', enquiries: 110, qualified: 70, admissions: 14 },
      { month: 'May', enquiries: 140, qualified: 82, admissions: 18 },
      { month: 'Jun', enquiries: 130, qualified: 80, admissions: 17 },
      { month: 'Jul', enquiries: 116, qualified: 75, admissions: 10 },
      { month: 'Aug', enquiries: 153, qualified: 85, admissions: 15 },
      { month: 'Sept', enquiries: 136, qualified: 99, admissions: 16 },
      { month: 'Oct', enquiries: 190, qualified: 88, admissions: 25 },
      { month: 'Nov', enquiries: 210, qualified: 130, admissions: 28 },
      { month: 'Dec', enquiries: 248, qualified: 150, admissions: 36 },
    ],
  };

  const leadSources = [
    { name: 'Website', percentage: 38, color: '#278ba0' },
    { name: 'Walk-in', percentage: 25, color: '#55b4c0' },
    { name: 'Social Media', percentage: 18, color: '#8068c5' },
    { name: 'Phone Calls', percentage: 12, color: '#e6a746' },
    { name: 'Referrals', percentage: 7, color: '#4eae96' },
  ];

  const admissionProgress = [
    { title: 'Total enquiries', value: 248, percentage: 100, color: '#83c5cd' },
    { title: 'Qualified leads', value: 150, percentage: 60.5, color: '#55afbd' },
    { title: 'Counselling completed', value: 90, percentage: 36.3, color: '#318ca2' },
    { title: 'Admissions confirmed', value: 36, percentage: 14.5, color: '#22657e' },
  ];

  const admissionsTarget = 50;
  const admissionsAchieved = 36;
  const revenueTarget = 1600000;
  const revenueAchieved = 1152000;

  const data = monthlyData[period];

  // Generate SVG coordinates for the monthly line chart.
  const getPoints = (key) => {
    const chartWidth = 600;
    const chartHeight = 190;
    const maxValue = 400;

    return data.map((item, index) => {
      const x = data.length === 1
        ? chartWidth / 2
        : (index / (data.length - 1)) * chartWidth;

      const y = chartHeight - (item[key] / maxValue) * chartHeight;

      return `${x},${y}`;
    }).join(' ');
  };

  // Export the visible report data as a CSV file.
  const handleExportCSV = () => {
    const rows = [
      ['Month', 'Enquiries', 'Qualified Leads', 'Admissions'],
      ...data.map((item) => [
        item.month,
        item.enquiries,
        item.qualified,
        item.admissions,
      ]),
    ];

    rows.push([]);
    rows.push(['Lead Sources', 'Percentage']);
    leadSources.forEach((item) => {
      rows.push([item.name, `${item.percentage}%`]);
    });

    const csvContent = rows
      .map((row) => row.map((value) => `"${value ?? ''}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'Nettech-Reports.csv';
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] px-5 py-6 md:px-7">

      {/* Breadcrumb and date */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-[15px] text-[#536775]">
          <Home size={17} />
          <span>Sales Workspace</span>
          <ChevronRight size={17} />
          <span className="font-semibold text-[#263e4e]">Reports</span>
        </div>

        <div className="flex items-center gap-2 text-[15px] text-[#687985]">
          <CalendarDays size={18} />
          <span>Thu, 17 Dec, 2026</span>
        </div>
      </div>

      {/* Page heading */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[32px] font-bold leading-tight text-[#18384c] md:text-[40px]">
            Reports
          </h1>

          <p className="mt-2 text-[16px] text-[#71818b]">
            Thane Branch · Sales & Counselling
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-3 rounded-xl bg-[#267d91] px-5 py-4 text-[16px] font-semibold text-white transition hover:bg-[#1d687b]"
        >
          <Download size={19} />
          Export CSV
        </button>
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.7fr_1fr]">

        {/* Lead conversion trends */}
        <div className="rounded-2xl border border-[#dfe7e9] bg-white p-5 md:p-6">
          <h2 className="text-[21px] font-bold text-[#263e4e]">
            Lead Conversion Trends
          </h2>

          <p className="mt-2 text-[16px] text-[#71818b]">
            Track enquiries, qualified leads and admissions over time.
          </p>

          <div className="mt-4">
            <select
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
              className="rounded-xl border border-[#dfe5e7] bg-white px-5 py-3 text-[15px] font-medium text-[#536775] outline-none focus:border-[#31899d]"
            >
              <option value="6">Last 6 months</option>
              <option value="3">Last 3 months</option>
              <option value="12">Last 12 months</option>
            </select>
          </div>

          {/* Chart legend */}
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[15px] text-[#687985]">
            <div className="flex items-center gap-2">
              <span className="h-[3px] w-5 rounded bg-[#278ba0]" />
              Enquiries
            </div>

            <div className="flex items-center gap-2">
              <span className="h-[3px] w-5 rounded bg-[#8068c5]" />
              Qualified Leads
            </div>

            <div className="flex items-center gap-2">
              <span className="h-[3px] w-5 rounded bg-[#35a88c]" />
              Admissions
            </div>
          </div>

          {/* SVG line chart */}
          <div className="mt-5 w-full overflow-x-auto">
            <svg
              viewBox="0 0 680 255"
              className="min-w-[480px] w-full"
              role="img"
              aria-label="Monthly enquiries, qualified leads and admissions line chart"
            >
              {[0, 100, 200, 300, 400].map((value) => {
                const y = 205 - (value / 400) * 185;

                return (
                  <g key={value}>
                    <line
                      x1="45"
                      y1={y}
                      x2="665"
                      y2={y}
                      stroke="#e5eaed"
                      strokeDasharray="4 5"
                    />
                    <text
                      x="32"
                      y={y + 5}
                      textAnchor="end"
                      fontSize="14"
                      fill="#71818b"
                    >
                      {value}
                    </text>
                  </g>
                );
              })}

              <g transform="translate(45,15)">
                <polyline
                  points={getPoints('enquiries')}
                  fill="none"
                  stroke="#278ba0"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <polyline
                  points={getPoints('qualified')}
                  fill="none"
                  stroke="#8068c5"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <polyline
                  points={getPoints('admissions')}
                  fill="none"
                  stroke="#35a88c"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {['enquiries', 'qualified', 'admissions'].map((key) =>
                  data.map((item, index) => {
                    const x = data.length === 1
                      ? 300
                      : (index / (data.length - 1)) * 600;

                    const y = 190 - (item[key] / 400) * 185;

                    const colors = {
                      enquiries: '#278ba0',
                      qualified: '#8068c5',
                      admissions: '#35a88c',
                    };

                    return (
                      <circle
                        key={`${key}-${item.month}`}
                        cx={x}
                        cy={y}
                        r="3.5"
                        fill={colors[key]}
                      />
                    );
                  })
                )}

                {data.map((item, index) => {
                  const x = data.length === 1
                    ? 300
                    : (index / (data.length - 1)) * 600;

                  return (
                    <text
                      key={item.month}
                      x={x}
                      y="218"
                      textAnchor="middle"
                      fontSize="14"
                      fill="#71818b"
                    >
                      {item.month}
                    </text>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>

        {/* Lead sources donut chart */}
        <div className="rounded-2xl border border-[#dfe7e9] bg-white p-5 md:p-6">
          <h2 className="text-[21px] font-bold text-[#263e4e]">
            Lead Sources
          </h2>

          <p className="mt-2 text-[16px] text-[#71818b]">
            Where your enquiries come from.
          </p>

          <div className="flex justify-center py-7">
            <div
              className="relative flex h-[180px] w-[180px] items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(
                  #278ba0 0% 38%,
                  white 38% 39%,
                  #55b4c0 39% 64%,
                  white 64% 65%,
                  #8068c5 65% 83%,
                  white 83% 84%,
                  #e6a746 84% 96%,
                  white 96% 97%,
                  #4eae96 97% 100%
                )`,
              }}
            >
              <div className="flex h-[128px] w-[128px] flex-col items-center justify-center rounded-full bg-white">
                <span className="text-[35px] font-bold text-[#263e4e]">
                  248
                </span>
                <span className="text-[16px] text-[#71818b]">
                  Total leads
                </span>
              </div>
            </div>
          </div>

          {/* Lead source legend */}
          <div className="space-y-5">
            {leadSources.map((source) => (
              <div
                key={source.name}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: source.color }}
                  />

                  <span className="text-[16px] text-[#687985]">
                    {source.name}
                  </span>
                </div>

                <span className="text-[16px] font-bold text-[#263e4e]">
                  {source.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance cards */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Admission performance */}
        <div className="rounded-2xl border border-[#dfe7e9] bg-white p-6">
          <h2 className="text-[21px] font-bold text-[#263e4e]">
            Admission Performance
          </h2>

          <p className="mt-2 text-[16px] text-[#71818b]">
            Admission journey · December 2026
          </p>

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
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#e7edef] pt-6">
            <span className="text-[16px] text-[#71818b]">
              Revenue generated
            </span>

            <span className="text-[23px] font-bold text-[#263e4e]">
              ₹11,52,000
            </span>
          </div>
        </div>

        {/* Targets and performance */}
        <div className="rounded-2xl border border-[#dfe7e9] bg-white p-6">
          <h2 className="text-[21px] font-bold text-[#263e4e]">
            Targets & Performance
          </h2>

          <p className="mt-2 text-[16px] text-[#71818b]">
            Monthly progress · December 2026
          </p>

          {/* Admission target */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-[16px] font-semibold text-[#263e4e]">
                Admissions achieved
              </span>

              <span className="text-[16px] text-[#687985]">
                {admissionsAchieved} / {admissionsTarget}
              </span>
            </div>

            <div className="h-[13px] overflow-hidden rounded-full bg-[#edf1f3]">
              <div
                className="h-full rounded-full bg-[#2d8ca1]"
                style={{
                  width: `${(admissionsAchieved / admissionsTarget) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Revenue target */}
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
                className="h-full rounded-full bg-[#51ad91]"
                style={{
                  width: `${(revenueAchieved / revenueTarget) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Remaining admissions and conversion rate */}
          <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#e7edef] pt-6">
            <div>
              <p className="text-[16px] text-[#71818b]">
                Remaining admissions
              </p>

              <h3 className="mt-1 text-[25px] font-bold text-[#263e4e]">
                {admissionsTarget - admissionsAchieved}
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

export default Reports;
