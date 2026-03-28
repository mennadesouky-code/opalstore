import "../styles/style.css"; // Import CSS

export default function Footer() { 
  return ( 
    <footer style={{ backgroundColor: '#1a1a1a', color: '#e0e0e0' }} className="text-center p-5 mt-5"> 
      {/* Company Info and Links */}
      <div className="row mb-5">
        <div className="col-md-3 mb-4 footer-section">
          <h5 style={{ color: '#00d9ff' }} className="fw-bold mb-3">🏪 OpalStore</h5>
          <p className="small">A trusted online store selling the best products at competitive prices and high quality.</p>
          <p className="small mt-2" style={{ color: '#b300ff' }}>✓ Fast Delivery | ✓ Quality Guarantee | ✓ 24/7 Customer Support</p>
        </div>

        <div className="col-md-3 mb-4 footer-section">
          <h5 style={{ color: '#00d9ff' }} className="fw-bold mb-3">📞 Contact Us</h5>
          <p className="small mb-2">📧 <a href="mailto:info@opalstore.com" style={{ color: '#00d9ff', textDecoration: 'none' }}>info@opalstore.com</a></p>
          <p className="small mb-2">📱 <a href="tel:+966500000000" style={{ color: '#00d9ff', textDecoration: 'none' }}>+966 50 000 0000</a></p>
          <p className="small">📍 Minya, Eygpt</p>
        </div>

        <div className="col-md-3 mb-4 footer-section">
          <h5 style={{ color: '#00d9ff' }} className="fw-bold mb-3">🔗 Quick Links</h5>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li className="mb-2"><a href="#" className="footer-link">🏠 Home</a></li>
            <li className="mb-2"><a href="#" className="footer-link">📦 Products</a></li>
            <li className="mb-2"><a href="#" className="footer-link">ℹ️ About Us</a></li>
            <li className="mb-2"><a href="#" className="footer-link">📋 Terms & Conditions</a></li>
          </ul>
        </div>

        <div className="col-md-3 mb-4 footer-section">
          <h5 style={{ color: '#00d9ff' }} className="fw-bold mb-3">📱 Follow Us</h5>
          <div className="social-links">
            <a href="#" className="social-icon me-3">👍 Facebook</a><br/>
            <a href="#" className="social-icon me-3">🐦 Twitter</a><br/>
            <a href="#" className="social-icon">📷 Instagram</a>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="customer-reviews mt-5">
        <h3 className="fw-bold mb-4" style={{ color: '#00d9ff' }}>⭐ Customer Reviews</h3>
        <div className="row">
          <div className="col-md-6">
            <div className="review mb-3 p-3 shadow-sm rounded">
              <h5>John Doe <span style={{ color: '#00d9ff' }}>★★★★☆</span></h5>
              <p>Great products and fast delivery with excellent quality!</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="review mb-3 p-3 shadow-sm rounded">
              <h5>Jane Smith <span style={{ color: '#b300ff' }}>★★★★★</span></h5>
              <p>I love this store! Amazing products and very competitive prices.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="newsletter-section mt-5 p-4" style={{ backgroundColor: '#252525', borderLeft: '3px solid #00d9ff', borderRadius: '5px' }}>
        <h5 style={{ color: '#00d9ff' }} className="fw-bold mb-3">📧 Subscribe to Our Newsletter</h5>
        <p className="mb-3">Get the latest offers and new products directly in your inbox</p>
        <div className="input-group" style={{ maxWidth: '400px', margin: '0 auto' }}>
          <input type="email" className="form-control" placeholder="Enter your email address" style={{ backgroundColor: '#1a1a1a', color: '#e0e0e0', border: '1px solid #00d9ff' }}/>
          <button className="btn" style={{ backgroundColor: '#00d9ff', color: '#1a1a1a', fontWeight: 'bold' }}>Subscribe</button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section mt-5 row text-center">
        <div className="col-md-4 footer-section">
          <h4 style={{ color: '#00d9ff' }}>50K+</h4>
          <p className="small">Happy Customers</p>
        </div>
        <div className="col-md-4 footer-section">
          <h4 style={{ color: '#b300ff' }}>1000+</h4>
          <p className="small">Products Available</p>
        </div>
        <div className="col-md-4 footer-section">
          <h4 style={{ color: '#00d9ff' }}>24/7</h4>
          <p className="small">Technical Support</p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div style={{ borderTop: '1px solid #00d9ff', paddingTop: '20px', marginTop: '30px', color: '#00d9ff' }}>
        <p className="mb-2">&copy; {new Date().getFullYear()} OpalStore - All Rights Reserved</p>
        <p className="small">Made with ❤️ by OpalStore Team | Version 1.0</p>
      </div>
    </footer> 
  ); 
}