import { useContext, useState, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import "../styles/style.css";

// =======================
// Wishlist Button Component
// =======================
export function WishlistButton({ productId }) {
  const [isFavorite, setIsFavorite] = useState(false);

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
      style={{
        position: "absolute",
        top: "10px",
        right: "10px",
        background: "none",
        border: "none",
        fontSize: "2rem",
        cursor: "pointer",
        transition: "all 0.3s ease",
        color: isFavorite ? "#ff0000" : "#fff",
        zIndex: 10,
        textShadow: isFavorite ? "0 0 15px rgba(255, 0, 0, 0.6)" : "0 0 10px rgba(255, 255, 255, 0.5)",
        filter: isFavorite ? "drop-shadow(0 0 8px rgba(255, 0, 0, 0.8))" : "drop-shadow(0 0 5px rgba(255, 255, 255, 0.3))",
        padding: "5px"
      }}
      onClick={toggleWishlist}
      onMouseEnter={(e) => {
        e.target.style.transform = "scale(1.2)";
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "scale(1)";
      }}
    >
      {isFavorite ? "❤️" : "🤍"}
    </button>
  );
}

// =======================
// Product List Component
// =======================
export default function ProductList() {
  const { products, loading } = useContext(ProductContext);
  const [filteredCategory, setFilteredCategory] = useState("all");
  const [visibleCards, setVisibleCards] = useState([]);

  // فلترة المنتجات حسب الكاتيجوري
  const filteredProducts =
    filteredCategory === "all"
      ? products
      : products.filter((p) => p.category === filteredCategory);

  // الحصول على كل التصنيفات المميزة
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // Scroll Animation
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
  }, [filteredProducts]);

  if (loading) return <div style={{ backgroundColor: '#050505', color: '#00d9ff', minHeight: '100vh', padding: '40px', textAlign: 'center', fontSize: '1.2rem', fontFamily: "'Montserrat', sans-serif", fontStyle: 'italic' }}>Loading amazing products...</div>;

  return (
    <div style={{ backgroundColor: '#050505', color: '#e0e0e0', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '50px',
          animation: 'fadeInUp 0.6s ease-out'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: '400',
            color: '#00d9ff',
            marginBottom: '10px',
            textShadow: '0 0 20px rgba(0, 217, 255, 0.3)',
            fontStyle: 'italic'
          }}>
            📦 All Products
          </h1>
          <div style={{ height: '2px', background: 'linear-gradient(90deg, #00d9ff, #b300ff)', width: '100px', margin: '15px auto 0' }}></div>
        </div>

        {/* Main Grid: Sidebar + Products */}
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '40px' }}>
          
          {/* Sidebar Filters */}
          <div style={{
            backgroundColor: '#0d0d0d',
            padding: '25px 20px',
            borderRadius: '15px',
            border: '1px solid #1a1a1a',
            height: 'fit-content',
            animation: 'slideInLeft 0.6s ease-out',
            position: 'sticky',
            top: '20px'
          }}>
            <h3 style={{
              fontSize: '1.1rem',
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: '400',
              color: '#00d9ff',
              marginBottom: '20px',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontStyle: 'italic'
            }}>
              🏷️ Categories
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilteredCategory(cat)}
                  style={{
                    padding: '9px 12px',
                    borderRadius: '6px',
                    border: '1px solid #00d9ff',
                    background: filteredCategory === cat ? 'linear-gradient(135deg, #00d9ff, #00b8d4)' : 'transparent',
                    color: filteredCategory === cat ? '#000' : '#00d9ff',
                    cursor: 'pointer',
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.7rem',
                    fontWeight: '400',
                    letterSpacing: '0.6px',
                    textTransform: 'uppercase',
                    transition: 'all 0.3s ease',
                    fontStyle: 'italic',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    if (filteredCategory !== cat) {
                      e.target.style.background = 'linear-gradient(135deg, #b300ff, #9d00e8)';
                      e.target.style.borderColor = '#b300ff';
                      e.target.style.color = '#fff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (filteredCategory !== cat) {
                      e.target.style.background = 'transparent';
                      e.target.style.borderColor = '#00d9ff';
                      e.target.style.color = '#00d9ff';
                    }
                  }}
                >
                  {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>

            {/* Stats */}
            <div style={{
              marginTop: '30px',
              paddingTop: '20px',
              borderTop: '1px solid #1a1a1a'
            }}>
              <p style={{
                fontSize: '0.8rem',
                color: '#888',
                fontFamily: "'Raleway', sans-serif",
                fontWeight: '300',
                marginBottom: '10px'
              }}>
                Total Items
              </p>
              <p style={{
                fontSize: '1.4rem',
                color: '#00d9ff',
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: '400',
                fontStyle: 'italic'
              }}>
                {filteredProducts.length}
              </p>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '25px' }}>
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} idx={idx} visibleCards={visibleCards} />
              ))}
            </div>
          ) : (
            <div style={{
              gridColumn: '1 / -1',
              textAlign: 'center',
              padding: '80px 40px',
              backgroundColor: '#0d0d0d',
              borderRadius: '15px',
              border: '2px solid #1a1a1a'
            }}>
              <p style={{ color: '#888', fontSize: '1rem', fontFamily: "'Raleway', sans-serif", fontWeight: '300' }}>
                No products found in this category.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, idx, visibleCards }) {
  return (
    <div
      className={`fade-in ${visibleCards.includes(idx) ? "visible" : ""}`}
      style={{
        animation: `slideInUp 0.6s ease-out ${idx * 0.08}s backwards`
      }}
    >
      <div 
        className="product-card"
        style={{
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
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#00d9ff';
          e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 217, 255, 0.2)';
          e.currentTarget.style.transform = 'translateY(-10px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#1a1a1a';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.4)';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        <WishlistButton productId={product.id} />

        <div style={{
          backgroundColor: '#050505',
          padding: '20px',
          minHeight: '220px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid #1a1a1a'
        }}>
          <img
            src={product.image}
            alt={product.title}
            style={{
              maxHeight: '200px',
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
          >
            <h5 style={{
              fontSize: '0.9rem',
              fontWeight: '400',
              marginBottom: '10px',
              lineHeight: '1.4',
              fontStyle: 'italic'
            }}>
              {product.title.substring(0, 30)}...
            </h5>
          </Link>

          <p style={{
            color: '#888',
            fontSize: '0.75rem',
            marginBottom: '12px',
            flex: 1,
            fontFamily: "'Raleway', sans-serif",
            fontWeight: '300'
          }}>
            {product.description.substring(0, 45)}...
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px'
          }}>
            <span style={{
              fontSize: '1.1rem',
              color: '#00d9ff',
              fontFamily: "'Montserrat', sans-serif",
              fontStyle: 'italic'
            }}>
              ${product.price}
            </span>
          </div>

          <Link
            to={`/ProductDetails/${product.id}`}
            style={{
              background: 'linear-gradient(135deg, #00d9ff, #00b8d4)',
              color: '#000',
              padding: '6px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '400',
              fontStyle: 'italic',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              border: 'none',
              cursor: 'pointer',
              display: 'block',
              fontSize: '0.65rem'
            }}
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

