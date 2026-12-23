

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './Login.css';

function Login() {
  const [role, setRole] = useState('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      const loggedInUser = await login(email, password, role);

      if (loggedInUser.role === 'admin') {
        navigate('/admin-dashboard', { replace: true });
      } else if (loggedInUser.role === 'patient') {
        navigate('/', { replace: true });
      } else {
        setError('Invalid account role.');
      }

    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-box">

        <div className="login-logo">
          <span>✚</span>
          <h2>MediConnect</h2>
          <small>HOSPITAL & HEALTHCARE</small>
        </div>

        <h1>
          {role === 'patient' ? 'Welcome Back!' : 'Admin Login'}
        </h1>

        <p>
          {role === 'patient'
            ? 'Login to your MediConnect account'
            : 'Login to your administrator account'}
        </p>

        <div className="login-tabs">
          <button
            type="button"
            className={role === 'patient' ? 'active' : ''}
            onClick={() => {
              setRole('patient');
              setError('');
            }}
          >
            Patient Login
          </button>

          <button
            type="button"
            className={role === 'admin' ? 'active' : ''}
            onClick={() => {
              setRole('admin');
              setError('');
            }}
          >
            Admin Login
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}

        {role === 'patient' && (
          <p className="register-link">
            New patient? <Link to="/register">Create an account</Link>
          </p>
        )}

        <Link to="/" className="back-home">
          ← Back to Homepage
        </Link>

      </div>
    </div>
  );
}

export default Login;
