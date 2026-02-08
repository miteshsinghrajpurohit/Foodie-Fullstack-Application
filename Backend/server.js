import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnection } from "./Database/dbConnection.js";
import foodRouter from "./Routes/foodRoute.js";
import userRouter from "./Routes/userRoute.js";
import cartRouter from "./Routes/cartRoute.js";
import orderRouter from "./Routes/orderRoute.js";
import messageRouter from "./Routes/messageRoute.js";
import cookieParser from "cookie-parser";

// load env
dotenv.config();

// app config
const app = express();

// =======================
// Middleware
// =======================
app.use(express.json());
app.use(cookieParser());

// ✅ important for cookies behind proxy (Docker / Cloud)
app.set("trust proxy", 1);

// =======================
// CORS
// =======================
app.use(
  cors({
    origin: true,   // ✅ allow dynamic origins
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// =======================
// DB Connection
// =======================
dbConnection();

// =======================
// Routes
// =======================
app.use("/api/food", foodRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/message", messageRouter);

// Static images
app.use("/images", express.static("Uploads"));

// =======================
// Server Start
// =======================
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

export default app;
