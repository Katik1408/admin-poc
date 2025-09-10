import React from 'react';

interface StatData {
  title: string;
  value: string;
  icon: string;
  color: string;
  change: string;
}

interface Activity {
  action: string;
  time: string;
  icon: string;
}

const Dashboard: React.FC = () => {
  const statsData: StatData[] = [
    { title: 'Total Users', value: '12,847', icon: 'bi-people', color: 'primary', change: '+12%' },
    { title: 'Revenue', value: '$54,293', icon: 'bi-currency-dollar', color: 'success', change: '+8%' },
    { title: 'Orders', value: '3,241', icon: 'bi-cart', color: 'warning', change: '+23%' },
    { title: 'Performance', value: '98.5%', icon: 'bi-graph-up', color: 'info', change: '+2%' }
  ];

  const recentActivity: Activity[] = [
    { action: 'New user registration', time: '2 minutes ago', icon: 'bi-person-plus' },
    { action: 'Order #1234 completed', time: '5 minutes ago', icon: 'bi-check-circle' },
    { action: 'Payment received', time: '10 minutes ago', icon: 'bi-credit-card' },
    { action: 'System backup completed', time: '1 hour ago', icon: 'bi-shield-check' },
    { action: 'New message from support', time: '2 hours ago', icon: 'bi-envelope' }
  ];

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1 className="page-title">
          <i className="bi bi-speedometer2 me-3"></i>
          Dashboard
        </h1>
        <p className="text-muted">Welcome back! Here's what's happening with your admin console today.</p>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        {statsData.map((stat, index) => (
          <div key={index} className="col-xl-3 col-md-6 mb-4">
            <div className="card stats-card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className={`rounded-circle bg-${stat.color} bg-opacity-10 p-3 me-3`}>
                    <i className={`${stat.icon} text-${stat.color} fs-4`}></i>
                  </div>
                  <div className="flex-grow-1">
                    <h6 className="text-muted mb-1">{stat.title}</h6>
                    <h3 className="mb-0">{stat.value}</h3>
                    <small className="text-success">
                      <i className="bi bi-arrow-up"></i> {stat.change} from last month
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row">
        {/* Chart Area */}
        <div className="col-xl-8 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">Performance Overview</h5>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
                <div className="text-center">
                  <i className="bi bi-bar-chart display-1 text-muted"></i>
                  <p className="text-muted mt-3">Chart visualization would be displayed here</p>
                  <small className="text-muted">Integration with Chart.js or similar library recommended</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="col-xl-4 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">Recent Activity</h5>
            </div>
            <div className="card-body">
              <div className="timeline">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="d-flex align-items-start mb-3">
                    <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                      <i className={`${activity.icon} text-primary`}></i>
                    </div>
                    <div className="flex-grow-1">
                      <p className="mb-1 fw-medium">{activity.action}</p>
                      <small className="text-muted">{activity.time}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-3">
                  <button className="btn btn-outline-primary w-100">
                    <i className="bi bi-person-plus me-2"></i>
                    Add User
                  </button>
                </div>
                <div className="col-md-3">
                  <button className="btn btn-outline-success w-100">
                    <i className="bi bi-file-earmark-plus me-2"></i>
                    New Report
                  </button>
                </div>
                <div className="col-md-3">
                  <button className="btn btn-outline-warning w-100">
                    <i className="bi bi-gear me-2"></i>
                    System Config
                  </button>
                </div>
                <div className="col-md-3">
                  <button className="btn btn-outline-info w-100">
                    <i className="bi bi-download me-2"></i>
                    Export Data
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
