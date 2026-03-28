import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { CartContext } from "../context/CartContext";
import "../styles/ProductDetalis.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    getProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      Swal.fire({
        icon: "success",
        title: "Added to Cart!",
        text: `${product.title} has been added successfully.`,
        confirmButtonColor: "#00d9ff",
      }).then(() => {
        navigate("/cart");
      });
    }
  };

  if (!product) return <div style={{ backgroundColor: '#050505', color: '#00d9ff', minHeight: '100vh', padding: '40px', textAlign: 'center', fontSize: '1.2rem' }}>Loading...</div>;

  return (
    <div style={{ backgroundColor: '#050505', color: '#e0e0e0', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <Link 
          to="/products" 
          style={{
            display: 'inline-block',
            marginBottom: '30px',
            backgroundColor: '#0d0d0d',
            border: '1px solid #00d9ff',
            color: '#00d9ff',
            padding: '10px 20px',
            borderRadius: '6px',
            textDecoration: 'none',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            fontSize: '0.9rem'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#00d9ff';
            e.target.style.color = '#000';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#0d0d0d';
            e.target.style.color = '#00d9ff';
          }}
        >
          ← Back to Products
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'start' }}>
          
          {/* Product Image */}
          <div style={{
            textAlign: 'center',
            backgroundColor: '#0d0d0d',
            padding: '40px',
            borderRadius: '15px',
            border: '1px solid #1a1a1a'
          }}>
            <img 
              src={product.image} 
              alt={product.title} 
              style={{
                maxWidth: '100%',
                maxHeight: '350px',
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
          <div>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '600',
              color: '#e0e0e0',
              marginBottom: '15px',
              fontFamily: "'Montserrat', sans-serif",
              fontStyle: 'italic'
            }}>
              {product.title}
            </h2>

            <p style={{
              fontSize: '1rem',
              color: '#00d9ff',
              marginBottom: '20px',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontWeight: '600'
            }}>
              {product.category}
            </p>

            <h4 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: '#00d9ff',
              marginBottom: '25px',
              textShadow: '0 0 15px rgba(0, 217, 255, 0.4)',
              fontFamily: "'Montserrat', sans-serif"
            }}>
              ${product.price}
            </h4>

            <div style={{
              backgroundColor: '#0d0d0d',
              padding: '25px',
              borderRadius: '10px',
              border: '1px solid #1a1a1a',
              marginBottom: '30px'
            }}>
              <h5 style={{
                color: '#00d9ff',
                marginBottom: '15px',
                fontSize: '1.1rem',
                fontWeight: '600'
              }}>
                📝 Description
              </h5>
              <p style={{
                color: '#c0c0c0',
                fontSize: '1rem',
                lineHeight: '1.8',
                fontFamily: "'Raleway', sans-serif",
                fontWeight: '300'
              }}>
                {product.description}
              </p>
            </div>

            <div style={{
              backgroundColor: '#1a3a3a',
              padding: '20px',
              borderRadius: '10px',
              marginBottom: '30px',
              border: '1px solid #00d9ff'
            }}>
              <p style={{ color: '#00d9ff', fontSize: '0.9rem', margin: '0' }}>
                ✓ Fast Shipping | ✓ High Quality | ✓ 24/7 Support
              </p>
            </div>

            <button 
              onClick={handleAddToCart} 
              style={{
                background: 'linear-gradient(135deg, #00d9ff, #00b8d4)',
                color: '#000',
                padding: '15px 40px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '1.1rem',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontFamily: "'Montserrat', sans-serif",
                width: '100%'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #b300ff, #9d00e8)';
                e.target.style.color = '#fff';
                e.target.style.boxShadow = '0 10px 30px rgba(179, 0, 255, 0.4)';
                e.target.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #00d9ff, #00b8d4)';
                e.target.style.color = '#000';
                e.target.style.boxShadow = 'none';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              🛒 Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
