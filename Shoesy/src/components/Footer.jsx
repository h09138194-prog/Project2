import React from 'react';

const Footer = () => {
  return (
    <footer style={{ background: '#1a1a2e', color: 'white', marginTop: 'auto' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        <div>
          <h3 style={{ color: '#e91e63' }}>👠 Shoesy</h3>
          <p>Premium footwear for the modern woman</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</a></li>
            <li><a href="/women" style={{ color: 'white', textDecoration: 'none' }}>Women</a></li>
            <li><a href="/sneakers" style={{ color: 'white', textDecoration: 'none' }}>Sneakers</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <p>Email: info@shoesy.com</p>
          <p>Phone: +1 234 567 890</p>
        </div>
        <div>
          <h4>Follow Us</h4>
          <div>📘 Instagram</div>
          <div>📷 Facebook</div>
          <div>🐦 Twitter</div>
        </div>
      </div>
      <div style={{ textAlign: 'center', padding: '1rem', borderTop: '1px solid #333' }}>
        <p>&copy; 2024 Shoesy. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;