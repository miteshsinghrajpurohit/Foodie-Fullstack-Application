import express from "express";
import { authMiddleware } from "../Middlewares/auth.js";
import {
  listOrders,
  placeOrder,
  updateStatus,
  usersOrder,
  verifyOrder,
} from "../Controllers/orderController.js";

const router = express.Router();

router.route("/place").post(authMiddleware, placeOrder);
router.route("/verify").post(verifyOrder);
router.route("/userorders").post(authMiddleware, usersOrder);
router.route("/list").get(listOrders);
router.route("/status").post(updateStatus);

export default router;
