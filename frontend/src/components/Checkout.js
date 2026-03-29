import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Checkout({ cart, clearCart }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${name}! Your order has been received.`);
    clearCart();
    setName('');
    setEmail('');
    setAddress('');
  };

  return (
    <div className="container my-5">
      <h1 className="mb-4 text-primary">Checkout</h1>

      {cart.length === 0 ? (
        <div className="alert alert-info">Your cart is empty</div>
      ) : (
        <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
          <div className="mb-3">
            <label className="form-label">Name:</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email:</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Address:</label>
            <textarea
              className="form-control"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              rows={3}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Place Order
          </button>
        </form>
      )}
    </div>
  );
}

export default Checkout;