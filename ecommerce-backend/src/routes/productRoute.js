import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProduct,
  updateProduct,
} from "../controllers/productController.js";
import { isAuthenticated,isAdmin } from "./../middleware/auth.middleware.js";
import { upload } from "../middleware/multer.js";

const router = express.Router();

router
  .route("/")
  .get(getAllProducts)
  .post(isAuthenticated, isAdmin, upload.array("images"), createProduct);

router
  .route("/:id")
  .get(getProduct)
  .put(isAuthenticated, isAdmin, upload.array("images"), updateProduct)
  .delete(isAuthenticated, isAdmin, deleteProduct);

export default router;
