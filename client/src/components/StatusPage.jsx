import { useState } from 'react';

const StatusPage = () => {
    const [isBroken, setIsBroken] = useState(false);

    const toggleBug = () => {
        setIsBroken(!isBroken);
    };

    return (
        <div className="app-container">
            <header className="header">
                <h1>System Health Dashboard</h1>
                <div className="user-profile">
                    <span style={{ color: 'var(--text-secondary)' }}>Admin User</span>
                </div>
            </header>

            <main className="dashboard-grid">
                {/* Metric 1: Server Status */}
                <div className="status-card">
                    <div className="card-title">Server Status</div>
                    <div className="metric-value">99.9%</div>
                    <div className="status-indicator">Operational</div>
                </div>

                {/* Metric 2: Active Users */}
                <div className="status-card">
                    <div className="card-title">Active Users</div>
                    <div className="metric-value">1,248</div>
                    <div className="status-indicator" style={{ background: 'rgba(56, 189, 248, 0.1)', color: 'var(--text-accent)' }}>+12%</div>
                </div>

                {/* Metric 3: Critical Component (Target for Bug) */}
                {/* When isBroken is true, this entire card gets the broken class which hides it or breaks layout */}
                <div className={`status-card ${isBroken ? 'critical-element-broken' : ''}`}>
                    <div className="card-title">Database Latency</div>
                    <div className="metric-value">12ms</div>
                    <div className="status-indicator">Normal</div>
                </div>

                {/* Control Panel */}
                <div className="status-card" style={{ gridColumn: '1 / -1' }}>
                    <div className="card-title">System Controls</div>
                    <div className="system-status-container">
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                            Simulate system failures to test self-healing capabilities.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button onClick={toggleBug} className={isBroken ? "btn-primary" : "btn-danger"}>
                                {isBroken ? "Restore System" : "Trigger Layout Bug"}
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default StatusPage;
