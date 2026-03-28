const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cartRoutes = require("./cart"); // التأكد من أن الملف في نفس المسار

const app = express();

// Middleware
app.use(cors()); // مهم جداً لربط الرياكت بالنود
app.use(express.json()); // مهم جداً لقراءة بيانات JSON من الـ Body

// ربط مسارات السلة
// أي طلب يبدأ بـ /cart سيتم تحويله لملف cart.js
app.use("/cart", cartRoutes); 

// مسارات إضافية للتأكد من عمل السيرفر
app.get("/", (req, res) => {
  res.send("<h1>Server is Up and Running!</h1><p>Try <a href='/cart'>/cart</a> to see the data.</p>");
});

app.get("/test", (req, res) => {
  res.send("Test Success! Connectivity is good.");
});

// تشغيل السيرفر على بورت 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`------------------------------------------`);
  console.log(`✅ Server is running on: http://localhost:${PORT}`);
  console.log(`📂 Main file: index.js`);
  console.log(`📂 Routes file: cart.js`);
  console.log(`------------------------------------------`);
});





// require("dotenv").config();
// const authRoutes = require("./routes/auth");
// const app = express();
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/auth", authRoutes);

// // Connect to MongoDB
// mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log("MongoDB connected"))
//   .catch(err => console.log(err));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));