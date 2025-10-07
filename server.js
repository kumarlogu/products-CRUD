import express from "express";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

const app = express();
const PORT = 3000;

app.use(express.json());

await connectDB();

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Product Management API is running...");
});

  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

mongoose.connection.on("error", (err) => {
  console.error("MongoDB error:", err);
});
