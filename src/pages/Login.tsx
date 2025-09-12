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
      navigate('/dashboard', { replace: true });
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div style={styles.container as React.CSSProperties}>
      <div style={styles.card as React.CSSProperties}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <h2 style={{ margin: 0 }}>DynamoIQ</h2>
          <p style={{ margin: '8px 0 0', color: '#6c757d' }}>Sign in to continue</p>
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
        <div style={{ marginTop: 16, textAlign: 'center', color: '#6c757d', fontSize: 12 }}>
          Tip: Use admin / admin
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
    background: 'linear-gradient(135deg, #e0e7ff 0%, #f5f5f5 100%)',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#fff',
    borderRadius: 12,
    boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
    padding: 24,
    border: '1px solid #e9ecef',
  },
  label: {
    display: 'block',
    marginBottom: 6,
    fontSize: 13,
    color: '#495057',
    fontWeight: 600,
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 8,
    border: '1px solid #ced4da',
    outline: 'none',
    fontSize: 14,
    transition: 'border-color .2s, box-shadow .2s',
  },
  button: {
    width: '100%',
    marginTop: 12,
    padding: '10px 12px',
    backgroundColor: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    fontWeight: 600,
    cursor: 'pointer',
  },
  error: {
    marginTop: 8,
    marginBottom: 8,
    backgroundColor: '#fff5f5',
    color: '#e03131',
    border: '1px solid #ffe3e3',
    borderRadius: 8,
    padding: '8px 10px',
    fontSize: 13,
  },
};

export default Login;
