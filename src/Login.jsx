import React, { useState } from 'react';

/**
 * Login Component
 * Handles user input, credentials validation (against hardcoded values), 
 * and displays error messages if inputs are invalid.
 */
function Login({ onLoginSuccess }) {
  // State for form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // State for validation error message
  const [error, setError] = useState('');

  // Credentials validation callback
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Clear previous errors
    setError('');

    // Input sanity checks
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    // Validate credentials against hardcoded values
    if (email === 'admin@gmail.com' && password === '123456') {
      // Notify parent app of successful authorization
      onLoginSuccess(email);
    } else {
      // Display the invalid credentials warning
      setError('Invalid Credentials');
    }
  };

  return (
    <div className="glass-card">
      <h1 id="login-title">Secure Portal</h1>
      <p className="subtitle">Enter credentials to access your secure developer workspace dashboard.</p>
      
      <form onSubmit={handleSubmit} className="login-form">
        {/* Email Field Group */}
        <div className="form-group">
          <label htmlFor="email-input" className="form-label">
            Email Address
          </label>
          <div className="input-wrapper">
            <input
              id="email-input"
              type="email"
              className="form-input"
              placeholder="e.g. admin@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Password Field Group */}
        <div className="form-group">
          <label htmlFor="password-input" className="form-label">
            Password
          </label>
          <div className="input-wrapper">
            <input
              id="password-input"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Login Submission Trigger */}
        <button id="login-submit-btn" type="submit" className="btn-primary">
          Sign In
        </button>

        {/* Error Presentation Area */}
        {error && (
          <div id="login-error" className="error-container" role="alert">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <span>{error}</span>
          </div>
        )}
      </form>

      {/* Helpful hint overlay for testers */}
      <div className="credential-info">
        <strong>Demo Credentials:</strong><br />
        Email: <span>admin@gmail.com</span><br />
        Password: <span>123456</span>
      </div>
    </div>
  );
}

export default Login;
