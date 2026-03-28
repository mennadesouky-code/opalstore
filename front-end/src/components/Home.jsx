import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/style.css";
import { ProductContext } from "../context/ProductContext";

// =======================
// Wishlist Button Component
// =======================

export function WishlistButton({ productId }) {
  const [isFavorite, setIsFavorite] = useState(false);

  // عند تحميل الكومبوننت، شوف إذا المنتج موجود في wishlist
  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setIsFavorite(wishlist.includes(productId));
  }, [productId]);

  const toggleWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let updatedWishlist = [];
    if (wishlist.includes(productId)) {
      updatedWishlist = wishlist.filter((id) => id !== productId);
      setIsFavorite(false);
    } else {
      updatedWishlist = [...wishlist, productId];
      setIsFavorite(true);
    }
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  return (
    <button
      onClick={toggleWishlist}
      style={{
        position: "absolute",
        top: "10px",
        right: "10px",
        background: "none",
        border: "none",
        fontSize: "1.6rem",
        cursor: "pointer",
        color: isFavorite ? "#b60909" : "#fff", // أبيض في البداية
        zIndex: 10,
        textShadow: isFavorite
          ? "0 0 12px rgba(0, 217, 255, 0.6)"
          : "0 0 5px rgba(255, 255, 255, 0.5)",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = "scale(1.2)";
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "scale(1)";
      }}
    >
      {isFavorite ? "❤" : "🤍"}
    </button>
  );
}

