import express from "express";
import { getAllMessages, sendMessage } from "../Controllers/messageController.js";

const router = express.Router();
router.route("/send-message").post(sendMessage);
router.route("/get-message").get(getAllMessages);

export default router;
