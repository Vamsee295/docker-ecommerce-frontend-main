import React from 'react';
import { useCart } from '../context/CartContext';

const Orders = () => {
  const { paymentHistory } = useCart();

  return (
    <div className="orders-container">
      <h2>Order History</h2>
      {paymentHistory.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <div className="orders-list">
          {paymentHistory.map((order) => (
            <div key={order.id} className="order-card">
              <h3>Order Date: {order.date}</h3>
              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <span>{item.name}</span>
                    <span>${item.price}</span>
                  </div>
                ))}
              </div>
              <div className="order-total">
                <strong>Total:</strong>
                <strong>
                  ${order.items.reduce((sum, item) => sum + item.price, 0)}
                </strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
