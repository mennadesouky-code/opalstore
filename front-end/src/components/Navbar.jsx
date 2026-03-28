import { NavLink, Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar-custom" style={{ backgroundColor: '#1a1a1a', paddingTop: '15px', paddingBottom: '15px', borderBottom: '2px solid #00d9ff', boxShadow: '0 4px 15px rgba(0, 217, 255, 0.2)' }}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center">
          {/* Logo */}
          <Link className="navbar-brand-custom" to="/" style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#00d9ff', textDecoration: 'none', transition: 'all 0.3s ease' }}>
            🏪 OpalStore
          </Link>

          {/* Desktop Navigation */}
          <div className="navbar-links-desktop d-none d-md-flex gap-4 align-items-center">
            <NavLink 
              className="nav-link-custom" 
              to="/products"
              style={({ isActive }) => ({
                color: isActive ? '#b300ff' : '#e0e0e0',
                textDecoration: 'none',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                borderBottom: isActive ? '2px solid #b300ff' : '2px solid transparent',
                paddingBottom: '5px'
              })}
            >
              Products
            </NavLink>

            <NavLink 
              className="nav-link-custom" 
              to="/Contact"
              style={({ isActive }) => ({
                color: isActive ? '#b300ff' : '#e0e0e0',
                textDecoration: 'none',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                borderBottom: isActive ? '2px solid #b300ff' : '2px solid transparent',
                paddingBottom: '5px'
              })}
            >
               Contact
            </NavLink>

            <NavLink 
              className="nav-link-custom" 
              to="/About"
              style={({ isActive }) => ({
                color: isActive ? '#b300ff' : '#e0e0e0',
                textDecoration: 'none',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                borderBottom: isActive ? '2px solid #b300ff' : '2px solid transparent',
                paddingBottom: '5px'
              })}
            >
              About
            </NavLink>

            {/* Icons */}
            <div className="navbar-icons d-flex gap-3">
              <Link to="/favorites" style={{ background: 'none', border: 'none', color: '#00d9ff', fontSize: '1.3rem', cursor: 'pointer', transition: 'all 0.3s ease', textDecoration: 'none' }} className="icon-btn"
                onMouseEnter={(e) => {
                  e.target.style.color = '#b300ff';
                  e.target.style.transform = 'scale(1.2) rotate(5deg)';
                  e.target.style.textShadow = '0 0 10px rgba(179, 0, 255, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#00d9ff';
                  e.target.style.transform = 'scale(1)';
                  e.target.style.textShadow = 'none';
                }}
              >
                ❤️
              </Link>
              <Link to="/cart" style={{ background: 'none', border: 'none', color: '#00d9ff', fontSize: '1.3rem', cursor: 'pointer', transition: 'all 0.3s ease', textDecoration: 'none' }} className="icon-btn"
                onMouseEnter={(e) => {
                  e.target.style.color = '#b300ff';
                  e.target.style.transform = 'scale(1.2)';
                  e.target.style.textShadow = '0 0 10px rgba(0, 217, 255, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#00d9ff';
                  e.target.style.transform = 'scale(1)';
                  e.target.style.textShadow = 'none';
                }}
              >
                🛒
              </Link>
    
            </div>
          </div>

          {/* Mobile Toggle Button */}
          <button
            className="mobile-toggle d-md-none"
            onClick={() => setIsOpen(!isOpen)}
            style={{ background: 'none', border: 'none', color: '#00d9ff', fontSize: '1.5rem', cursor: 'pointer' }}
          >
            ☰
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="navbar-links-mobile mt-3 d-md-none" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <NavLink 
              className="nav-link-mobile" 
              to="/products"
              style={{ color: '#e0e0e0', textDecoration: 'none', padding: '10px', borderLeft: '3px solid #00d9ff', paddingLeft: '15px' }}
            >
              Products
            </NavLink>
            <NavLink 
              className="nav-link-mobile" 
              to="/Contact"
              style={{ color: '#e0e0e0', textDecoration: 'none', padding: '10px', borderLeft: '3px solid #00d9ff', paddingLeft: '15px' }}
            >
               Contact
            </NavLink>
            <NavLink 
              className="nav-link-mobile" 
              to="/About"
              style={{ color: '#e0e0e0', textDecoration: 'none', padding: '10px', borderLeft: '3px solid #00d9ff', paddingLeft: '15px' }}
            >
               About
            </NavLink>
            <Link 
              className="nav-link-mobile" 
              to="/favorites"
              style={{ color: '#e0e0e0', textDecoration: 'none', padding: '10px', borderLeft: '3px solid #b300ff', paddingLeft: '15px' }}
            >
              ❤️ Favorites
            </Link>
            <Link 
              className="nav-link-mobile" 
              to="/cart"
              style={{ color: '#e0e0e0', textDecoration: 'none', padding: '10px', borderLeft: '3px solid #00d9ff', paddingLeft: '15px' }}
            >
              🛒 Cart
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}





