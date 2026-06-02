const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const http = require("http");


dotenv.config();

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));
app.use(cookieParser());

app.use(
  cors({
    origin:process.env.CORS_URL, // your frontend port
    credentials: true,
  })
);

/* ================= DATABASE ================= */
mongoose
  .connect(process.env.MONGO_URL, {autoIndex:false})
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) =>
    console.error("❌ MongoDB connection error:", err)
  );

/* ================= ROUTES ================= */
app.use('/api/products', require('./routes/productRoute'))
app.use('/api/products', require('./routes/productRoute'))
/* ================= DEFAULT ROUTE ================= */
/* ================= ERROR HANDLER ================= */
app.use((err, req, res, next) => {
  console.error("Global error:", err.message);
  res.status(400).json({ message: err.message });
});

/* ================= START SERVER ================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});


