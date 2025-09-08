import React from 'react';
import { useCart } from '../context/CartContext';

const Mobiles = () => {
  const { addToCart } = useCart();

  const mobileProducts = [
    {
      id: 'm1',
      name: 'iPhone 14 Pro',
      price: 999,
      description: 'Latest iPhone with advanced camera system',
      image: '/mobiles.jpeg'
    },
    {
      id: 'm2',
      name: 'Samsung Galaxy S23',
      price: 899,
      description: 'Flagship Android phone with powerful features',
      image: '/mobiles.jpeg'
    },
    {
      id: 'm3',
      name: 'Google Pixel 7',
      price: 699,
      description: 'Pure Android experience with exceptional camera',
      image: '/mobiles.jpeg'
    }
  ];

  return (
    <div className="products-container">
      <h2>Mobile Phones</h2>
      <div className="products-grid">
        {mobileProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p className="price">${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mobiles;
