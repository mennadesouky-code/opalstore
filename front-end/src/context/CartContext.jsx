import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:3000/cart");
      if (!res.ok) throw new Error("Server error or Route not found");
      const data = await res.json();
      setCart(data.cart || []);
    } catch (err) {
      console.error("❌ Error fetching cart:", err.message);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const addToCart = async (product) => {
    try {
      // التعديل هنا: المسار لازم يكون /cart/add زي ملف النود
      const res = await fetch("http://localhost:3000/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product }),
      });

      if (!res.ok) throw new Error("Failed to add to cart");

      const data = await res.json();
      // تأكد إن النود بيرجع data.cart
      setCart(data.cart || []);
    } catch (err) {
      console.error("❌ Error adding to cart:", err.message);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}