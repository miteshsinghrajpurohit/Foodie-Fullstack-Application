import express from "express";
import {
  currentUserDetails,
  handleLogout,
  loginUser,
  registerUser,
} from "../Controllers/userController.js";
import { authMiddleware } from "../Middlewares/auth.js";

const router = express.Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(handleLogout);
router.route("/get-user").get(authMiddleware, currentUserDetails);

export default router;
