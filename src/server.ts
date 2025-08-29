import express from "express";
import mongoose from "mongoose";
import cors from "cors"; // 👈 import cors
import userRoute from "./routes/userRoute";
import categoriesRoute from "./routes/categoriesRoute";
import productRoute from "./routes/productRoute";
const port = 5001;
const app = express();

//Midellware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000", // only allow requests from your React app
  })
);
mongoose
  .connect("mongodb://localhost:27017/E-commerce")
  .then(() => {
    console.log("✅ Database connection succeed");
  })
  .catch((err) => {
    console.error("❌ Database connection failed:", err);
  });
app.use("/user", userRoute);
app.use("/products", productRoute);
app.use("/categories", categoriesRoute);
app.listen(port, () => {
  console.log(`🚀 Server is listening on port ${port}`);
});
