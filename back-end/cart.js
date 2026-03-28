const express = require("express");
const router = express.Router();

// مصفوفة لتخزين المنتجات في ذاكرة السيرفر مؤقتاً
let cart = []; 

// 1. جلب بيانات السلة (GET http://localhost:3000/cart)
router.get("/", (req, res) => {
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  res.json({ cart, totalPrice });
});

// 2. إضافة منتج (POST http://localhost:3000/cart/add)
router.post("/add", (req, res) => {
  const { product } = req.body;
  if (!product) return res.status(400).json({ error: "No product provided" });

  // البحث إذا كان المنتج موجود مسبقاً لزيادة الكمية فقط
  const existingProduct = cart.find((item) => item.productId === product.id);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    // إضافة منتج جديد بتنسيق يتناسب مع صفحة Cart.jsx
    cart.push({
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  res.status(200).json({ cart, totalPrice });
});

// 3. تحديث الكمية (PUT http://localhost:3000/cart/update/:id)
router.put("/update/:id", (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  
  const item = cart.find((i) => i.productId == id);
  if (item) {
    item.quantity = Math.max(1, quantity); // التأكد أن الكمية لا تقل عن 1
  }
  
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  res.json({ cart, totalPrice });
});

// 4. حذف منتج (DELETE http://localhost:3000/cart/:id)
router.delete("/:id", (req, res) => {
  cart = cart.filter((item) => item.productId != req.params.id);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  res.json({ cart, totalPrice });
});

// 5. مسح السلة بالكامل (DELETE http://localhost:3000/cart)
router.delete("/", (req, res) => {
  cart = [];
  res.json({ cart, totalPrice: 0 });
});

module.exports = router;