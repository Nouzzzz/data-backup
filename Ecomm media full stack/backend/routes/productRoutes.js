import express from "express";
import upload from "../middleware/upload.js";
import authenticate from "../middleware/protect.js";
import { createProduct, getProducts } from "../controller/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/create", authenticate, upload.single("image"), createProduct);

export default router;
