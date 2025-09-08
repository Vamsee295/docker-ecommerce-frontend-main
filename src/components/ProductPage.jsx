import React from 'react';
import { useCart } from '../context/CartContext';
import { useLocation, useNavigate } from 'react-router-dom';

const ProductPage = () => {
  const { addToCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  
  // In a real app, you would get the product from the location state or fetch it based on an ID
  const product = location.state?.product || {
    id: 'default',
    name: 'Sample Product',
    price: 0,
    description: 'No product selected',
    image: '/placeholder.jpg'
  };

  const handleAddToCart = () => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div className="product-page">
      <div className="product-details">
        <img src={product.image} alt={product.name} className="product-image-large" />
        <div className="product-info">
          <h2>{product.name}</h2>
          <p className="description">{product.description}</p>
          <p className="price">${product.price}</p>
          <button onClick={handleAddToCart} className="add-to-cart-btn">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
