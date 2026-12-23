

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from './api';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const navigate = useNavigate();

  function change(e) {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  }

  async function submit(e) {
    e.preventDefault();

    setError('');
    setMessage('');
    setBusy(true);

    try {
      const data = await api('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          email: form.email.trim().toLowerCase()
        })
      });

      setMessage(data.message);

      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 1200);

    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">

      <section className="auth-card">

        <Link to="/" className="auth-brand">
          <span className="auth-brand-icon">✚</span>
          <span>
            <strong>MediConnect</strong>
            <small>HOSPITAL & HEALTHCARE</small>
          </span>
        </Link>

        <div className="auth-heading">
          <span className="section-label">PATIENT REGISTRATION</span>
          <h1>Create Account</h1>
          <p>
            Join MediConnect and manage your healthcare
            appointments with ease.
          </p>
        </div>

        <form onSubmit={submit} className="auth-form">

          <div className="auth-field">
            <label htmlFor="register-name">Full Name</label>
            <input
              id="register-name"
              type="text"
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-email">Email Address</label>
            <input
              id="register-email"
              type="email"
              name="email"
              value={form.email}
              onChange={change}
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-phone">Phone Number</label>
            <input
              id="register-phone"
              type="tel"
              name="phone"
              value={form.phone}
              onChange={change}
              placeholder="Enter your phone number"
              autoComplete="tel"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-password">
              Password
              <span>Minimum 8 characters</span>
            </label>
            <input
              id="register-password"
              type="password"
              name="password"
              value={form.password}
              onChange={change}
              minLength={8}
              placeholder="Create a password"
              autoComplete="new-password"
              required
            />
          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={busy}
          >
            {busy ? 'Creating account...' : 'Create Account'}
            {!busy && <span> →</span>}
          </button>

        </form>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className="auth-success" role="status">
            {message}
          </p>
        )}

        <div className="auth-login">
          Already registered?
          <Link to="/login">Login</Link>
        </div>

        <Link to="/" className="back-home">
          ← Back to Homepage
        </Link>

      </section>

    </main>
  );
}
