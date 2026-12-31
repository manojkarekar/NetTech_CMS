import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Settings,
  User,
  Building2,
  ShieldCheck,
  Bell,
  Palette,
  Globe,
  Lock,
  Eye,
  EyeOff,
  Save,
  Camera,
  Mail,
  CheckCircle2,
  Monitor,
  LogOut,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../../../features/auth/context/AuthContext";
import { RoleProvisionPanel } from "../../../features/auth/components/RoleProvisionPanel";
import settingsService from "../../../Services/settingsService"; 

const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={onChange}
    className={`w-10 h-5 rounded-full relative transition-colors shrink-0 ${
      checked ? "bg-[#2586a3]" : "bg-slate-300"
    }`}
  >
    <span
      className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${
        checked ? "left-[22px]" : "left-0.5"
      }`}
    />
  </button>
);

const InputField = ({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  disabled = false,
}) => (
  <div>
    <label className="block text-xs font-medium text-slate-600 mb-2">
      {label}
    </label>
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      disabled={disabled}
      className="w-full px-3 py-3 rounded-lg border border-slate-200 bg-white text-xs text-[#17384f] outline-none focus:border-[#2586a3] focus:ring-2 focus:ring-[#2586a3]/10 disabled:bg-slate-50 disabled:text-slate-500"
    />
  </div>
);

const PreferenceRow = ({ title, description, checked, onChange }) => (
  <div className="flex justify-between items-center gap-4 py-4 border-b border-slate-100 last:border-0">
    <div>
      <h4 className="text-xs font-semibold text-[#17384f]">{title}</h4>
      <p className="text-[10px] text-slate-400 mt-1 leading-5">{description}</p>
    </div>
    <Toggle checked={checked} onChange={onChange} />
  </div>
);

const Setting = () => {
  const { user: authUser, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("General");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const [profile, setProfile] = useState({
    name: authUser?.full_name || "Vikram Desai",
    email: authUser?.email || "vikram@nettechindia.com",
    phone: authUser?.phone || "+91 98765 43210",
    role:
      authUser?.roles?.[0]?.role_name ||
      (authUser?.is_superuser ? "Super Administrator" : "Super Administrator"),
    branch: authUser?.branches?.[0]?.name || "Head Office",
  });

  const [organization, setOrganization] = useState({
    name: "NETTECH India",
    email: "info@nettechindia.com",
    phone: "+91 98765 43210",
    address: "Mumbai, Maharashtra, India",
    timezone: "Asia/Kolkata",
    language: "English",
    brandColor: "#2586a3",
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    timezone: "Asia/Kolkata",
    emailNotifications: true,
    pushNotifications: true,
    admissionUpdates: true,
    employeeUpdates: true,
    paymentUpdates: true,
    securityAlerts: true,
    weeklyReports: false,
    darkMode: false,
    brandColor: "#2586a3",
    twoFactorEnabled: true,
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");

    try {
      const overview = await settingsService.getOverview();

      if (overview?.profile) {
        setProfile((prev) => ({
          ...prev,
          name: overview.profile.name ?? prev.name,
          email: overview.profile.email ?? prev.email,
          phone: overview.profile.phone ?? prev.phone,
          role: overview.profile.role ?? prev.role,
          branch: overview.profile.branch ?? prev.branch,
        }));
      }

      if (overview?.organization) {
        setOrganization((prev) => ({
          ...prev,
          name: overview.organization.name ?? prev.name,
          email: overview.organization.email ?? prev.email,
          phone: overview.organization.phone ?? prev.phone,
          address: overview.organization.address ?? prev.address,
          timezone: overview.organization.timezone ?? prev.timezone,
          language: overview.organization.language ?? prev.language,
          brandColor: overview.organization.brand_color ?? prev.brandColor,
        }));
      }

      if (overview?.preferences) {
        const p = overview.preferences;
        setPreferences((prev) => ({
          ...prev,
          language: p.language ?? prev.language,
          timezone: p.timezone ?? prev.timezone,
          emailNotifications: p.email_notifications ?? prev.emailNotifications,
          pushNotifications: p.push_notifications ?? prev.pushNotifications,
          admissionUpdates: p.admission_updates ?? prev.admissionUpdates,
          employeeUpdates: p.employee_updates ?? prev.employeeUpdates,
          paymentUpdates: p.payment_updates ?? prev.paymentUpdates,
          securityAlerts: p.security_alerts ?? prev.securityAlerts,
          weeklyReports: p.weekly_reports ?? prev.weeklyReports,
          darkMode: p.dark_mode ?? prev.darkMode,
          brandColor: p.brand_color ?? prev.brandColor,
          twoFactorEnabled: p.two_factor_enabled ?? prev.twoFactorEnabled,
        }));
      }
    } catch (err) {
      setErrorMessage(err?.message || "Failed to load settings from server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate("/login", { replace: true });
    } finally {
      setLoggingOut(false);
    }
  };

  const tabs = [
    { name: "General", icon: Settings, description: "Account preferences" },
    { name: "Profile", icon: User, description: "Personal information" },
    { name: "Users & Roles", icon: ShieldCheck, description: "Add roles & send invites" },
    { name: "Organization", icon: Building2, description: "Company details" },
    { name: "Security", icon: Lock, description: "Password and access" },
    { name: "Notifications", icon: Bell, description: "Alert preferences" },
    { name: "Appearance", icon: Palette, description: "Display preferences" },
  ];

  const updatePreference = (key) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const showSavedToast = (msg = "Changes saved.") => {
    setSaved(true);
    setStatusMessage(msg);
    setTimeout(() => {
      setSaved(false);
      setStatusMessage("");
    }, 2500);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setStatusMessage("");

    if (activeTab === "Users & Roles") {
      return;
    }

    if (activeTab === "Security") {
      const hasPasswordInput =
        password.current || password.newPassword || password.confirm;

      if (hasPasswordInput) {
        if (!password.current) {
          setErrorMessage("Please enter your current password.");
          return;
        }
        if (password.newPassword.length < 6) {
          setErrorMessage("New password must be at least 6 characters.");
          return;
        }
        if (password.newPassword !== password.confirm) {
          setErrorMessage("New password and confirmation do not match.");
          return;
        }
      }
    }

    setSaving(true);
    try {
      if (activeTab === "Profile") {
        const updated = await settingsService.updateProfile({
          name: profile.name,
          email: profile.email,
          phone: profile.phone,
          designation: profile.role,
        });
        setProfile((prev) => ({
          ...prev,
          name: updated?.name ?? prev.name,
          email: updated?.email ?? prev.email,
          phone: updated?.phone ?? prev.phone,
          role: updated?.role ?? prev.role,
          branch: updated?.branch ?? prev.branch,
        }));
        showSavedToast("Profile updated.");
      } else if (activeTab === "Organization") {
        const updated = await settingsService.updateOrganization({
          name: organization.name,
          email: organization.email,
          phone: organization.phone,
          address: organization.address,
          timezone: organization.timezone,
          language: organization.language,
          brand_color: organization.brandColor,
        });
        setOrganization((prev) => ({
          ...prev,
          name: updated?.name ?? prev.name,
          email: updated?.email ?? prev.email,
          phone: updated?.phone ?? prev.phone,
          address: updated?.address ?? prev.address,
          timezone: updated?.timezone ?? prev.timezone,
          language: updated?.language ?? prev.language,
          brandColor: updated?.brand_color ?? prev.brandColor,
        }));
        showSavedToast("Organization settings saved.");
      } else if (activeTab === "Security") {
        await settingsService.updatePreferences({
          two_factor_enabled: preferences.twoFactorEnabled,
        });

        const hasPasswordInput =
          password.current || password.newPassword || password.confirm;
        if (hasPasswordInput) {
          await settingsService.changePassword({
            currentPassword: password.current,
            newPassword: password.newPassword,
            confirmPassword: password.confirm,
          });
          setPassword({ current: "", newPassword: "", confirm: "" });
          showSavedToast("Security settings and password updated.");
        } else {
          showSavedToast("Security settings saved.");
        }
      } else {
        // General, Notifications, Appearance
        await settingsService.updatePreferences({
          language: preferences.language,
          timezone: preferences.timezone,
          email_notifications: preferences.emailNotifications,
          push_notifications: preferences.pushNotifications,
          admission_updates: preferences.admissionUpdates,
          employee_updates: preferences.employeeUpdates,
          payment_updates: preferences.paymentUpdates,
          security_alerts: preferences.securityAlerts,
          weekly_reports: preferences.weeklyReports,
          dark_mode: preferences.darkMode,
          brand_color: preferences.brandColor,
          two_factor_enabled: preferences.twoFactorEnabled,
        });
        showSavedToast(`${activeTab} preferences saved.`);
      }
    } catch (err) {
      setErrorMessage(err?.message || "Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  const renderContent = () => {
    if (loading && activeTab !== "Users & Roles") {
      return (
        <div className="py-14 text-center text-xs text-slate-500">
          Loading settings...
        </div>
      );
    }

    switch (activeTab) {
      case "General":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#17384f]">
                General Preferences
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                Configure your default administrative preferences.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs text-slate-600 mb-2">
                  Default Language
                </label>
                <select
                  value={preferences.language}
                  onChange={(e) =>
                    setPreferences({ ...preferences, language: e.target.value })
                  }
                  className="w-full p-3 border border-slate-200 rounded-lg text-xs outline-none bg-white focus:border-[#2586a3]"
                >
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Marathi">Marathi</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-600 mb-2">
                  Time Zone
                </label>
                <select
                  value={preferences.timezone}
                  onChange={(e) =>
                    setPreferences({ ...preferences, timezone: e.target.value })
                  }
                  className="w-full p-3 border border-slate-200 rounded-lg text-xs outline-none bg-white focus:border-[#2586a3]"
                >
                  <option value="Asia/Kolkata">India (IST)</option>
                  <option value="UTC">UTC</option>
                  <option value="Asia/Dubai">Dubai</option>
                  <option value="Europe/London">London</option>
                </select>
              </div>
            </div>

            <div className="bg-[#f5f9fa] rounded-xl p-4 flex gap-3">
              <Globe className="text-[#2586a3] shrink-0" size={20} />
              <div>
                <h4 className="text-xs font-semibold text-[#17384f]">
                  Regional settings
                </h4>
                <p className="text-[10px] text-slate-500 mt-1">
                  Your timezone controls how dates and activity timestamps are displayed.
                </p>
              </div>
            </div>
          </div>
        );

      case "Profile":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#17384f]">
                Personal Profile
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                Manage your administrator account information.
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 p-4 bg-[#f5f9fa] rounded-xl flex-wrap">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-[#2586a3] text-white flex items-center justify-center text-xl font-bold">
                  {(profile.name || "U")
                    .trim()
                    .split(/\s+/)
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#17384f]">
                    {profile.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {profile.role}
                  </p>
                  <button
                    type="button"
                    className="text-[10px] text-[#2586a3] mt-2 flex items-center gap-1"
                  >
                    <Camera size={12} />
                    Change profile photo
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 text-xs font-semibold transition cursor-pointer disabled:opacity-60"
              >
                <LogOut size={14} />
                <span>{loggingOut ? "Signing out..." : "Logout"}</span>
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <InputField
                label="Full Name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
              <InputField
                label="Email Address"
                value={profile.email}
                type="email"
                onChange={(e) =>
                  setProfile({ ...profile, email: e.target.value })
                }
              />
              <InputField
                label="Phone Number"
                value={profile.phone}
                onChange={(e) =>
                  setProfile({ ...profile, phone: e.target.value })
                }
              />
              <InputField
                label="Designation"
                value={profile.role}
                disabled
                onChange={() => {}}
              />
            </div>
          </div>
        );

      case "Organization":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#17384f]">
                Organization Information
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                Manage organization-wide information and contact details.
              </p>
            </div>

            <div className="flex items-center gap-4 p-4 bg-[#f5f9fa] rounded-xl">
              <div className="w-14 h-14 bg-[#2586a3] text-white rounded-xl flex items-center justify-center font-bold text-xl">
                {(organization.name || "N").charAt(0).toUpperCase()}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#17384f]">
                  {organization.name}
                </h4>
                <p className="text-[10px] text-slate-400 mt-1">
                  Organization workspace
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <InputField
                label="Organization Name"
                value={organization.name}
                onChange={(e) =>
                  setOrganization({ ...organization, name: e.target.value })
                }
              />
              <InputField
                label="Official Email"
                value={organization.email}
                onChange={(e) =>
                  setOrganization({ ...organization, email: e.target.value })
                }
              />
              <InputField
                label="Contact Number"
                value={organization.phone}
                onChange={(e) =>
                  setOrganization({ ...organization, phone: e.target.value })
                }
              />
              <InputField
                label="Head Office Address"
                value={organization.address}
                onChange={(e) =>
                  setOrganization({ ...organization, address: e.target.value })
                }
              />
            </div>
          </div>
        );

      case "Security":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#17384f]">
                Security & Access
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                Protect your administrator account.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-5">
              <div className="flex gap-3 items-center mb-5">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Lock size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#17384f]">
                    Change Password
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Leave blank if you only want to save 2FA settings.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  ["Current Password", "current"],
                  ["New Password", "newPassword"],
                  ["Confirm Password", "confirm"],
                ].map(([label, key]) => (
                  <div key={key}>
                    <label className="block text-xs text-slate-600 mb-2">
                      {label}
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password[key]}
                        onChange={(e) =>
                          setPassword({
                            ...password,
                            [key]: e.target.value,
                          })
                        }
                        placeholder={`Enter ${label.toLowerCase()}`}
                        className="w-full border border-slate-200 rounded-lg p-3 pr-11 text-xs outline-none focus:border-[#2586a3]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-slate-400"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-5">
              <PreferenceRow
                title="Two-Factor Authentication"
                description="Require an additional verification step when signing in."
                checked={preferences.twoFactorEnabled}
                onChange={() => updatePreference("twoFactorEnabled")}
              />
            </div>

            <div className="bg-[#fff9ed] border border-[#f5e5c5] rounded-xl p-4">
              <div className="flex gap-2 text-amber-700">
                <ShieldCheck size={17} />
                <span className="text-xs font-semibold">
                  Security recommendation
                </span>
              </div>
              <p className="text-[10px] text-amber-700/80 mt-2 leading-5">
                Use a strong password and enable two-factor authentication to protect your administrator account.
              </p>
            </div>
          </div>
        );

      case "Notifications":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#17384f]">
                Notification Preferences
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                Choose which updates you want to receive.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <Mail size={18} className="text-[#2586a3]" />
                <h4 className="text-xs font-semibold text-[#17384f]">
                  Delivery Preferences
                </h4>
              </div>

              <PreferenceRow
                title="Email Notifications"
                description="Receive important updates through email."
                checked={preferences.emailNotifications}
                onChange={() => updatePreference("emailNotifications")}
              />

              <PreferenceRow
                title="Push Notifications"
                description="Receive real-time browser notifications."
                checked={preferences.pushNotifications}
                onChange={() => updatePreference("pushNotifications")}
              />

              <PreferenceRow
                title="Weekly Reports"
                description="Receive a weekly organization performance summary."
                checked={preferences.weeklyReports}
                onChange={() => updatePreference("weeklyReports")}
              />
            </div>

            <div className="border border-slate-200 rounded-xl p-5">
              <h4 className="text-xs font-semibold text-[#17384f] mb-2">
                Notification Categories
              </h4>

              <PreferenceRow
                title="Admission Updates"
                description="New student registrations and admission requests."
                checked={preferences.admissionUpdates}
                onChange={() => updatePreference("admissionUpdates")}
              />

              <PreferenceRow
                title="Employee Updates"
                description="New employees, HR changes and leave requests."
                checked={preferences.employeeUpdates}
                onChange={() => updatePreference("employeeUpdates")}
              />

              <PreferenceRow
                title="Payment Updates"
                description="Fee payments and outstanding balances."
                checked={preferences.paymentUpdates}
                onChange={() => updatePreference("paymentUpdates")}
              />

              <PreferenceRow
                title="Security Alerts"
                description="Unusual logins and account security events."
                checked={preferences.securityAlerts}
                onChange={() => updatePreference("securityAlerts")}
              />
            </div>
          </div>
        );

      case "Appearance":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#17384f]">
                Appearance & Display
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                Customize the appearance of your dashboard.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-5">
              <h4 className="text-xs font-semibold text-[#17384f] mb-4">
                Display Mode
              </h4>

              <div className="grid sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setPreferences({ ...preferences, darkMode: false })
                  }
                  className={`p-4 border-2 rounded-xl text-left ${
                    !preferences.darkMode
                      ? "border-[#2586a3] bg-[#f0f8fa]"
                      : "border-slate-200"
                  }`}
                >
                  <Monitor size={23} className="text-[#2586a3] mb-3" />
                  <p className="text-xs font-semibold text-[#17384f]">
                    Light Mode
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Bright and clean interface
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setPreferences({ ...preferences, darkMode: true })
                  }
                  className={`p-4 border-2 rounded-xl text-left ${
                    preferences.darkMode
                      ? "border-[#2586a3] bg-[#f0f8fa]"
                      : "border-slate-200"
                  }`}
                >
                  <Monitor size={23} className="text-[#2586a3] mb-3" />
                  <p className="text-xs font-semibold text-[#17384f]">
                    Dark Mode
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Dark interface preference
                  </p>
                </button>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-5">
              <h4 className="text-xs font-semibold text-[#17384f] mb-3">
                Brand Color
              </h4>

              <div className="flex flex-wrap gap-3">
                {["#2586a3", "#17384f", "#6366f1", "#16a085", "#d97706"].map(
                  (color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() =>
                        setPreferences({ ...preferences, brandColor: color })
                      }
                      className={`w-9 h-9 rounded-full border-2 border-white ring-1 ${
                        preferences.brandColor === color
                          ? "ring-2 ring-[#17384f]"
                          : "ring-slate-200"
                      }`}
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        );

      case "Users & Roles":
        return <RoleProvisionPanel />;

      default:
        return null;
    }
  };

  const activeItem = tabs.find((tab) => tab.name === activeTab);

  return (
    <div className="min-h-full bg-[#f4f7f9] p-4 md:p-7">
      {/* Page Header */}
      <div className="mb-7">
        <p className="text-[10px] font-bold tracking-[2px] text-[#2586a3] mb-2">
          ● SUPER ADMINISTRATOR
        </p>

        <h1 className="text-2xl md:text-3xl font-semibold text-[#17384f]">
          Settings
        </h1>

        <p className="text-xs text-slate-500 mt-2">
          Manage your account, organization and system preferences.
        </p>
      </div>

      {/* Main Settings Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-5">
        {/* Settings Navigation */}
        <aside className="bg-white border border-slate-200 rounded-xl p-4 h-fit">
          <h3 className="text-[10px] font-bold text-slate-400 tracking-widest mb-4 px-2">
            SETTINGS MENU
          </h3>

          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.name}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.name);
                    setErrorMessage("");
                    setStatusMessage("");
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition ${
                    activeTab === tab.name
                      ? "bg-[#eaf4f6] text-[#2586a3]"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={17} />

                  <div className="flex-1">
                    <p className="text-xs font-semibold">{tab.name}</p>
                    <p className="text-[9px] opacity-70 mt-1">
                      {tab.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-[#f5f9fa] rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck size={17} className="text-[#2586a3]" />
              <span className="text-xs font-semibold text-[#17384f]">
                Account Security
              </span>
            </div>

            <p className="text-[10px] text-slate-500 leading-5">
              Your account settings are managed by the administrator.
            </p>
          </div>
        </aside>

        {/* Settings Content */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 md:px-7 py-5 border-b border-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#eaf4f6] text-[#2586a3] flex items-center justify-center">
              {activeItem && <activeItem.icon size={19} />}
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#17384f]">
                {activeTab} Settings
              </h2>
              <p className="text-[10px] text-slate-400 mt-1">
                Configure your {activeTab.toLowerCase()} preferences.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave}>
            <div className="p-5 md:p-7">
              {errorMessage && (
                <div className="mb-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                  <AlertCircle size={15} className="shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {statusMessage && (
                <div className="mb-5 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
                  <CheckCircle2 size={15} className="shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {renderContent()}
            </div>

            {activeTab !== "Users & Roles" && (
              <div className="px-5 md:px-7 py-4 border-t border-slate-100 flex flex-wrap justify-between items-center gap-3">
                <p className="text-[10px] text-slate-400">
                  Changes should be saved to apply your preferences.
                </p>

                <button
                  type="submit"
                  disabled={saving || loading}
                  className="flex items-center gap-2 px-5 py-3 bg-[#17384f] text-white rounded-lg text-xs hover:bg-[#24516c] disabled:opacity-60"
                >
                  {saved ? (
                    <>
                      <CheckCircle2 size={15} />
                      Saved
                    </>
                  ) : (
                    <>
                      <Save size={15} />
                      {saving ? "Saving..." : "Save Changes"}
                    </>
                  )}
                </button>
              </div>
            )}
          </form>
        </section>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap justify-between items-center gap-3 mt-7 text-[9px] text-slate-400">
        <p>© 2026 Nettech India - Institute Management System</p>
        <p className="flex items-center gap-1">
          <ShieldCheck size={12} />
          Secure workspace
        </p>
      </div>
    </div>
  );
};

export default Setting;