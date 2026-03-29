import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <div className="container my-5">
      <div className="card shadow-lg p-4">
        <h1 className="text-primary text-center mb-4">About Us</h1>
        <p className="lead text-center">
          Welcome to our online store! We offer the <strong>best products</strong> at the <strong>best prices</strong>.<br />
          Our mission is to provide <span className="text-success">quality</span> and <span className="text-warning">satisfaction</span> to our customers.
        </p>
        <div className="text-center mt-4">
          <img 
            src="https://images.unsplash.com/photo-1593032465171-4ed0fc9b7b2e?fit=crop&w=600&h=300" 
            alt="Store" 
            className="img-fluid rounded shadow"
          />
        </div>
      </div>
    </div>
  );
}

export default About;