import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (name && email && password) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', name);
      navigate('/');
      window.location.reload();
    } else {
      setError('Please fill in all fields');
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
          <h2 style={{ color: '#e91e63' }}>Join Shoesy</h2>
          <p style={{ color: '#666' }}>Create your account today</p>
        </div>
        
        {error && <div style={{ background: '#ff4757', color: 'white', padding: '0.5rem', borderRadius: '5px', marginBottom: '1rem' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label>Full Name</label>
            <input type="text" style={{
              width: '100%',
              padding: '0.8rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '1rem',
              marginTop: '0.5rem'
            }} value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" required />
          </div>
          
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
            }} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" required />
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label>Confirm Password</label>
            <input type="password" style={{
              width: '100%',
              padding: '0.8rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '1rem',
              marginTop: '0.5rem'
            }} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm your password" required />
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
          }}>Register</button>
        </form>
        
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <p>Already have an account? <Link to="/login" style={{ color: '#e91e63' }}>Login here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;