const STATS = [
  { label: 'Active Branches', value: '4', sub: 'Andheri, Dadar, Thane, Borivali' },
  { label: 'Running Batches', value: '28', sub: 'Across Data Science, Cyber Security & Python' },
  { label: 'Enrolled Students', value: '642', sub: 'Dummy preview data' },
  { label: "Today's Sessions", value: '14', sub: '11 scheduled, 3 completed' },
];

const MODULES = [
  {
    title: 'Admissions & Leads',
    description: 'Track enquiries, counselling follow-ups, and convert leads into student admissions.',
  },
  {
    title: 'Courses & Batches',
    description: 'Configure courses, branch availability, weekly schedules, and trainer assignments.',
  },
  {
    title: 'Attendance & Progress',
    description: 'Mark class-session attendance, topics taught, assignments, and exam results.',
  },
  {
    title: 'Fees & Payments',
    description: 'Manage fee accounts, instalments, payment receipts, and outstanding balances.',
  },
  {
    title: 'HR & Employees',
    description: 'Handle job openings, candidate interviews, employee records, and leave requests.',
  },
  {
    title: 'Branch Reports',
    description: 'View role-scoped dashboards and branch-wise operational summaries.',
  },
];

const RECENT_SESSIONS = [
  { branch: 'Andheri', batch: 'DS-AND-04', course: 'Data Science', time: '10:00 AM - 12:00 PM', status: 'Completed' },
  { branch: 'Dadar', batch: 'CS-DAD-02', course: 'Cyber Security', time: '11:30 AM - 02:30 PM', status: 'In Progress' },
  { branch: 'Thane', batch: 'PY-THN-07', course: 'Python Full Stack', time: '02:00 PM - 03:30 PM', status: 'Scheduled' },
  { branch: 'Borivali', batch: 'DS-BOR-01', course: 'Data Science', time: '04:00 PM - 06:00 PM', status: 'Scheduled' },
];

export default function HomePage() {
  return (
    <div className="cms-page">
      <header className="cms-header">
        <div className="cms-brand">
          <h1>NETTECH INDIA</h1>
          <span>Institute Management System (CMS / ERP)</span>
        </div>
        <div className="cms-header-actions">
          <span className="cms-badge">Environment: Development (Dummy UI)</span>
          <button type="button" className="cms-btn">
            Sign In
          </button>
        </div>
      </header>

      <main className="cms-container">
        <section className="cms-hero">
          <h2>Welcome to Nettech India CMS</h2>
          <p>
            Centralized multi-branch platform for student admissions, courses, batches,
            trainers, attendance, academic progress, HR, fees, and branch-wise reporting.
          </p>
        </section>

        <section className="cms-stats">
          {STATS.map((item) => (
            <div key={item.label} className="cms-card">
              <div className="cms-stat-label">{item.label}</div>
              <div className="cms-stat-value">{item.value}</div>
              <div className="cms-stat-sub">{item.sub}</div>
            </div>
          ))}
        </section>

        <section>
          <h3 className="cms-section-title">Core Platform Modules</h3>
          <div className="cms-grid">
            {MODULES.map((mod) => (
              <div key={mod.title} className="cms-card">
                <div className="cms-module-title">{mod.title}</div>
                <p className="cms-module-desc">{mod.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cms-card">
          <h3 className="cms-section-title">Today&apos;s Class Sessions (Dummy Data)</h3>
          <div className="cms-table-wrap">
            <table className="cms-table">
              <thead>
                <tr>
                  <th>Branch</th>
                  <th>Batch Code</th>
                  <th>Course</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_SESSIONS.map((row) => (
                  <tr key={row.batch}>
                    <td>{row.branch}</td>
                    <td>{row.batch}</td>
                    <td>{row.course}</td>
                    <td>{row.time}</td>
                    <td>
                      <span className="cms-status">{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="cms-footer">
        Nettech India CMS &bull; Frontend Dummy Home Page
      </footer>
    </div>
  );
}
