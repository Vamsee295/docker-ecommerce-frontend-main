import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
  const { cartItems, completePayment } = useCart();
  const navigate = useNavigate();

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handlePayment = () => {
    completePayment();
    navigate('/orders');
  };

  return (
    <div className="payment-container">
      <h2>Payment</h2>
      <div className="order-summary">
        <h3>Order Summary</h3>
        {cartItems.map((item) => (
          <div key={item.id} className="order-item">
            <span>{item.name}</span>
            <span>${item.price}</span>
          </div>
        ))}
        <div className="total">
          <strong>Total:</strong>
          <strong>${total}</strong>
        </div>
      </div>
      <button onClick={handlePayment} className="pay-button">
        Complete Payment
      </button>
    </div>
  );
};

export default Payment;
