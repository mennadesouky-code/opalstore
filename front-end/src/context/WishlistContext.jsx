import { createContext, useState, useEffect } from "react";

export const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  // تحميل wishlist من localStorage عند بدء التطبيق
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(stored.map(Number)); // نتأكد إنها أرقام
  }, []);

  // تحديث localStorage كل مرة تتغير wishlist
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // إضافة أو إزالة منتج من wishlist
  const toggleWishlist = (productId) => {
    const id = Number(productId);
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  // تحقق إذا منتج موجود في wishlist
  const isInWishlist = (productId) => {
    return wishlist.includes(Number(productId));
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}