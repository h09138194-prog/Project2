import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';

const Navbar = () => {
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    navigate('/login');
    window.location.reload();
  };

  return (
    <nav style={{
      background: 'white',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{ textDecoration: 'none', fontSize: '2rem', fontWeight: 'bold', color: '#e91e63' }}>Shoesy</Link>
        <ul style={{ display: 'flex', listStyle: 'none', gap: '2rem' }}>
          <li><Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Home</Link></li>
          <li><Link to="/women" style={{ textDecoration: 'none', color: '#333' }}>Women</Link></li>
          <li><Link to="/sneakers" style={{ textDecoration: 'none', color: '#333' }}>Sneakers</Link></li>
          <li><Link to="/cart" style={{ textDecoration: 'none', color: '#333' }}>Cart ({getCartCount()})</Link></li>
          {isLoggedIn ? (
            <>
              <li><span>Hi, {localStorage.getItem('userEmail')?.split('@')[0]}</span></li>
              <li><button onClick={handleLogout} style={{ background: 'none', border: '1px solid #ddd', padding: '0.3rem 1rem', borderRadius: '20px', cursor: 'pointer' }}>Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" style={{ textDecoration: 'none', color: '#333' }}>Login</Link></li>
              <li><Link to="/register" style={{ background: '#e91e63', color: 'white', padding: '0.5rem 1rem', borderRadius: '25px', textDecoration: 'none' }}>Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;