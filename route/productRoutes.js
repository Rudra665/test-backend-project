import express from "express";
import {
  addProduct,
  getAllProducts,
  productSearchByName,
} from "../controller/productController.js";

const routes = express.Router();

routes.get("/getAllProducts", getAllProducts);
routes.get("/products/search", productSearchByName);
routes.post("/createProducts", addProduct);

export default routes;
