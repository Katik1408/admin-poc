import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeType, SettingsType } from '../types/theme';
import { useNavigate } from 'react-router-dom';

const Settings: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<string>('general');
  const navigate = useNavigate();
  const role = (typeof window !== 'undefined' ? localStorage.getItem('role') : null) || 'guest';
  
  const [settings, setSettings] = useState<SettingsType>({
    siteName: 'Dynamo IQ',
    siteDescription: 'Modern Dashboard Application for managing everything at one place',
    timezone: 'UTC',
    language: 'en',
    theme: theme,
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    twoFactorAuth: false,
    sessionTimeout: '30',
    allowMultipleSessions: true,
    passwordPolicy: 'medium',
    apiRateLimit: '1000',
    maxUploadSize: '10',
    enableLogging: true,
    logLevel: 'info',
    backupFrequency: 'daily',
    backupRetention: '30'
  });

  const handleSettingChange = (key: keyof SettingsType, value: any): void => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));

    // Handle theme change specifically
    if (key === 'theme') {
      setTheme(value as ThemeType);
    }
  };

  const handleSave = (): void => {
    // Here you would typically save settings to backend
    alert('Settings saved successfully!');
  };

  const handleLogout = (): void => {
    localStorage.removeItem('auth');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    navigate('/login', { replace: true });
  };

  interface Tab {
    id: string;
    label: string;
    icon: string;
  }

  const allTabs: Tab[] = [
    { id: 'general', label: 'General', icon: 'bi-gear' },
    { id: 'notifications', label: 'Notifications', icon: 'bi-bell' },
    { id: 'security', label: 'Security', icon: 'bi-shield-check' },
    { id: 'api', label: 'API & System', icon: 'bi-code-slash' },
    { id: 'backup', label: 'Backup', icon: 'bi-cloud-arrow-up' }
  ];

  const allowedTabIds = role === 'manager' ? ['general', 'notifications'] : allTabs.map(t => t.id);
  const tabs: Tab[] = allTabs.filter(t => allowedTabIds.includes(t.id));

  return (
    <div className="settings">
      <div className="page-header d-flex justify-content-between align-items-center">
        <div>
          <h1 className="page-title">
            <i className="bi bi-gear me-3"></i>
            Settings
          </h1>
          <p className="text-muted">Configure your admin console preferences and system settings.</p>
        </div>
        <button className="btn btn-outline-danger" onClick={handleLogout} title="Logout">
          <i className="bi bi-box-arrow-right me-2"></i>
          Logout
        </button>
      </div>

      <div className="row">
        {/* Settings Navigation */}
        <div className="col-md-3 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-0">
              <div className="list-group list-group-flush">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`list-group-item list-group-item-action border-0 d-flex align-items-center ${
                      activeTab === tab.id ? 'active' : ''
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <i className={`${tab.icon} me-3`}></i>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="col-md-9">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              {/* General Settings */}
              {activeTab === 'general' && (
                <div>
                  <h5 className="mb-4">General Settings</h5>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Site Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.siteName}
                        onChange={(e) => handleSettingChange('siteName', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Language</label>
                      <select
                        className="form-select"
                        value={settings.language}
                        onChange={(e) => handleSettingChange('language', e.target.value)}
                      >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Site Description</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      value={settings.siteDescription}
                      onChange={(e) => handleSettingChange('siteDescription', e.target.value)}
                    ></textarea>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Timezone</label>
                      <select
                        className="form-select"
                        value={settings.timezone}
                        onChange={(e) => handleSettingChange('timezone', e.target.value)}
                      >
                        <option value="UTC">UTC</option>
                        <option value="America/New_York">Eastern Time</option>
                        <option value="America/Chicago">Central Time</option>
                        <option value="America/Denver">Mountain Time</option>
                        <option value="America/Los_Angeles">Pacific Time</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <i className="bi bi-palette me-2"></i>
                        Theme
                      </label>
                      <select
                        className="form-select"
                        value={theme}
                        onChange={(e) => handleSettingChange('theme', e.target.value as ThemeType)}
                      >
                        <option value="light">
                          <i className="bi bi-sun"></i> Light Mode
                        </option>
                        <option value="dark">
                          <i className="bi bi-moon"></i> Dark Mode  
                        </option>
                        <option value="orange">
                          <i className="bi bi-brightness-high"></i> Orange Theme
                        </option>
                      </select>
                      <small className="form-text text-muted">
                        Choose your preferred color theme. Changes apply instantly.
                      </small>
                    </div>
                  </div>

                  {/* Theme Preview */}
                  <div className="alert alert-info">
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-info-circle me-2"></i>
                      <strong>Current Theme: {theme.charAt(0).toUpperCase() + theme.slice(1)}</strong>
                    </div>
                    <div className="d-flex gap-2">
                      <div className="badge bg-primary">Primary</div>
                      <div className="badge bg-success">Success</div>
                      <div className="badge bg-warning">Warning</div>
                      <div className="badge bg-danger">Danger</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Notification Settings */}
              {activeTab === 'notifications' && (
                <div>
                  <h5 className="mb-4">Notification Preferences</h5>
                  
                  <div className="mb-4">
                    <h6 className="mb-3">Email Notifications</h6>
                    <div className="form-check mb-2">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={settings.emailNotifications}
                        onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                      />
                      <label className="form-check-label">
                        Enable email notifications
                      </label>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h6 className="mb-3">Push Notifications</h6>
                    <div className="form-check mb-2">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={settings.pushNotifications}
                        onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
                      />
                      <label className="form-check-label">
                        Enable push notifications
                      </label>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h6 className="mb-3">SMS Notifications</h6>
                    <div className="form-check mb-2">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={settings.smsNotifications}
                        onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
                      />
                      <label className="form-check-label">
                        Enable SMS notifications
                      </label>
                    </div>
                  </div>

                  <div className="alert alert-info">
                    <i className="bi bi-info-circle me-2"></i>
                    Notification preferences will apply to system alerts, user activities, and important updates.
                  </div>
                </div>
              )}

              {/* Security Settings */}
              {activeTab === 'security' && (
                <div>
                  <h5 className="mb-4">Security Settings</h5>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Session Timeout (minutes)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={settings.sessionTimeout}
                        onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Password Policy</label>
                      <select
                        className="form-select"
                        value={settings.passwordPolicy}
                        onChange={(e) => handleSettingChange('passwordPolicy', e.target.value)}
                      >
                        <option value="low">Low - 6 characters minimum</option>
                        <option value="medium">Medium - 8 characters with mixed case</option>
                        <option value="high">High - 12 characters with special chars</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="form-check mb-2">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={settings.twoFactorAuth}
                        onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
                      />
                      <label className="form-check-label">
                        Enable Two-Factor Authentication
                      </label>
                    </div>
                    <div className="form-check mb-2">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={settings.allowMultipleSessions}
                        onChange={(e) => handleSettingChange('allowMultipleSessions', e.target.checked)}
                      />
                      <label className="form-check-label">
                        Allow multiple concurrent sessions
                      </label>
                    </div>
                  </div>

                  <div className="alert alert-warning">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    Changes to security settings will affect all users. Proceed with caution.
                  </div>
                </div>
              )}

              {/* API & System Settings */}
              {activeTab === 'api' && (
                <div>
                  <h5 className="mb-4">API & System Configuration</h5>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">API Rate Limit (requests/hour)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={settings.apiRateLimit}
                        onChange={(e) => handleSettingChange('apiRateLimit', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Max Upload Size (MB)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={settings.maxUploadSize}
                        onChange={(e) => handleSettingChange('maxUploadSize', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Log Level</label>
                    <select
                      className="form-select"
                      value={settings.logLevel}
                      onChange={(e) => handleSettingChange('logLevel', e.target.value)}
                    >
                      <option value="debug">Debug</option>
                      <option value="info">Info</option>
                      <option value="warn">Warning</option>
                      <option value="error">Error</option>
                    </select>
                  </div>

                  <div className="form-check mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.enableLogging}
                      onChange={(e) => handleSettingChange('enableLogging', e.target.checked)}
                    />
                    <label className="form-check-label">
                      Enable system logging
                    </label>
                  </div>

                  <div className="mt-4">
                    <h6>API Keys Management</h6>
                    <div className="table-responsive">
                      <table className="table table-sm">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Key</th>
                            <th>Created</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Production API</td>
                            <td><code>sk-prod-****-****-****</code></td>
                            <td>2024-01-01</td>
                            <td>
                              <button className="btn btn-outline-danger btn-sm">Revoke</button>
                            </td>
                          </tr>
                          <tr>
                            <td>Development API</td>
                            <td><code>sk-dev-****-****-****</code></td>
                            <td>2024-01-05</td>
                            <td>
                              <button className="btn btn-outline-danger btn-sm">Revoke</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <button className="btn btn-primary btn-sm mt-2">
                      <i className="bi bi-plus me-1"></i>
                      Generate New API Key
                    </button>
                  </div>
                </div>
              )}

              {/* Backup Settings */}
              {activeTab === 'backup' && (
                <div>
                  <h5 className="mb-4">Backup Configuration</h5>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Backup Frequency</label>
                      <select
                        className="form-select"
                        value={settings.backupFrequency}
                        onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
                      >
                        <option value="hourly">Hourly</option>
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Retention Period (days)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={settings.backupRetention}
                        onChange={(e) => handleSettingChange('backupRetention', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <h6>Recent Backups</h6>
                    <div className="list-group">
                      <div className="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                          <strong>backup-2024-01-09-120000.sql</strong>
                          <br />
                          <small className="text-muted">Database backup - 245 MB</small>
                        </div>
                        <div>
                          <span className="badge bg-success me-2">Completed</span>
                          <button className="btn btn-outline-primary btn-sm">
                            <i className="bi bi-download"></i>
                          </button>
                        </div>
                      </div>
                      <div className="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                          <strong>backup-2024-01-08-120000.sql</strong>
                          <br />
                          <small className="text-muted">Database backup - 243 MB</small>
                        </div>
                        <div>
                          <span className="badge bg-success me-2">Completed</span>
                          <button className="btn btn-outline-primary btn-sm">
                            <i className="bi bi-download"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex gap-2">
                    <button className="btn btn-primary">
                      <i className="bi bi-cloud-arrow-up me-2"></i>
                      Create Backup Now
                    </button>
                    <button className="btn btn-outline-secondary">
                      <i className="bi bi-gear me-2"></i>
                      Configure Storage
                    </button>
                  </div>
                </div>
              )}

              {/* Save Button */}
              <div className="d-flex justify-content-end mt-4 pt-4 border-top">
                <button className="btn btn-outline-secondary me-2">
                  Reset to Defaults
                </button>
                <button className="btn btn-primary" onClick={handleSave}>
                  <i className="bi bi-check-lg me-2"></i>
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
