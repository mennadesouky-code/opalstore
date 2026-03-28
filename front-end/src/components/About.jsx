import { FaShoppingBag, FaUsers, FaShippingFast } from "react-icons/fa";
import "../styles/About.css"; // تأكد إنك عامل ملف CSS


export default function About() {
  return (
    <div className="about-container">
      {/* Header */}
      <div className="about-header">
        <h2 className="fade-in">About Us</h2>
        <p className="fade-in delay-1">
          Learn more about our store and what makes us special
        </p>
      </div>

      {/* About Content */}
      <div className="about-content">
        <div className="about-image fade-in delay-2">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            alt="About us"
          />
        </div>
        <div className="about-text fade-in delay-3">
          <h4>Who We Are</h4>
          <p>
            opalstore is a modern e-commerce platform built to provide
            high-quality products at affordable prices. Our mission is to make
            online shopping easy, fast, and enjoyable for everyone.
          </p>
          <p>
            We focus on delivering the best customer experience through trusted
            products, secure payments, and fast delivery.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="features">
        <div className="feature-card fade-in delay-4">
          <FaShoppingBag size={50} className="feature-icon" />
          <h5>Quality Products</h5>
          <p>
            Carefully selected items to ensure top quality and value.
          </p>
        </div>
        <div className="feature-card fade-in delay-5">
          <FaUsers size={50} className="feature-icon" />
          <h5>Trusted by Customers</h5>
          <p>
            Thousands of happy customers worldwide trust our store.
          </p>
        </div>
        <div className="feature-card fade-in delay-6">
          <FaShippingFast size={50} className="feature-icon" />
          <h5>Fast Delivery</h5>
          <p>
            Quick and reliable shipping to your doorstep.
          </p>
        </div>
      </div>
    </div>
  );
}