import React, { useState, useEffect } from 'react';

interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'critical';
  icon: string;
}

interface Service {
  name: string;
  status: 'running' | 'warning' | 'error' | 'stopped';
  uptime: string;
  port: string;
  cpu: string;
  memory: string;
}

interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  service: string;
  message: string;
}

interface Alert {
  type: 'warning' | 'info' | 'error';
  message: string;
  time: string;
}

const Monitor: React.FC = () => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const systemMetrics: SystemMetric[] = [
    { name: 'CPU Usage', value: 45, unit: '%', status: 'good', icon: 'bi-cpu' },
    { name: 'Memory Usage', value: 72, unit: '%', status: 'warning', icon: 'bi-memory' },
    { name: 'Disk Usage', value: 23, unit: '%', status: 'good', icon: 'bi-hdd-stack' },
    { name: 'Network I/O', value: 156, unit: 'MB/s', status: 'good', icon: 'bi-router' }
  ];

  const services: Service[] = [
    { name: 'Web Server', status: 'running', uptime: '15d 8h 32m', port: '80', cpu: '12%', memory: '245MB' },
    { name: 'Database', status: 'running', uptime: '15d 8h 30m', port: '5432', cpu: '8%', memory: '1.2GB' },
    { name: 'Redis Cache', status: 'running', uptime: '15d 8h 28m', port: '6379', cpu: '3%', memory: '128MB' },
    { name: 'API Gateway', status: 'warning', uptime: '2d 14h 15m', port: '8080', cpu: '25%', memory: '512MB' },
    { name: 'Background Jobs', status: 'running', uptime: '15d 8h 25m', port: '-', cpu: '5%', memory: '89MB' }
  ];

  const recentLogs: LogEntry[] = [
    { timestamp: '2024-01-09 12:10:45', level: 'INFO', service: 'Web Server', message: 'Request processed successfully' },
    { timestamp: '2024-01-09 12:10:42', level: 'WARN', service: 'API Gateway', message: 'High response time detected: 2.3s' },
    { timestamp: '2024-01-09 12:10:38', level: 'INFO', service: 'Database', message: 'Connection pool optimized' },
    { timestamp: '2024-01-09 12:10:33', level: 'ERROR', service: 'Background Jobs', message: 'Job queue backup failed' },
    { timestamp: '2024-01-09 12:10:28', level: 'INFO', service: 'Redis Cache', message: 'Cache hit ratio: 94.2%' }
  ];

  const alerts: Alert[] = [
    { type: 'warning', message: 'High memory usage detected on Database server', time: '5 minutes ago' },
    { type: 'info', message: 'Scheduled maintenance completed successfully', time: '1 hour ago' },
    { type: 'error', message: 'Backup job failed - manual intervention required', time: '2 hours ago' }
  ];

  const getStatusColor = (status: Service['status']): string => {
    switch (status) {
      case 'running': return 'success';
      case 'warning': return 'warning';
      case 'error': return 'danger';
      case 'stopped': return 'secondary';
      default: return 'secondary';
    }
  };

  const getMetricColor = (status: SystemMetric['status']): string => {
    switch (status) {
      case 'good': return 'success';
      case 'warning': return 'warning';
      case 'critical': return 'danger';
      default: return 'primary';
    }
  };

  const getLevelColor = (level: LogEntry['level']): string => {
    switch (level) {
      case 'INFO': return 'info';
      case 'WARN': return 'warning';
      case 'ERROR': return 'danger';
      case 'DEBUG': return 'secondary';
      default: return 'primary';
    }
  };

  return (
    <div className="monitor">
      <div className="page-header">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h1 className="page-title">
              <i className="bi bi-display me-3"></i>
              System Monitor
            </h1>
            <p className="text-muted">Real-time system monitoring and performance metrics.</p>
          </div>
          <div className="text-end">
            <div className="badge bg-success mb-1">
              <i className="bi bi-circle-fill me-1" style={{ fontSize: '0.5rem' }}></i>
              System Healthy
            </div>
            <div className="text-muted small">
              Last updated: {currentTime.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>

      {/* System Metrics */}
      <div className="row mb-4">
        {systemMetrics.map((metric, index) => (
          <div key={index} className="col-xl-3 col-md-6 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className={`bg-${getMetricColor(metric.status)} bg-opacity-10 rounded-circle p-3 me-3`}>
                    <i className={`${metric.icon} text-${getMetricColor(metric.status)} fs-4`}></i>
                  </div>
                  <div className="flex-grow-1">
                    <h6 className="text-muted mb-1">{metric.name}</h6>
                    <h3 className="mb-1">{metric.value}{metric.unit}</h3>
                    <div className="progress" style={{ height: '4px' }}>
                      <div 
                        className={`progress-bar bg-${getMetricColor(metric.status)}`} 
                        style={{ width: `${metric.value}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row">
        {/* Services Status */}
        <div className="col-xl-8 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 className="card-title mb-0">Services Status</h5>
              <button className="btn btn-outline-secondary btn-sm">
                <i className="bi bi-arrow-clockwise me-1"></i>
                Refresh
              </button>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Service</th>
                      <th>Status</th>
                      <th>Uptime</th>
                      <th>Port</th>
                      <th>CPU</th>
                      <th>Memory</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.map((service, index) => (
                      <tr key={index}>
                        <td className="fw-medium">{service.name}</td>
                        <td>
                          <span className={`badge bg-${getStatusColor(service.status)}`}>
                            {service.status}
                          </span>
                        </td>
                        <td className="text-muted">{service.uptime}</td>
                        <td>
                          {service.port !== '-' ? (
                            <code className="text-primary">{service.port}</code>
                          ) : (
                            <span className="text-muted">-</span>
                          )}
                        </td>
                        <td>{service.cpu}</td>
                        <td>{service.memory}</td>
                        <td>
                          <div className="btn-group btn-group-sm">
                            <button className="btn btn-outline-primary">
                              <i className="bi bi-play-fill"></i>
                            </button>
                            <button className="btn btn-outline-warning">
                              <i className="bi bi-arrow-clockwise"></i>
                            </button>
                            <button className="btn btn-outline-danger">
                              <i className="bi bi-stop-fill"></i>
                            </button>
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

        {/* Alerts */}
        <div className="col-xl-4 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">System Alerts</h5>
            </div>
            <div className="card-body">
              {alerts.map((alert, index) => (
                <div key={index} className={`alert alert-${alert.type === 'error' ? 'danger' : alert.type} alert-dismissible mb-3`}>
                  <div className="d-flex align-items-start">
                    <i className={`bi bi-${alert.type === 'error' ? 'exclamation-triangle' : alert.type === 'warning' ? 'exclamation-circle' : 'info-circle'} me-2 mt-1`}></i>
                    <div className="flex-grow-1">
                      <div className="fw-medium">{alert.message}</div>
                      <small className="text-muted">{alert.time}</small>
                    </div>
                  </div>
                  <button type="button" className="btn-close" aria-label="Close"></button>
                </div>
              ))}
              
              <div className="text-center mt-3">
                <button className="btn btn-outline-primary btn-sm">
                  View All Alerts
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Logs */}
      <div className="row">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 className="card-title mb-0">Recent Logs</h5>
              <div className="d-flex gap-2">
                <select className="form-select form-select-sm" style={{ width: 'auto' }}>
                  <option>All Services</option>
                  <option>Web Server</option>
                  <option>Database</option>
                  <option>API Gateway</option>
                </select>
                <select className="form-select form-select-sm" style={{ width: 'auto' }}>
                  <option>All Levels</option>
                  <option>ERROR</option>
                  <option>WARN</option>
                  <option>INFO</option>
                </select>
              </div>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th style={{ width: '180px' }}>Timestamp</th>
                      <th style={{ width: '80px' }}>Level</th>
                      <th style={{ width: '150px' }}>Service</th>
                      <th>Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentLogs.map((log, index) => (
                      <tr key={index}>
                        <td className="text-muted font-monospace small">{log.timestamp}</td>
                        <td>
                          <span className={`badge bg-${getLevelColor(log.level)} bg-opacity-20 text-${getLevelColor(log.level)}`}>
                            {log.level}
                          </span>
                        </td>
                        <td className="fw-medium">{log.service}</td>
                        <td>{log.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="text-center mt-3">
                <button className="btn btn-outline-primary">
                  <i className="bi bi-download me-2"></i>
                  Export Logs
                </button>
                <button className="btn btn-outline-secondary ms-2">
                  <i className="bi bi-arrow-clockwise me-2"></i>
                  Refresh
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Monitor;
