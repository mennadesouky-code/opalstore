import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cart, totalPrice } = useContext(CartContext);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const [errors, setErrors] = useState({});

  const handleOrder = () => {
    let newErrors = {};

    // ✅ Validation
    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!address.trim()) {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);

    // ❌ لو فيه أخطاء وقف
    if (Object.keys(newErrors).length > 0) return;

    // ✅ لو كله تمام
    alert("Order Done ✅");
  };

  return (
    <div style={{
      backgroundColor: "#050505",
      minHeight: "100vh",
      padding: "40px",
      color: "#fff"
    }}>
      <div style={{
        maxWidth: "1000px",
        margin: "auto",
        display: "grid",
        gridTemplateColumns: "1fr 350px",
        gap: "30px"
      }}>

        {/* الفورم */}
        <div style={{
          background: "#0d0d0d",
          padding: "30px",
          borderRadius: "15px"
        }}>
          <h2 style={{ color: "#00d9ff" }}>Checkout</h2>

          {/* Name */}
          <input
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />
          {errors.name && (
            <p style={{ color: "red", fontSize: "13px" }}>
              {errors.name}
            </p>
          )}

          {/* Address */}
          <input
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            style={inputStyle}
          />
          {errors.address && (
            <p style={{ color: "red", fontSize: "13px" }}>
              {errors.address}
            </p>
          )}

          <button onClick={handleOrder} style={buttonStyle}>
            Confirm Order
          </button>
        </div>

        {/* Summary */}
        <div style={{
          background: "#0d0d0d",
          padding: "20px",
          borderRadius: "15px"
        }}>
          <h3 style={{ color: "#00d9ff" }}>Order Summary</h3>

          {cart.map((item) => (
            <div key={item.id} style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px"
            }}>
              <span>{item.title?.substring(0,20)}...</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}

          <hr />

          <h4>Total: ${totalPrice}</h4>
        </div>

      </div>
    </div>
  );
}

// styles
const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #333",
  background: "#050505",
  color: "#fff"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  background: "#00d9ff",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer"
};