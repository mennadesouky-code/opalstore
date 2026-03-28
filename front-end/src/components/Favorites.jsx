import { useContext, useState, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";
import { Link } from "react-router-dom";
import "../styles/style.css";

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
        position: 'absolute',
        top: '10px',
        right: '10px',
        background: 'none',
        border: 'none',
        fontSize: '1.5rem',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        color: isFavorite ? '#00d9ff' : '#666',
        zIndex: 10,
        textShadow: isFavorite ? '0 0 10px rgba(0, 217, 255, 0.5)' : 'none'
      }}
      onClick={toggleWishlist}
      onMouseEnter={(e) => {
        e.target.style.color = '#00d9ff';
        e.target.style.textShadow = '0 0 15px rgba(0, 217, 255, 0.6)';
        e.target.style.transform = 'scale(1.2)';
      }}
      onMouseLeave={(e) => {
        e.target.style.color = isFavorite ? '#00d9ff' : '#666';
        e.target.style.textShadow = isFavorite ? '0 0 10px rgba(0, 217, 255, 0.5)' : 'none';
        e.target.style.transform = 'scale(1)';
      }}
    >
      ❤️
    </button>
  );
}

export default function Favorites() {
  const { products } = useContext(ProductContext);
  const [favorites, setFavorites] = useState([]);
  const [filteredCategory, setFilteredCategory] = useState("all");
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const favoriteProducts = products.filter((p) => wishlist.includes(p.id));
    setFavorites(favoriteProducts);
  }, [products]);

  const filteredFavorites =
    filteredCategory === "all"
      ? favorites
      : favorites.filter((p) => p.category === filteredCategory);

  const categories = ["all", ...new Set(favorites.map((p) => p.category))];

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
  }, [filteredFavorites]);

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
            ❤️ My Favorites
          </h1>
          <div style={{ height: '2px', background: 'linear-gradient(90deg, #00d9ff, #b300ff)', width: '100px', margin: '15px auto 0' }}></div>
        </div>

        {favorites.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '40px' }}>
            {/* Sidebar Filters */}
            <div style={{
              backgroundColor: '#0d0d0d',
              padding: '30px 20px',
              borderRadius: '15px',
              border: '1px solid #1a1a1a',
              height: 'fit-content',
              animation: 'slideInLeft 0.6s ease-out',
              position: 'sticky',
              top: '20px'
            }}>
              <h3 style={{
                fontSize: '1.2rem',
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: '400',
                color: '#00d9ff',
                marginBottom: '25px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontStyle: 'italic'
              }}>
                🏷️ Categories
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilteredCategory(cat)}
                    style={{
                      padding: '10px 15px',
                      borderRadius: '6px',
                      border: '1px solid #00d9ff',
                      background: filteredCategory === cat ? 'linear-gradient(135deg, #00d9ff, #00b8d4)' : 'transparent',
                      color: filteredCategory === cat ? '#000' : '#00d9ff',
                      cursor: 'pointer',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '0.75rem',
                      fontWeight: '400',
                      letterSpacing: '0.8px',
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
                    {cat === "all" ? "All Favorites" : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>

              {/* Stats */}
              <div style={{
                marginTop: '40px',
                paddingTop: '20px',
                borderTop: '1px solid #1a1a1a'
              }}>
                <p style={{
                  fontSize: '0.85rem',
                  color: '#888',
                  fontFamily: "'Raleway', sans-serif",
                  fontWeight: '300',
                  marginBottom: '10px'
                }}>
                  Total Items
                </p>
                <p style={{
                  fontSize: '1.5rem',
                  color: '#00d9ff',
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: '400',
                  fontStyle: 'italic'
                }}>
                  {filteredFavorites.length}
                </p>
              </div>
            </div>

            {/* Products Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
              {filteredFavorites.map((product, idx) => (
                <div
                  className={`fade-in ${visibleCards.includes(idx) ? "visible" : ""}`}
                  key={product.id}
                  style={{
                    animation: `slideInUp 0.6s ease-out ${idx * 0.1}s backwards`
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
                    {/* Wishlist Button */}
                    <WishlistButton productId={product.id} />

                    {/* Product Image */}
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
                          e.target.style.color = '#00d9ff';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.color = '#e0e0e0';
                        }}
                      >
                        <h5 style={{
                          fontSize: '0.95rem',
                          fontWeight: '400',
                          marginBottom: '10px',
                          lineHeight: '1.4',
                          letterSpacing: '-0.3px',
                          fontStyle: 'italic'
                        }}>
                          {product.title.length > 35 ? product.title.substring(0, 35) + '...' : product.title}
                        </h5>
                      </Link>

                      <p style={{
                        color: '#888',
                        fontSize: '0.8rem',
                        marginBottom: '12px',
                        flex: 1,
                        fontFamily: "'Raleway', sans-serif",
                        fontWeight: '300'
                      }}>
                        {product.description.substring(0, 50)}...
                      </p>

                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '15px'
                      }}>
                        <span style={{
                          fontSize: '1.2rem',
                          fontWeight: '400',
                          color: '#00d9ff',
                          textShadow: '0 0 10px rgba(0, 217, 255, 0.3)',
                          fontFamily: "'Montserrat', sans-serif",
                          fontStyle: 'italic'
                        }}>
                          ${product.price}
                        </span>
                        <span style={{
                          backgroundColor: '#1a3a3a',
                          color: '#00d9ff',
                          padding: '4px 10px',
                          borderRadius: '20px',
                          fontSize: '0.7rem',
                          fontWeight: '400'
                        }}>
                          ★ 4.5
                        </span>
                      </div>

                      <Link
                        to={`/ProductDetails/${product.id}`}
                        style={{
                          background: 'linear-gradient(135deg, #00d9ff, #00b8d4)',
                          color: '#000',
                          padding: '7px 14px',
                          borderRadius: '6px',
                          textDecoration: 'none',
                          fontWeight: '400',
                          fontStyle: 'italic',
                          textAlign: 'center',
                          transition: 'all 0.3s ease',
                          border: 'none',
                          cursor: 'pointer',
                          display: 'block',
                          fontSize: '0.7rem',
                          fontFamily: "'Montserrat', sans-serif"
                        }}
                        className="view-btn"
                        onMouseEnter={(e) => {
                          e.target.style.background = 'linear-gradient(135deg, #b300ff, #9d00e8)';
                          e.target.style.color = '#fff';
                          e.target.style.boxShadow = '0 8px 20px rgba(179, 0, 255, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'linear-gradient(135deg, #00d9ff, #00b8d4)';
                          e.target.style.color = '#000';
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
          </div>
        ) : (
          <div style={{
            backgroundColor: '#0d0d0d',
            border: '2px solid #00d9ff',
            borderRadius: '15px',
            padding: '100px 40px',
            textAlign: 'center',
            animation: 'slideInUp 0.8s ease-out',
            boxShadow: '0 0 30px rgba(0, 217, 255, 0.15)'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px', animation: 'bounce 2s ease-in-out infinite' }}>💔</div>
            <h3 style={{ color: '#00d9ff', marginBottom: '15px', fontSize: '1.8rem', fontFamily: "'Montserrat', sans-serif", fontStyle: 'italic', fontWeight: '400' }}>No favorites yet</h3>
            <p style={{ marginBottom: '30px', color: '#a0a0a0', fontSize: '1.1rem', fontFamily: "'Raleway', sans-serif", fontWeight: '300' }}>Add your favorite products by clicking the heart icon!</p>
            <Link 
              to="/products" 
              style={{
                background: 'linear-gradient(135deg, #00d9ff, #00b8d4)',
                color: '#000',
                padding: '10px 28px',
                borderRadius: '6px',
                textDecoration: 'none',
                fontWeight: '400',
                fontSize: '0.75rem',
                transition: 'all 0.3s ease',
                display: 'inline-block',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                fontFamily: "'Montserrat', sans-serif",
                fontStyle: 'italic',
                boxShadow: '0 0 15px rgba(0, 217, 255, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #b300ff, #9d00e8)';
                e.target.style.color = '#fff';
                e.target.style.boxShadow = '0 0 20px rgba(179, 0, 255, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #00d9ff, #00b8d4)';
                e.target.style.color = '#000';
                e.target.style.boxShadow = '0 0 15px rgba(0, 217, 255, 0.3)';
              }}
            >
              Explore Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

