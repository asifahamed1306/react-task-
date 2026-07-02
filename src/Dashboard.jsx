import React from 'react';

function Dashboard({ userEmail, onLogout }) {
  const username = userEmail.split('@')[0];

  return (
    <div className="glass-card dashboard-card">
      <header className="dashboard-header">
        <div>
          <h1 id="dashboard-welcome-heading" className="dashboard-title">
            Welcome to Dashboard
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
            Logged in as: <span style={{ color: 'var(--accent-cyan)', fontWeight: '600' }}>{userEmail}</span>
          </p>
        </div>
        <button 
          id="logout-btn" 
          onClick={onLogout} 
          className="btn-secondary"
          title="Sign out of your session"
        >
          Logout
        </button>
      </header>

      <section className="dashboard-grid">
        <div className="grid-item">
          <div className="grid-label">Account Privilege</div>
          <div className="grid-value">Administrator</div>
          <div className="grid-subtext">
            <span className="badge badge-purple">Full Access</span>
          </div>
        </div>

        <div className="grid-item">
          <div className="grid-label">Workspace Status</div>
          <div className="grid-value">Active</div>
          <div className="grid-subtext">
            <span className="badge">Online</span>
          </div>
        </div>

        <div className="grid-item">
          <div className="grid-label">Active Session</div>
          <div className="grid-value">0h 02m</div>
          <div className="grid-subtext" style={{ color: 'var(--text-muted)' }}>
            Expires in 23h
          </div>
        </div>
      </section>

      {/* Overview/Footer Content */}
      <footer style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '24px' }}>
        Secure client-side session verified successfully. No server databases were contacted during this sandbox process.
      </footer>
    </div>
  );
}

export default Dashboard;
