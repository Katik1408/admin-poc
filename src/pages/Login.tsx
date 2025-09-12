import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (username === 'admin' && password === 'admin') {
      localStorage.setItem('auth', 'true');
      localStorage.setItem('username', username);
      localStorage.setItem('role', 'admin');
      navigate('/dashboard', { replace: true });
    } else if (username === 'manager' && password === 'manager') {
      localStorage.setItem('auth', 'true');
      localStorage.setItem('username', username);
      localStorage.setItem('role', 'manager');
      navigate('/dashboard', { replace: true });
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div style={styles.container as React.CSSProperties}>
      <div style={styles.card as React.CSSProperties}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <h2 style={{ margin: 0, color: 'var(--text-primary)' }}>DynamoIQ</h2>
          <p style={{ margin: '8px 0 0', color: 'var(--text-secondary)' }}>Sign in to continue</p>
        </div>
        <form onSubmit={onSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="username" style={styles.label as React.CSSProperties}>Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input as React.CSSProperties}
              placeholder="Enter username"
              autoFocus
              required
            />
          </div>
          <div style={{ marginBottom: 4 }}>
            <label htmlFor="password" style={styles.label as React.CSSProperties}>Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input as React.CSSProperties}
              placeholder="Enter password"
              required
            />
          </div>
          {error && (
            <div style={styles.error as React.CSSProperties} role="alert">
              {error}
            </div>
          )}
          <button type="submit" style={styles.button as React.CSSProperties}>Sign In</button>
        </form>
        <div style={{ marginTop: 16, textAlign: 'center', color: 'var(--text-secondary)', fontSize: 12 }}>
          Tip: Use admin/admin or manager/manager
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--bg-primary)',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: 'var(--card-bg)',
    borderRadius: 12,
    boxShadow: '0 10px 25px var(--card-shadow)',
    padding: 24,
    border: '1px solid var(--border-light)',
  },
  label: {
    display: 'block',
    marginBottom: 6,
    fontSize: 13,
    color: 'var(--text-secondary)',
    fontWeight: 600,
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 8,
    border: '1px solid var(--input-border)',
    outline: 'none',
    fontSize: 14,
    transition: 'border-color .2s, box-shadow .2s',
    backgroundColor: 'var(--input-bg)',
    color: 'var(--text-primary)'
  },
  button: {
    width: '100%',
    marginTop: 12,
    padding: '10px 12px',
    backgroundColor: 'var(--primary-color)',
    color: 'var(--sidebar-active-text)',
    border: 'none',
    borderRadius: 8,
    fontWeight: 600,
    cursor: 'pointer',
  },
  error: {
    marginTop: 8,
    marginBottom: 8,
    backgroundColor: 'rgba(220,53,69,0.12)',
    color: 'var(--danger-color)',
    border: '1px solid rgba(220,53,69,0.35)',
    borderRadius: 8,
    padding: '8px 10px',
    fontSize: 13,
  },
};

export default Login;
