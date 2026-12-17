
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../features/auth/context/AuthContext";

function Settings() {
  const { user: authUser, logout } = useAuth();
  const navigate = useNavigate();
  const [classReminders, setClassReminders] = useState(true);
  const [assignmentUpdates, setAssignmentUpdates] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  const displayName = authUser?.full_name || authUser?.email || "Ankit Sharma";
  const trainer = {
    name: displayName,
    initials: displayName
      .trim()
      .split(/\s+/)
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase(),
    designation: authUser?.roles?.[0]?.role_name || "Senior Trainer",
    branch: authUser?.branches?.[0]?.name || "Thane Branch",
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate("/login", { replace: true });
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* Page Header */}
      <div style={styles.header}>
        <h1 style={styles.heading}>Settings</h1>
        <p style={styles.subtitle}>
          Manage your profile and session preferences.
        </p>
      </div>

      {/* Settings Card */}
      <div style={styles.card}>
        {/* Trainer Profile */}
        <div style={{ ...styles.profile, justifyContent: "space-between", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={styles.avatar}>
              {trainer.initials}
            </div>

            <div>
              <h2 style={styles.name}>
                {trainer.name}
              </h2>

              <p style={styles.profileInfo}>
                {trainer.designation} · {trainer.branch}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              border: "1px solid #fecaca",
              background: "#fff",
              color: "#dc2626",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {loggingOut ? "Signing out..." : "Logout"}
          </button>
        </div>

        <div style={styles.divider} />

        {/* Notification Preferences */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>
            Notifications preferences
          </h3>

          <p style={styles.sectionSubtitle}>
            Settings apply to this browser session only.
          </p>

          {/* Class Reminders */}
          <label style={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={classReminders}
              onChange={(e) =>
                setClassReminders(e.target.checked)
              }
              style={styles.checkbox}
            />

            <span style={styles.checkboxLabel}>
              Class reminders
            </span>
          </label>

          {/* Assignment Updates */}
          <label style={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={assignmentUpdates}
              onChange={(e) =>
                setAssignmentUpdates(e.target.checked)
              }
              style={styles.checkbox}
            />

            <span style={styles.checkboxLabel}>
              Assignment submission updates
            </span>
          </label>
        </div>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <span>
          Nettech India Institute Management System
        </span>

        <span>
          Trainer workspace · Demo session
        </span>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    padding: "30px 30px 24px",
    backgroundColor: "#f1f7f7",
    fontFamily: "Arial, Helvetica, sans-serif",
    color: "#243746",
    boxSizing: "border-box",
  },

  header: {
    marginBottom: "26px",
  },

  heading: {
    fontSize: "30px",
    fontWeight: 700,
    margin: "0 0 10px",
    color: "#243746",
  },

  subtitle: {
    fontSize: "18px",
    color: "#64748b",
    margin: 0,
  },

  card: {
    width: "min(840px, 100%)",
    backgroundColor: "#ffffff",
    border: "1px solid #e0e7e9",
    borderRadius: "16px",
    padding: "26px",
    boxSizing: "border-box",
    boxShadow: "0 2px 5px rgba(0,0,0,0.03)",
  },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "26px",
  },

  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#e0f0f2",
    color: "#236779",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    fontWeight: 700,
    flexShrink: 0,
  },

  name: {
    fontSize: "24px",
    fontWeight: 700,
    margin: "0 0 6px",
    color: "#243746",
  },

  profileInfo: {
    fontSize: "18px",
    color: "#64748b",
    margin: 0,
  },

  divider: {
    height: "1px",
    backgroundColor: "#e1e7eb",
    marginBottom: "26px",
  },

  section: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },

  sectionTitle: {
    fontSize: "24px",
    fontWeight: 700,
    margin: "0 0 10px",
    color: "#243746",
  },

  sectionSubtitle: {
    fontSize: "18px",
    color: "#64748b",
    margin: "0 0 18px",
  },

  checkboxRow: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "24px",
    cursor: "pointer",
  },

  checkbox: {
    width: "25px",
    height: "25px",
    accentColor: "#216c80",
    cursor: "pointer",
    flexShrink: 0,
  },

  checkboxLabel: {
    fontSize: "18px",
    color: "#243746",
  },

  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    borderTop: "1px solid #e0e7e9",
    paddingTop: "24px",
    marginTop: "30px",
    fontSize: "18px",
    color: "#64748b",
    flexWrap: "wrap",
  },
};

export default Settings;
