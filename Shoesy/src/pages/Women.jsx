import React, { useState } from 'react';
import { useCart } from '../components/CartContext';

const womenItems = [
  // Heels - Women's heels
  { id: 1, name: "Black High Heels", price: 129.99, category: "Heels", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300", description: "Elegant black high heels" },
  { id: 2, name: "Red Stiletto", price: 149.99, category: "Heels", image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=300", description: "Stunning red stiletto" },
  { id: 3, name: "Nude Pumps", price: 119.99, category: "Heels", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300", description: "Office wear pumps" },
  { id: 4, name: "Golden Heels", price: 169.99, category: "Heels", image: "https://images.unsplash.com/photo-1549298916-f52d724204b4?w=300", description: "Party wear gold heels" },
  
  // Sandals - Women's sandals
  { id: 5, name: "Summer Sandals", price: 59.99, category: "Sandals", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300", description: "Beach summer sandals" },
  { id: 6, name: "Wedge Sandals", price: 79.99, category: "Sandals", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300", description: "Stylish wedge sandals" },
  { id: 7, name: "Flat Sandals", price: 49.99, category: "Sandals", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300", description: "Comfortable flat sandals" },
  
  // Slippers - Women's slippers
  { id: 8, name: "House Slippers", price: 29.99, category: "Slippers", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300", description: "Soft house slippers" },
  { id: 9, name: "Flip Flops", price: 19.99, category: "Slippers", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300", description: "Beach flip flops" },
  { id: 10, name: "Slide Slippers", price: 24.99, category: "Slippers", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300", description: "Easy slide slippers" }
];

const Women = () => {
  const { addToCart } = useCart();
  const [cat, setCat] = useState('all');

  const filtered = womenItems.filter(i => cat === 'all' || i.category === cat);

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem' }}>Women's Shoes</h1>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
          {['all', 'Heels', 'Sandals', 'Slippers'].map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: '0.5rem 1.2rem',
              background: cat === c ? '#e91e63' : '#f5f5f5',
              color: cat === c ? 'white' : '#333',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer'
            }}>{c === 'all' ? 'All' : c}</button>
          ))}
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
        gap: '1.5rem'
      }}>
        {filtered.map(item => (
          <div key={item.id} style={{
            background: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <img src={item.image} alt={item.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
            <div style={{ padding: '1rem' }}>
              <h3 style={{ fontSize: '1rem' }}>{item.name}</h3>
              <p style={{ color: '#e91e63', fontSize: '0.8rem' }}>{item.category}</p>
              <p style={{ fontWeight: 'bold' }}>${item.price}</p>
              <button onClick={() => addToCart(item)} style={{
                width: '100%',
                background: '#e91e63',
                color: 'white',
                border: 'none',
                padding: '0.4rem',
                borderRadius: '20px',
                cursor: 'pointer',
                marginTop: '0.5rem'
              }}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Women;