export default function Home() {
  const { products, loading } = useContext(ProductContext);
  const featuredProducts = products.slice(0, 3);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      const cards = document.querySelectorAll(".fade-in");
      cards.forEach((card, idx) => {
        const top = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight - 100) {
          setVisibleCards((prev) => [...new Set([...prev, idx])]);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ backgroundColor: '#050505', color: '#e0e0e0', minHeight: '100vh', paddingTop: '0' }}>
      
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 50%, #0d0d0d 100%)',
        borderBottom: '2px solid #b300ff',
        padding: '80px 40px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '50px',
        alignItems: 'center',
        boxShadow: 'inset 0 0 50px rgba(179, 0, 255, 0.1), 0 10px 40px rgba(0, 0, 0, 0.6)',
        animation: 'fadeInUp 0.8s ease-out'
      }}>
        {/* Left Content */}
        <div style={{ textAlign: 'left' }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: '400',
            color: '#b300ff',
            marginBottom: '20px',
            textShadow: '0 0 30px rgba(179, 0, 255, 0.4)',
            letterSpacing: '0.2px',
            fontStyle: 'italic'
          }}>
            🏪 OPAL STORE
          </h1>
          
          <p className="text-hero" style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: '1.2rem',
            color: '#b8b8b8',
            marginBottom: '30px',
            lineHeight: '1.8',
            letterSpacing: '0.4px',
            fontStyle: 'italic',
            fontWeight: '300'
          }}>
            Discover premium products at unbeatable prices with lightning-fast delivery!
          </p>

          <Link 
            to="/products" 
            style={{
              background: 'linear-gradient(135deg, #b300ff, #9d00e8)',
              color: '#fff',
              padding: '10px 28px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '400',
              fontSize: '0.85rem',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
              display: 'inline-block',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 0 20px rgba(179, 0, 255, 0.3)',
              fontStyle: 'italic'
            }}
            className="hero-btn"
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #00d9ff, #00b8d4)';
              e.target.style.color = '#000';
              e.target.style.boxShadow = '0 0 30px rgba(0, 217, 255, 0.5)';
              e.target.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #b300ff, #9d00e8)';
              e.target.style.color = '#fff';
              e.target.style.boxShadow = '0 0 20px rgba(179, 0, 255, 0.3)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Start Shopping
          </Link>
        </div>

        {/* Stats Section - Right Side */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '25px'
        }}>
          <div style={{ 
            backgroundColor: '#1a1a1a',
            padding: '25px',
            borderRadius: '10px',
            border: '1px solid #1a3a3a',
            animation: 'fadeInUp 0.9s ease-out',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#b300ff', fontSize: '2rem', marginBottom: '5px', fontStyle: 'italic', fontWeight: '400' }}>1000+</h4>
            <p style={{ color: '#888', fontSize: '0.9rem', fontFamily: "'Raleway', sans-serif", fontWeight: '300' }}>Products</p>
          </div>
          <div style={{ 
            backgroundColor: '#1a1a1a',
            padding: '25px',
            borderRadius: '10px',
            border: '1px solid #1a3a3a',
            animation: 'fadeInUp 1s ease-out',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#00d9ff', fontSize: '2rem', marginBottom: '5px', fontStyle: 'italic', fontWeight: '400' }}>50K+</h4>
            <p style={{ color: '#888', fontSize: '0.9rem', fontFamily: "'Raleway', sans-serif", fontWeight: '300' }}>Happy Customers</p>
          </div>
          <div style={{ 
            backgroundColor: '#1a1a1a',
            padding: '25px',
            borderRadius: '10px',
            border: '1px solid #1a3a3a',
            animation: 'fadeInUp 1.1s ease-out',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#b300ff', fontSize: '2rem', marginBottom: '5px', fontStyle: 'italic', fontWeight: '400' }}>24/7</h4>
            <p style={{ color: '#888', fontSize: '0.9rem', fontFamily: "'Raleway', sans-serif", fontWeight: '300' }}>Support</p>
          </div>
        </div>
      </div>

      {/* Featured Products Section */}
      <div style={{ padding: '80px 20px', container: 'container' }}>
        <div className="container">
          <div style={{
            textAlign: 'center',
            marginBottom: '60px',
            animation: 'fadeInUp 0.7s ease-out'
          }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: '400',
              color: '#b300ff',
              marginBottom: '15px',
              textShadow: '0 0 20px rgba(179, 0, 255, 0.2)',
              textTransform: 'uppercase',
              letterSpacing: '0.2px',
              fontStyle: 'italic'
            }}>
              ✨ Featured Collection
            </h2>
            <div style={{ height: '2px', background: 'linear-gradient(90deg, #b300ff, #00d9ff)', width: '80px', margin: '0 auto' }}></div>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#b300ff', fontSize: '1.2rem' }}>
              Loading amazing products...
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
              {featuredProducts.map((product, idx) => (
                <div
                  className={`fade-in ${visibleCards.includes(idx) ? "visible" : ""}`}
                  key={product.id}
                  style={{
                    animation: `slideInUp 0.6s ease-out ${idx * 0.1}s backwards`
                  }}
                >
                  <div style={{
                    backgroundColor: '#0d0d0d',
                    borderRadius: '15px',
                    border: '1px solid #1a1a1a',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.4)',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                  className="product-card"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#b300ff';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(179, 0, 255, 0.2)';
                    e.currentTarget.style.transform = 'translateY(-10px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#1a1a1a';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.4)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                  >
                    {/* Wishlist Button */}
                    <WishlistButton productId={product.id} />

                    {/* Product Image */}
                    <div style={{
                      backgroundColor: '#050505',
                      padding: '20px',
                      minHeight: '250px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderBottom: '1px solid #1a1a1a'
                    }}>
                      <img
                        src={product.image}
                        alt={product.title}
                        style={{
                          maxHeight: '220px',
                          maxWidth: '100%',
                          objectFit: 'contain',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'scale(1.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'scale(1)';
                        }}
                      />
                    </div>

                    {/* Product Info */}
                    <div style={{
                      padding: '20px',
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column'
                    }}>
                      <Link
                        to={`/ProductDetails/${product.id}`}
                        style={{
                          textDecoration: 'none',
                          color: '#e0e0e0',
                          transition: 'color 0.3s ease',
                          fontFamily: "'Montserrat', sans-serif"
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.color = '#b300ff';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.color = '#e0e0e0';
                        }}
                      >
                        <h5 style={{
                          fontSize: '1.1rem',
                          fontWeight: '400',
                          marginBottom: '10px',
                          lineHeight: '1.4',
                          letterSpacing: '-0.3px',
                          fontStyle: 'italic'
                        }}>
                          {product.title.length > 40 ? product.title.substring(0, 40) + '...' : product.title}
                        </h5>
                      </Link>

                      <p style={{
                        color: '#888',
                        fontSize: '0.9rem',
                        marginBottom: '15px',
                        flex: 1,
                        fontFamily: "'Raleway', sans-serif",
                        fontWeight: '300'
                      }}>
                        {product.description}
                      </p>

                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '15px'
                      }}>
                        <span style={{
                          fontSize: '1.4rem',
                          fontWeight: '400',
                          color: '#b300ff',
                          textShadow: '0 0 10px rgba(179, 0, 255, 0.3)',
                          fontFamily: "'Montserrat', sans-serif",
                          fontStyle: 'italic'
                        }}>
                          ${product.price}
                        </span>
                        <span style={{
                          backgroundColor: '#1a3a3a',
                          color: '#b300ff',
                          padding: '5px 12px',
                          borderRadius: '20px',
                          fontSize: '0.85rem',
                          fontWeight: '400'
                        }}>
                          ★ 4.5
                        </span>
                      </div>

                      <Link
                        to={`/ProductDetails/${product.id}`}
                        style={{
                          background: 'linear-gradient(135deg, #b300ff, #9d00e8)',
                          color: '#fff',
                          padding: '8px 16px',
                          borderRadius: '6px',
                          textDecoration: 'none',
                          fontWeight: '400',
                          fontStyle: 'italic',
                          textAlign: 'center',
                          transition: 'all 0.3s ease',
                          border: 'none',
                          cursor: 'pointer',
                          display: 'block',
                          fontSize: '0.8rem',
                          fontFamily: "'Montserrat', sans-serif"
                        }}
                        className="view-btn"
                        onMouseEnter={(e) => {
                          e.target.style.background = 'linear-gradient(135deg, #00d9ff, #00b8d4)';
                          e.target.style.color = '#000';
                          e.target.style.boxShadow = '0 8px 20px rgba(0, 217, 255, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'linear-gradient(135deg, #b300ff, #9d00e8)';
                          e.target.style.color = '#fff';
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      <div style={{
        background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 50%, #0d0d0d 100%)',
        border: '1px solid #1a1a1a',
        borderTop: '2px solid #b300ff',
        padding: '60px 40px',
        textAlign: 'center',
        margin: '40px 20px',
        borderRadius: '15px',
        animation: 'fadeInUp 0.9s ease-out'
      }}>
        <h3 style={{
          fontSize: '2rem',
          fontFamily: "'Montserrat', sans-serif",
          color: '#b300ff',
          marginBottom: '20px',
          textTransform: 'uppercase',
          letterSpacing: '0.1px',
          fontWeight: '400',
          fontStyle: 'italic'
        }}>
          Explore More
        </h3>

        <div style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link 
            to="/products" 
            style={{
              background: 'linear-gradient(135deg, #b300ff, #9d00e8)',
              color: '#fff',
              padding: '10px 28px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '400',
              fontSize: '0.85rem',
              transition: 'all 0.3s ease',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontFamily: "'Montserrat', sans-serif",
              fontStyle: 'italic'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #00d9ff, #00b8d4)';
              e.target.style.color = '#000';
              e.target.style.boxShadow = '0 8px 20px rgba(0, 217, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #b300ff, #9d00e8)';
              e.target.style.color = '#fff';
              e.target.style.boxShadow = 'none';
            }}
          >
            All Products
          </Link>

          <Link 
            to="/contact" 
            style={{
              backgroundColor: '#1a1a1a',
              color: '#e0e0e0',
              padding: '10px 28px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '400',
              border: '2px solid #b300ff',
              transition: 'all 0.3s ease',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontSize: '0.85rem',
              fontFamily: "'Montserrat', sans-serif",
              fontStyle: 'italic'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#b300ff';
              e.target.style.color = '#fff';
              e.target.style.boxShadow = '0 8px 20px rgba(179, 0, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#1a1a1a';
              e.target.style.color = '#e0e0e0';
              e.target.style.boxShadow = 'none';
            }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

