import KpiCard from "../components/KpiCard";

const Dashboard = () => {
  return (
    <div>
      <div className="hero">
        <div>
          <h1>🚀 Workforce Analytics</h1>
          <p>
            Monitor workforce performance, hiring trends and skill coverage in
            real-time.
          </p>
        </div>

        <div className="hero-badge">
          Live Analytics
        </div>
      </div>

      <div className="kpi-container">
        <KpiCard title="Employees" value="1250" />
        <KpiCard title="Attrition" value="12%" />
        <KpiCard title="Hiring Rate" value="8%" />
        <KpiCard title="Skill Coverage" value="91%" />
      </div>

      <div className="dashboard-grid">
        <div className="glass-panel">
          <h2>📊 Workforce Insights</h2>

          <div className="stat-row">
            <span>Departments</span>
            <span>18</span>
          </div>

          <div className="stat-row">
            <span>Projects</span>
            <span>42</span>
          </div>

          <div className="stat-row">
            <span>Locations</span>
            <span>7</span>
          </div>

          <div className="stat-row">
            <span>Remote Employees</span>
            <span>34%</span>
          </div>
        </div>

        <div className="glass-panel">
          <h2>⚡ Recent Activity</h2>

          <ul className="activity-list">
            <li>✓ New employee onboarded</li>
            <li>✓ Skill assessment completed</li>
            <li>✓ Monthly report generated</li>
            <li>✓ Hiring campaign updated</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;