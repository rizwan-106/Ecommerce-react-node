import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./utils/db.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoute from "./routes/authRoute.js";
import productRoute from "./routes/productRoute.js";

const app = express();
dotenv.config();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is Running...");
});

//! Authentication
app.use("/api/auth", authRoute);
//! Product
app.use("/api/products", productRoute);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const startServer = async () => {
  try {
    await connectDb();
    app.listen(PORT, () => {
      console.log(`Server is Running on PORT ${PORT}`);
    });
  } catch (error) {
    console.error("Server Failed to Start", error);
    process.exit(1);
  }
};

startServer();
