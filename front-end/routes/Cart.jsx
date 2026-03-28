import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:3000/cart");
      const data = await res.json();
      setCartItems(data.cart || []);
      setTotalPrice(data.totalPrice || 0);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    const res = await fetch(`http://localhost:3000/cart/update/${productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity }),
    });

    const data = await res.json();
    setCartItems(data.cart);
    setTotalPrice(data.totalPrice);
  };

  const removeFromCart = async (productId) => {
    const res = await fetch(`http://localhost:3000/cart/${productId}`, {
      method: "DELETE",
    });

    const data = await res.json();
    setCartItems(data.cart);
    setTotalPrice(data.totalPrice);
  };

  const clearCart = async () => {
    await fetch("http://localhost:3000/cart", {
      method: "DELETE",
    });

    setCartItems([]);
    setTotalPrice(0);
  };

  // ✅ فانكشن الـ Checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const confirm = window.confirm("Are you sure you want to proceed to checkout?");
    if (confirm) {
      navigate("/checkout");
    }
  };

  return (
    <div style={{ backgroundColor: '#050505', color: '#e0e0e0', minHeight: '90vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ color: '#00d9ff', marginBottom: '30px' }}>🛒 Shopping Cart</h2>

        {cartItems?.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '30px' }}>
            
            {/* المنتجات */}
            <div style={{ backgroundColor: '#0d0d0d', borderRadius: '15px', border: '1px solid #1a1a1a', padding: '25px' }}>
              {cartItems.map(item => (
                <div key={item.productId} style={{ display: 'grid', gridTemplateColumns: '100px 1fr 100px 100px 50px', gap: '20px', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid #1a1a1a' }}>
                  
                  <img src={item.image} alt={item.title} style={{ maxWidth: '80px', maxHeight: '80px', objectFit: 'contain' }} />
                  
                  <div>
                    <h5>{item.title?.substring(0,50)}...</h5>
                    <p style={{ color: '#00d9ff' }}>${item.price}</p>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
                  </div>

                  <p>${(item.price * item.quantity).toFixed(2)}</p>

                  <button onClick={() => removeFromCart(item.productId)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div style={{ backgroundColor: '#0d0d0d', borderRadius: '15px', border: '1px solid #00d9ff', padding: '25px', height: 'fit-content' }}>
              
              <h3 style={{ color: '#00d9ff', marginBottom: '20px', textAlign: 'center' }}>💳 Order Summary</h3>

              <div style={{ display:'flex', justifyContent:'space-between' }}>
                <span>Subtotal:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              <div style={{ display:'flex', justifyContent:'space-between', marginTop: '10px' }}>
                <span>Shipping:</span>
                <span>FREE</span>
              </div>

              <hr style={{ borderColor: '#1a1a1a', margin: '15px 0' }} />

              <div style={{ display:'flex', justifyContent:'space-between', fontWeight:'bold', fontSize:'1.2rem' }}>
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              {/* زرار Checkout */}
              <button
                onClick={handleCheckout}
                disabled={cartItems.length === 0}
                style={{
                  width: '100%',
                  marginTop: '20px',
                  padding: '12px',
                  backgroundColor: cartItems.length === 0 ? '#555' : '#00d9ff',
                  color: '#000',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: cartItems.length === 0 ? 'not-allowed' : 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Proceed to Checkout
              </button>

              {/* زرار مسح الكارت */}
              <button
                onClick={clearCart}
                style={{
                  width: '100%',
                  marginTop: '10px',
                  padding: '10px',
                  backgroundColor: 'transparent',
                  color: '#ff4d4d',
                  border: '1px solid #ff4d4d',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Clear Cart
              </button>

            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '100px 40px', border: '2px solid #00d9ff', borderRadius:'15px' }}>
            <h3>Your cart is empty</h3>
            <Link to="/products" style={{ color: '#00d9ff', textDecoration: 'none' }}>
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}