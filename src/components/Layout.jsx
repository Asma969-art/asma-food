function DashboardLayout({
  children,
  setPage,
  darkMode,
  setDarkMode,
  page
}) {
  return (
    <div className={`dashboard-layout ${darkMode ? "dark" : "light"}`}>

      {/* ================= SIDEBAR ================= */}
      <aside className="sidebar">

        <div className="logo-section">
          <div className="logo-circle">N</div>

          <div>
            <h2>NeoCampus</h2>
            <p>Student Dashboard</p>
          </div>
        </div>

        <ul className="menu">

          <li
            className={page === "students" ? "active" : ""}
            onClick={() => setPage("students")}
          >
            <span>🎓</span>
            Étudiants
          </li>

          <li
            className={page === "analytics" ? "active" : ""}
            onClick={() => setPage("analytics")}
          >
            <span>📊</span>
            Analytiques
          </li>

          <li
            className={page === "settings" ? "active" : ""}
            onClick={() => setPage("settings")}
          >
            <span>⚙️</span>
            Paramètres
          </li>

        </ul>

        <div className="sidebar-footer">
          <p>NeoCampus v2.0</p>
        </div>

      </aside>

      {/* ================= MAIN ================= */}
      <main className="main-content">

        {/* TOPBAR */}
        <div className="topbar">

          <div>
            <h1>NeoCampus Dashboard</h1>
            <p>Gestion intelligente des étudiants</p>
          </div>

          <div className="topbar-actions">

            {/* 🌙 DARK MODE TOGGLE */}
            <button
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>

            <button className="profile-btn">
              👨‍💻 Admin
            </button>

          </div>

        </div>

        {/* CONTENT */}
        {children}

      </main>

    </div>
  );
}

export default DashboardLayout;