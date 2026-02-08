import { OrderModel } from "../Models/orderModel.js";
import { UserModel } from "../Models/userModel.js";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

// ✅ Stripe instance
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// =======================
// PLACE ORDER
// =======================
export const placeOrder = async (req, res) => {
  try {
    // ✅ Frontend URL from env (Docker / Prod safe)
    const FRONTEND_URL = process.env.FRONTEND_URL;

    const newOrder = new OrderModel({
      userId: req.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
    });

    await newOrder.save();
    await UserModel.findByIdAndUpdate(req.userId, { cartData: {} });

    const line_items = req.body.items.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100 * 80,
      },
      quantity: item.quantity,
    }));

    // Delivery charges
    line_items.push({
      price_data: {
        currency: "inr",
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: 2 * 100 * 80,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: "payment",
      success_url: `${FRONTEND_URL}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${FRONTEND_URL}/verify?success=false&orderId=${newOrder._id}`,
    });

    res.json({
      success: true,
      session_url: session.url,
    });
  } catch (error) {
    console.error("Error placing order:", error);
    res.json({
      success: false,
      message: "Order not working",
    });
  }
};

// =======================
// VERIFY ORDER
// =======================
export const verifyOrder = async (req, res) => {
  try {
    const { orderId, success } = req.body;

    if (success === "true") {
      await OrderModel.findByIdAndUpdate(orderId, { payment: true });
      res.json({ success: true, message: "Paid" });
    } else {
      await OrderModel.findByIdAndDelete(orderId);
      res.json({ success: false, message: "Not Paid" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error in verify" });
  }
};

// =======================
// USER ORDERS (Frontend)
// =======================
export const usersOrder = async (req, res) => {
  try {
    const orders = await OrderModel.find({ userId: req.userId });
    res.json({ orders, success: true });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error in user orders" });
  }
};

// =======================
// ADMIN: LIST ORDERS
// =======================
export const listOrders = async (req, res) => {
  try {
    const orders = await OrderModel.find({});
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false });
  }
};

// =======================
// ADMIN: UPDATE STATUS
// =======================
export const updateStatus = async (req, res) => {
  try {
    await OrderModel.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status,
    });
    res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false });
  }
};
