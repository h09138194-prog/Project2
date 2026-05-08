import React from 'react';
import { useCart } from '../components/CartContext';
import { useNavigate } from 'react-router-dom';

const featuredItems = [
  { id: 201, name: "Classic White", price: 89.99, category: "Casual", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400", description: "Classic white sneakers" },
  { id: 202, name: "Black Running", price: 99.99, category: "Sports", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400", description: "Black running shoes" },
  { id: 209, name: "Yellow Sports", price: 119.99, category: "Sports", image: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400", description: "Yellow sports shoes" },
  { id: 2, name: "Men Leather Loafers", price: 99.99, category: "Men Loafers", image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500", description: "Classic men loafers" },
  { id: 3, name: "Women Sneakers", price: 89.99, category: "Women Sneakers", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500", description: "Daily wear sneakers" },
  ];

const Home = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #e91e63 0%, #ff6b6b 100%)',
        borderRadius: '30px',
        padding: '5rem 2rem',
        textAlign: 'center',
        marginBottom: '4rem',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>Step into Style</h1>
        <p style={{ fontSize: '1.3rem', marginBottom: '2rem' }}>Discover the perfect pair of shoes</p>
        <button onClick={() => navigate('/women')} style={{
          background: 'white',
          color: '#e91e63',
          border: 'none',
          padding: '1rem 2.5rem',
          borderRadius: '50px',
          cursor: 'pointer',
          fontSize: '1.1rem',
          fontWeight: 'bold'
        }}>Shop Now →</button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
        marginBottom: '4rem'
      }}>
        <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '15px' }}>
          <div style={{ fontSize: '3rem' }}>👠</div>
          <h3>Premium Quality</h3>
          <p>Highest quality materials</p>
        </div>
        <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '15px' }}>
          <div style={{ fontSize: '3rem' }}>🚚</div>
          <h3>Free Shipping</h3>
          <p>On orders over $100</p>
        </div>
        <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '15px' }}>
          <div style={{ fontSize: '3rem' }}>🔄</div>
          <h3>Easy Returns</h3>
          <p>30-day return policy</p>
        </div>
        <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '15px' }}>
          <div style={{ fontSize: '3rem' }}>💳</div>
          <h3>Secure Payment</h3>
          <p>100% secure transactions</p>
        </div>
      </div>

      <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem' }}>Featured Collection</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '2rem'
      }}>
        {featuredItems.map(item => (
          <div key={item.id} style={{
            background: 'white',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <img src={item.image} alt={item.name} style={{ width: '100%', height: '280px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem' }}>
              <h3>{item.name}</h3>
              <p style={{ color: '#e91e63', fontWeight: 'bold' }}>{item.category}</p>
              <p style={{ color: '#666' }}>{item.description}</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#e91e63' }}>${item.price}</p>
              <button onClick={() => addToCart(item)} style={{
                background: 'linear-gradient(135deg, #e91e63 0%, #ff6b6b 100%)',
                color: 'white',
                border: 'none',
                padding: '0.8rem',
                borderRadius: '25px',
                width: '100%',
                cursor: 'pointer'
              }}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;