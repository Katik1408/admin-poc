import React from 'react';

interface AnalyticsData {
  metric: string;
  value: string;
  trend: 'up' | 'down';
  change: string;
  color: string;
}

interface TopPage {
  page: string;
  views: string;
  percentage: string;
}

interface TrafficSource {
  source: string;
  visitors: string;
  percentage: string;
  color: string;
}

const Analytics: React.FC = () => {
  const analyticsData: AnalyticsData[] = [
    { metric: 'Page Views', value: '2,847,392', trend: 'up', change: '12.5%', color: 'primary' },
    { metric: 'Unique Visitors', value: '428,567', trend: 'up', change: '8.2%', color: 'success' },
    { metric: 'Bounce Rate', value: '42.3%', trend: 'down', change: '5.1%', color: 'warning' },
    { metric: 'Conversion Rate', value: '3.8%', trend: 'up', change: '2.4%', color: 'info' }
  ];

  const topPages: TopPage[] = [
    { page: '/dashboard', views: '145,230', percentage: '15.2%' },
    { page: '/products', views: '98,456', percentage: '10.3%' },
    { page: '/analytics', views: '76,234', percentage: '8.0%' },
    { page: '/settings', views: '54,321', percentage: '5.7%' },
    { page: '/users', views: '43,210', percentage: '4.5%' }
  ];

  const trafficSources: TrafficSource[] = [
    { source: 'Direct Traffic', visitors: '245,678', percentage: '35.2%', color: 'primary' },
    { source: 'Search Engines', visitors: '189,432', percentage: '27.1%', color: 'success' },
    { source: 'Social Media', visitors: '123,456', percentage: '17.7%', color: 'info' },
    { source: 'Referrals', visitors: '87,654', percentage: '12.5%', color: 'warning' },
    { source: 'Email Campaigns', visitors: '52,341', percentage: '7.5%', color: 'danger' }
  ];

  return (
    <div className="analytics">
      <div className="page-header">
        <h1 className="page-title">
          <i className="bi bi-graph-up me-3"></i>
          Analytics
        </h1>
        <p className="text-muted">Comprehensive insights and performance metrics for your application.</p>
      </div>

      {/* Key Metrics */}
      <div className="row mb-4">
        {analyticsData.map((data, index) => (
          <div key={index} className="col-xl-3 col-md-6 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <h6 className="text-muted mb-1">{data.metric}</h6>
                    <h3 className="mb-0">{data.value}</h3>
                    <small className={`text-${data.trend === 'up' ? 'success' : 'danger'}`}>
                      <i className={`bi bi-arrow-${data.trend} me-1`}></i>
                      {data.change} from last period
                    </small>
                  </div>
                  <div className={`bg-${data.color} bg-opacity-10 rounded-circle p-3`}>
                    <i className={`bi bi-graph-${data.trend} text-${data.color} fs-4`}></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row">
        {/* Analytics Chart */}
        <div className="col-xl-8 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 className="card-title mb-0">Traffic Analytics</h5>
              <div className="btn-group" role="group">
                <input type="radio" className="btn-check" name="timeRange" id="day" defaultChecked />
                <label className="btn btn-outline-secondary btn-sm" htmlFor="day">Day</label>
                <input type="radio" className="btn-check" name="timeRange" id="week" />
                <label className="btn btn-outline-secondary btn-sm" htmlFor="week">Week</label>
                <input type="radio" className="btn-check" name="timeRange" id="month" />
                <label className="btn btn-outline-secondary btn-sm" htmlFor="month">Month</label>
              </div>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-center align-items-center" style={{ height: '350px' }}>
                <div className="text-center">
                  <i className="bi bi-graph-up display-1 text-muted"></i>
                  <p className="text-muted mt-3">Interactive analytics chart would be displayed here</p>
                  <small className="text-muted">Integration with Chart.js, D3.js or similar library recommended</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="col-xl-4 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">Traffic Sources</h5>
            </div>
            <div className="card-body">
              {trafficSources.map((source, index) => (
                <div key={index} className="d-flex align-items-center mb-3">
                  <div className={`bg-${source.color} rounded-circle`} style={{ width: '12px', height: '12px' }}></div>
                  <div className="flex-grow-1 ms-3">
                    <div className="d-flex justify-content-between">
                      <span className="fw-medium">{source.source}</span>
                      <span className="text-muted">{source.percentage}</span>
                    </div>
                    <small className="text-muted">{source.visitors} visitors</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Top Pages */}
        <div className="col-xl-6 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">Top Pages</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Page</th>
                      <th>Views</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topPages.map((page, index) => (
                      <tr key={index}>
                        <td>
                          <code className="text-primary">{page.page}</code>
                        </td>
                        <td>{page.views}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="progress flex-grow-1 me-2" style={{ height: '6px' }}>
                              <div 
                                className="progress-bar bg-primary" 
                                style={{ width: page.percentage }}
                              ></div>
                            </div>
                            <span className="text-muted small">{page.percentage}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Real-time Stats */}
        <div className="col-xl-6 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">
                Real-time Activity
                <span className="badge bg-success ms-2">
                  <i className="bi bi-circle-fill me-1" style={{ fontSize: '0.5rem' }}></i>
                  Live
                </span>
              </h5>
            </div>
            <div className="card-body">
              <div className="text-center mb-4">
                <h2 className="display-4 text-primary">1,247</h2>
                <p className="text-muted">Active users right now</p>
              </div>
              
              <div className="row text-center">
                <div className="col-4">
                  <h4 className="text-info">89</h4>
                  <small className="text-muted">New Sessions</small>
                </div>
                <div className="col-4">
                  <h4 className="text-success">234</h4>
                  <small className="text-muted">Page Views</small>
                </div>
                <div className="col-4">
                  <h4 className="text-warning">12</h4>
                  <small className="text-muted">Conversions</small>
                </div>
              </div>

              <div className="mt-4">
                <h6 className="mb-3">Top Active Pages</h6>
                <div className="list-group list-group-flush">
                  <div className="list-group-item d-flex justify-content-between align-items-center border-0 px-0">
                    <span>/dashboard</span>
                    <span className="badge bg-primary rounded-pill">45 users</span>
                  </div>
                  <div className="list-group-item d-flex justify-content-between align-items-center border-0 px-0">
                    <span>/analytics</span>
                    <span className="badge bg-primary rounded-pill">28 users</span>
                  </div>
                  <div className="list-group-item d-flex justify-content-between align-items-center border-0 px-0">
                    <span>/products</span>
                    <span className="badge bg-primary rounded-pill">16 users</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
