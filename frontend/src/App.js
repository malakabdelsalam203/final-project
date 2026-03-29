import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import Checkout from './components/Checkout';
import About from './components/About';
import Contact from './components/Contact';
import Home from './components/Home';

function App() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);

  const clearCart = () => setCart([]);

  useEffect(() => {
    fetch('http://localhost:5000/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (product) => {
    const exist = cart.find(item => item.id === product.id);
    if (exist) {
      setCart(
        cart.map(item =>
          item.id === product.id ? { ...exist, qty: exist.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));
  const increaseQty = (id) => setCart(cart.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item));
  const decreaseQty = (id) => setCart(cart.map(item => item.id === id ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 } : item));

  return (
    <Router>
      <Navbar />

      <Routes>

        {/* ✅ الصفحة الرئيسية (Home) */}
        <Route path="/" element={<Home />} />

        {/* ✅ صفحة المنتجات + الكارت */}
        <Route path="/products" element={
          <div className="container my-5">
            <div className="row">

              {/* المنتجات */}
              <div className="col-lg-8 mb-4">
                <h1 className="mb-4 text-primary text-center text-lg-start">Products</h1>
                <div className="row g-4">
                  {products.map(product => (
                    <div key={product.id} className="col-sm-6 col-md-4">
                      <div className="card h-100 shadow-sm border-0">
                        <img 
                          src={product.image} 
                          className="card-img-top" 
                          alt={product.name} 
                          style={{ height: '200px', objectFit: 'cover', borderRadius: '5px 5px 0 0' }}
                        />
                        <div className="card-body d-flex flex-column">
                          <h5 className="card-title">{product.name}</h5>
                          <p className="card-text">${product.price}</p>
                          <button 
                            className="btn btn-primary mt-auto fw-bold"
                            onClick={() => addToCart(product)}
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* الكارت */}
              <div className="col-lg-4">
                <h2 className="mb-3 text-success text-center text-lg-start">Shopping Cart</h2>
                <div className="card shadow-sm p-3" style={{ maxHeight: '80vh', overflowY: 'auto' }}>
                  {cart.length === 0 ? (
                    <div className="alert alert-info text-center">Cart is empty</div>
                  ) : (
                    <>
                      {cart.map(item => (
                        <div key={item.id} className="d-flex align-items-center justify-content-between mb-3 p-2 border rounded">
                          <div>
                            <strong>{item.name}</strong><br />
                            <small>{item.qty} x ${item.price}</small>
                          </div>
                          <div className="d-flex align-items-center">
                            <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => decreaseQty(item.id)}>-</button>
                            <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => increaseQty(item.id)}>+</button>
                            <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
                          </div>
                        </div>
                      ))}
                      <h4 className="mt-3 text-end">
                        Total: ${cart.reduce((total, item) => total + item.price * item.qty, 0)}
                      </h4>

                      <Checkout cart={cart} clearCart={clearCart} />
                    </>
                  )}
                </div>
              </div>

            </div>
          </div>
        } />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>

      {/* Footer */}
      <footer className="bg-dark text-light py-3 mt-5">
        <div className="container text-center">
          &copy; {new Date().getFullYear()} My E-Commerce Store. All rights reserved.
        </div>
      </footer>
    </Router>
  );
}

export default App;