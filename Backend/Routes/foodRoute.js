import express from "express";
import {
  addFood,
  listFood,
  removeFood,
} from "../Controllers/foodController.js";
import multer from "multer";

const router = express.Router();

// Image storage engine
const storage = multer.diskStorage({
  destination: "Uploads",
  filename: (req, file, cb) => {
    return cb(null, `${Date.now()}${file.originalname}`);
  },
});

const upload = multer({
  storage,
});

router.route("/add").post(upload.single("image"), addFood);
router.route("/list").get(listFood);
router.route("/remove").post(removeFood);

export default router;
