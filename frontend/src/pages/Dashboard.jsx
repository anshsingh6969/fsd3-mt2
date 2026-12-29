import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';
import StatusBadge from '../components/StatusBadge';

function Dashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    totalLost: 0,
    totalFound: 0,
    totalOpen: 0,
    totalReturned: 0,
    recentReports: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Could not load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const statCards = [
    {
      label: 'Total Item Reports',
      value: stats.totalReports,
      accent: 'stat-navy',
    },
    {
      label: 'Total Lost Items',
      value: stats.totalLost,
      accent: 'stat-amber',
    },
    {
      label: 'Total Found Items',
      value: stats.totalFound,
      accent: 'stat-blue',
    },
    {
      label: 'Total Open Reports',
      value: stats.totalOpen,
      accent: 'stat-indigo',
    },
    {
      label: 'Total Returned Items',
      value: stats.totalReturned,
      accent: 'stat-green',
    },
  ];

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Campus Lost &amp; Found Dashboard</h1>
          <p className="page-subtitle">
            Live overview of all reported lost and found items across campus.
          </p>
        </div>
        <div className="page-header-actions">
          <Link to="/report" className="btn btn-primary">
            + Report Item
          </Link>
          <Link to="/browse" className="btn btn-secondary">
            Browse All Items
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-small btn-secondary"
            onClick={loadDashboard}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading dashboard statistics...</div>
      ) : (
        <>
          <div className="stats-grid">
            {statCards.map((card) => (
              <div key={card.label} className={`card stat-card ${card.accent}`}>
                <span className="stat-label">{card.label}</span>
                <strong className="stat-value">{card.value}</strong>
              </div>
            ))}
          </div>

          <div className="card recent-section">
            <div className="section-header">
              <h2>Recent Reports</h2>
              <Link to="/browse" className="text-link">
                View all reports &rarr;
              </Link>
            </div>

            {!stats.recentReports || stats.recentReports.length === 0 ? (
              <p className="muted-text">
                No item reports have been submitted yet.
              </p>
            ) : (
              <div className="table-wrapper">
                <table className="recent-table">
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Type</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentReports.map((item) => (
                      <tr key={item._id}>
                        <td className="font-medium">{item.itemName}</td>
                        <td>
                          <span
                            className={`type-pill ${
                              item.reportType === 'Lost'
                                ? 'type-lost'
                                : 'type-found'
                            }`}
                          >
                            {item.reportType}
                          </span>
                        </td>
                        <td>{item.category}</td>
                        <td>{item.location}</td>
                        <td>
                          <StatusBadge status={item.status} />
                        </td>
                        <td>
                          <Link
                            to={`/items/${item._id}`}
                            className="text-link"
                          >
                            Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
