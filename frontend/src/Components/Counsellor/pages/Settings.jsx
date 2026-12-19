
import { useState } from "react";
import {
  User,
  Bell,
  Lock,
  Briefcase,
  Save,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

function Settings() {
  const [activeTab, setActiveTab] = useState("Profile");
  const [message, setMessage] = useState("");

  const [profile, setProfile] = useState({
    name: "Vikram Desai",
    email: "vikram.desai@teamflow.com",
    phone: "+91 98765 43210",
    designation: "Counsellor",
    branch: "Head Office",
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    followUpReminders: true,
    admissionUpdates: true,
    targetAlerts: false,
    dailySummary: true,
  });

  const [workSettings, setWorkSettings] = useState({
    reminderTime: "09:00",
    communication: "Phone Call",
    timezone: "Asia/Kolkata",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [showPassword, setShowPassword] = useState({
    current: false,
    newPassword: false,
    confirm: false,
  });

  const tabs = [
    { name: "Profile", icon: User },
    { name: "Notifications", icon: Bell },
    { name: "Work Preferences", icon: Briefcase },
    { name: "Security", icon: Lock },
  ];

  const updateProfile = (e) => {
    const { name, value } = e.target;
    setProfile((current) => ({ ...current, [name]: value }));
  };

  const updatePreference = (name) => {
    setPreferences((current) => ({
      ...current,
      [name]: !current[name],
    }));
  };

  const updateWorkSettings = (e) => {
    const { name, value } = e.target;
    setWorkSettings((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const updatePassword = (e) => {
    const { name, value } = e.target;
    setPasswords((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const saveSettings = () => {
    setMessage("Your settings have been saved successfully.");
    setTimeout(() => setMessage(""), 3000);
  };

  const changePassword = (e) => {
    e.preventDefault();

    if (!passwords.current || !passwords.newPassword || !passwords.confirm) {
      setMessage("Please fill in all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirm) {
      setMessage("New password and confirmation do not match.");
      return;
    }

    setMessage("Password validation successful. Connect your API to update it.");
    setPasswords({
      current: "",
      newPassword: "",
      confirm: "",
    });
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-[#087f83]";

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your account, preferences and security settings.
        </p>
      </div>

      {message && (
        <div className="mb-5 flex items-center gap-2 rounded-lg border border-teal-200 bg-teal-50 p-3 text-sm text-teal-700">
          <CheckCircle size={18} />
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
          <div className="border-b border-slate-100 px-3 py-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 font-bold text-[#087f83]">
              VD
            </div>
            <h2 className="mt-3 font-semibold text-slate-800">
              {profile.name}
            </h2>
            <p className="text-xs text-slate-500">{profile.designation}</p>
          </div>

          <div className="mt-3 space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.name}
                  onClick={() => {
                    setActiveTab(tab.name);
                    setMessage("");
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                    activeTab === tab.name
                      ? "bg-teal-50 text-[#087f83]"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={18} />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6 lg:col-span-3">
          {activeTab === "Profile" && (
            <div>
              <div className="mb-6 border-b border-slate-100 pb-4">
                <h2 className="text-lg font-semibold text-slate-800">
                  Profile Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update your personal and professional details.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Full Name
                  </label>
                  <input
                    name="name"
                    value={profile.name}
                    onChange={updateProfile}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={updateProfile}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    value={profile.phone}
                    onChange={updateProfile}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Designation
                  </label>
                  <input
                    name="designation"
                    value={profile.designation}
                    onChange={updateProfile}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Branch
                  </label>
                  <input
                    name="branch"
                    value={profile.branch}
                    onChange={updateProfile}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={saveSettings}
                  className="flex items-center gap-2 rounded-lg bg-[#087f83] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#06696c]"
                >
                  <Save size={17} />
                  Save Profile
                </button>
              </div>
            </div>
          )}

          {activeTab === "Notifications" && (
            <div>
              <div className="mb-6 border-b border-slate-100 pb-4">
                <h2 className="text-lg font-semibold text-slate-800">
                  Notification Preferences
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose which updates you want to receive.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  {
                    key: "emailNotifications",
                    title: "Email Notifications",
                    description: "Receive important updates through email.",
                  },
                  {
                    key: "followUpReminders",
                    title: "Follow-up Reminders",
                    description: "Get notified about upcoming follow-ups.",
                  },
                  {
                    key: "admissionUpdates",
                    title: "Admission Updates",
                    description: "Receive student admission status updates.",
                  },
                  {
                    key: "targetAlerts",
                    title: "Target Alerts",
                    description: "Get alerts about your performance targets.",
                  },
                  {
                    key: "dailySummary",
                    title: "Daily Summary",
                    description: "Receive a summary of your daily activities.",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4"
                  >
                    <div>
                      <h3 className="text-sm font-medium text-slate-800">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={preferences[item.key]}
                      onClick={() => updatePreference(item.key)}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                        preferences[item.key]
                          ? "bg-[#087f83]"
                          : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                          preferences[item.key] ? "left-6" : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={saveSettings}
                  className="flex items-center gap-2 rounded-lg bg-[#087f83] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#06696c]"
                >
                  <Save size={17} />
                  Save Preferences
                </button>
              </div>
            </div>
          )}

          {activeTab === "Work Preferences" && (
            <div>
              <div className="mb-6 border-b border-slate-100 pb-4">
                <h2 className="text-lg font-semibold text-slate-800">
                  Work Preferences
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Customize your daily counselling workflow.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Default Reminder Time
                  </label>
                  <input
                    type="time"
                    name="reminderTime"
                    value={workSettings.reminderTime}
                    onChange={updateWorkSettings}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Preferred Communication
                  </label>
                  <select
                    name="communication"
                    value={workSettings.communication}
                    onChange={updateWorkSettings}
                    className={inputClass}
                  >
                    <option>Phone Call</option>
                    <option>Email</option>
                    <option>WhatsApp</option>
                    <option>SMS</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Time Zone
                  </label>
                  <select
                    name="timezone"
                    value={workSettings.timezone}
                    onChange={updateWorkSettings}
                    className={inputClass}
                  >
                    <option value="Asia/Kolkata">India Standard Time</option>
                    <option value="UTC">UTC</option>
                    <option value="Asia/Dubai">Gulf Standard Time</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={saveSettings}
                  className="flex items-center gap-2 rounded-lg bg-[#087f83] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#06696c]"
                >
                  <Save size={17} />
                  Save Work Settings
                </button>
              </div>
            </div>
          )}

          {activeTab === "Security" && (
            <div>
              <div className="mb-6 border-b border-slate-100 pb-4">
                <h2 className="text-lg font-semibold text-slate-800">
                  Security Settings
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Manage your password and account security.
                </p>
              </div>

              <div className="mb-6 flex items-start gap-3 rounded-lg bg-teal-50 p-4">
                <ShieldCheck className="shrink-0 text-[#087f83]" size={22} />
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Keep your account secure
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Use a strong password that you do not use on other websites.
                  </p>
                </div>
              </div>

              <form onSubmit={changePassword} className="space-y-5">
                {[
                  { key: "current", label: "Current Password" },
                  { key: "newPassword", label: "New Password" },
                  { key: "confirm", label: "Confirm New Password" },
                ].map((item) => (
                  <div key={item.key}>
                    <label className="text-sm font-medium text-slate-700">
                      {item.label}
                    </label>

                    <div className="relative">
                      <input
                        type={showPassword[item.key] ? "text" : "password"}
                        name={item.key}
                        value={passwords[item.key]}
                        onChange={updatePassword}
                        className={`${inputClass} pr-12`}
                        placeholder={`Enter ${item.label.toLowerCase()}`}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword((current) => ({
                            ...current,
                            [item.key]: !current[item.key],
                          }))
                        }
                        className="absolute right-3 top-1/2 mt-1 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword[item.key] ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                ))}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-lg bg-[#087f83] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#06696c]"
                  >
                    <Lock size={17} />
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Settings;
