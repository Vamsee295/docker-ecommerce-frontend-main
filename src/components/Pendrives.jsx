import React from 'react';
import { useCart } from '../context/CartContext';

const Pendrives = () => {
  const { addToCart } = useCart();

  const pendriveProducts = [
    {
      id: 'p1',
      name: 'SanDisk Ultra 128GB',
      price: 29.99,
      description: 'High-speed USB 3.0 flash drive',
      image: '/accessories.jpg'
    },
    {
      id: 'p2',
      name: 'Kingston DataTraveler 64GB',
      price: 19.99,
      description: 'Reliable USB 3.1 flash drive',
      image: '/accessories.jpg'
    },
    {
      id: 'p3',
      name: 'Samsung BAR Plus 32GB',
      price: 14.99,
      description: 'Waterproof USB 3.1 flash drive',
      image: '/accessories.jpg'
    }
  ];

  return (
    <div className="products-container">
      <h2>USB Flash Drives</h2>
      <div className="products-grid">
        {pendriveProducts.map((product) => (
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

export default Pendrives;
