import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div 
        className="bg-primary text-white text-center p-5 rounded mb-5" 
        style={{ 
          backgroundImage: 'url(https://source.unsplash.com/1600x400/?shopping)', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center' 
        }}
      >
        <h1 className="display-4 fw-bold">Welcome to Our Store!</h1>
        <p className="lead">Find the best products at amazing prices.</p>

        {/* ✅ بدل a استخدمنا Link */}
        <Link to="/products" className="btn btn-light btn-lg mt-3">
          Shop Now
        </Link>
      </div>

      {/* Features */}
      <div className="container mb-5">
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Fast Delivery</h5>
                <p className="card-text">Get your orders delivered quickly to your doorstep.</p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Quality Products</h5>
                <p className="card-text">We provide only the best products for our customers.</p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">24/7 Support</h5>
                <p className="card-text">Our team is here to help you anytime you need assistance.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mb-5">
        <h2>Ready to start shopping?</h2>

        {/* ✅ برضو هنا */}
        <Link to="/products" className="btn btn-primary btn-lg mt-3">
          Browse Products
        </Link>
      </div>
    </div>
  );
}

export default Home;