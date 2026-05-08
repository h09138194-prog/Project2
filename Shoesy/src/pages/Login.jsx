import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', email);
      navigate('/');
      window.location.reload();
    } else {
      setError('Please enter both email and password');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '2.5rem',
        width: '100%',
        maxWidth: '400px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: '#e91e63' }}>Welcome Back</h2>
          <p style={{ color: '#666' }}>Login to your Shoesy account</p>
        </div>
        
        {error && <div style={{ background: '#ff4757', color: 'white', padding: '0.5rem', borderRadius: '5px', marginBottom: '1rem' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label>Email Address</label>
            <input type="email" style={{
              width: '100%',
              padding: '0.8rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '1rem',
              marginTop: '0.5rem'
            }} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required />
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label>Password</label>
            <input type="password" style={{
              width: '100%',
              padding: '0.8rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '1rem',
              marginTop: '0.5rem'
            }} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required />
          </div>
          
          <button type="submit" style={{
            width: '100%',
            background: 'linear-gradient(135deg, #e91e63 0%, #ff6b6b 100%)',
            color: 'white',
            border: 'none',
            padding: '0.8rem',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer'
          }}>Login</button>
        </form>
        
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <p>Don't have an account? <Link to="/register" style={{ color: '#e91e63' }}>Register here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;