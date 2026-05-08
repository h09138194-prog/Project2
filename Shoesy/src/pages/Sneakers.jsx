import React, { useState } from 'react';
import { useCart } from '../components/CartContext';

const sneakersItems = [
  { id: 201, name: "Classic White", price: 89.99, category: "Casual", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400", description: "Classic white sneakers" },
  { id: 202, name: "Black Running", price: 99.99, category: "Sports", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400", description: "Black running shoes" },
  { id: 209, name: "Yellow Sports", price: 119.99, category: "Sports", image: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400", description: "Yellow sports shoes" },

  { id: 205, name: "Blue Sports", price: 109.99, category: "Sports", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", description: "Blue running shoes" },
  { id: 206, name: "Grey Casual", price: 84.99, category: "Casual", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400", description: "Grey casual sneakers" },
  { id: 207, name: "Red Fashion", price: 94.99, category: "Fashion", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400", description: "Red fashion sneakers" },
  { id: 208, name: "Green Casual", price: 74.99, category: "Casual", image: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=400", description: "Green casual sneakers" },
  { id: 209, name: "Yellow Sports", price: 119.99, category: "Sports", image: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400", description: "Yellow sports shoes" },
  { id: 210, name: "Nike Air Max", price: 129.99, category: "Sports", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", description: "Nike air max" },
  { id: 211, name: "Adidas Originals", price: 99.99, category: "Fashion", image: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=400", description: "Adidas originals" },

];

const Sneakers = () => {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Casual', 'Sports', 'Fashion'];

  const filteredItems = sneakersItems.filter(item =>
    selectedCategory === 'all' || item.category === selectedCategory
  );

  return (
    <div>
      <div style={{
        textAlign: 'center',
        marginBottom: '3rem',
        background: 'linear-gradient(135deg, #ff6b6b 0%, #e91e63 100%)',
        padding: '3rem',
        borderRadius: '20px',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '2.5rem' }}>Sneakers Collection</h1>
        <p>Premium sneakers for every style</p>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '2rem',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '0.5rem 1.5rem',
              border: selectedCategory === cat ? 'none' : '1px solid #ddd',
              borderRadius: '25px',
              background: selectedCategory === cat ? 'linear-gradient(135deg, #e91e63 0%, #ff6b6b 100%)' : 'white',
              color: selectedCategory === cat ? 'white' : '#333',
              cursor: 'pointer'
            }}
          >
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '2rem'
      }}>
        {filteredItems.map(item => (
          <div key={item.id} style={{
            background: 'white',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <img src={item.image} alt={item.name} style={{ width: '100%', height: '280px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem' }}>
              <h3>{item.name} Sneakers</h3>
              <p style={{ color: '#e91e63', fontWeight: 'bold' }}>{item.category}</p>
              <p>{item.description}</p>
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

export default Sneakers;