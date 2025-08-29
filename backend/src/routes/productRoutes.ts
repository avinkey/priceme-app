import { Router } from "express";
import { getById, searchProducts } from "../controllers/productController.js";
const router = Router();

router.get("/search", searchProducts);
router.get("/:id", getById);

export default router;
