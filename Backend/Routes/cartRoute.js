import express from "express";
import {
  addToCart,
  getCartData,
  removeToCart,
} from "../Controllers/cartController.js";
import { authMiddleware } from "../Middlewares/auth.js";

const router = express.Router();

router.route("/add").post(authMiddleware, addToCart);
router.route("/remove").post(authMiddleware, removeToCart);
router.route("/get").get(authMiddleware, getCartData);

export default router;
