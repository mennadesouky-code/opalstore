import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import About from "./components/About";
import Favorites from "./components/Favorites";
import Contact from "./components/Contact";
import NotFound from "./components/NotFound";
import Home from "./components/Home";
import Cart from "../routes/Cart";
import { CartProvider } from "./context/CartContext";
import { ProductProvider } from "./context/ProductContext"; // 👈 هنا
import Checkout from "./components/Checkout";

export default function App() {
  return (
    <ProductProvider> {/* 🟢 أضفنا ProductProvider */}
      <CartProvider>
        <Navbar />
        <div className="container mt-4">
          <Routes>
            
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/ProductDetails/:id" element={<ProductDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
           
        <Route path="/checkout" element={<Checkout />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </CartProvider>
    </ProductProvider>
  );
}