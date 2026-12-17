
import { useState } from "react";

const Settings = () => {
  const [classReminders, setClassReminders] = useState(true);
  const [feeReminders, setFeeReminders] = useState(true);

  return (
    <div className="min-h-screen bg-[#f1f7f7] p-5 sm:p-7">
      <div className="w-full">
        <h1 className="text-2xl font-bold text-[#173746] sm:text-3xl">
          Settings
        </h1>

        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Choose which optional reminders appear in this demo session.
        </p>

        <div className="mt-5 max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-[#173746]">
            Reminder Preferences
          </h2>

          <p className="mt-1 text-sm text-slate-600">
            Changes apply immediately and reset when you reload this demo.
          </p>

          <div className="mt-4 divide-y divide-slate-200">
            <label className="flex cursor-pointer items-center gap-3 py-3">
              <input
                type="checkbox"
                checked={classReminders}
                onChange={(e) => setClassReminders(e.target.checked)}
                className="h-5 w-5 cursor-pointer accent-[#287486]"
              />

              <span className="text-sm font-medium text-slate-700">
                Class reminders
              </span>
            </label>

            <label className="flex cursor-pointer items-center gap-3 py-3">
              <input
                type="checkbox"
                checked={feeReminders}
                onChange={(e) => setFeeReminders(e.target.checked)}
                className="h-5 w-5 cursor-pointer accent-[#287486]"
              />

              <span className="text-sm font-medium text-slate-700">
                Fee payment reminders
              </span>
            </label>
          </div>
        </div>

        <footer className="mt-6 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <span>Nettech India Institute · Thane Campus</span>
          <span>Student portal · Demo session</span>
        </footer>
      </div>
    </div>
  );
};

export default Settings;
