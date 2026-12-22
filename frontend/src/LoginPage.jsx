import { useState } from 'react'
import './Login.css'

function Login() {

  const [role, setRole] = useState('user')

  return (
    <div className="login-page">

      <div className="login-box">

        <div className="login-logo">
          <span>✚</span>
          <h2>MediConnect</h2>
          <small>HOSPITAL & HEALTHCARE</small>
        </div>

        <h1>{role === 'user' ? 'Welcome Back!' : 'Admin Login'}</h1>
<p>
  {role === 'user'
    ? 'Login to your MediConnect account'
    : 'Login to your administrator account'}
</p>

   <div className="login-tabs">

  <button
    type="button"
    className={role === 'user' ? 'active' : ''}
    onClick={() => setRole('user')}
  >
    User Login
  </button>

  <button
    type="button"
    className={role === 'admin' ? 'active' : ''}
    onClick={() => setRole('admin')}
  >
    Admin Login
  </button>

</div>
        <form>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

{role === 'user' && (
  <p className="register-link">
    New user? <a href="#">Create an account</a>
  </p>
)}

        <a href="/" className="back-home">
          ← Back to Homepage
        </a>

      </div>

    </div>
  )
}

export default Login
