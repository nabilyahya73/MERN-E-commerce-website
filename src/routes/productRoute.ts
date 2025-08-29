import express from "express";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../services/productService";

const router = express.Router();

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const { data, status } = await getProducts(id);
  return res.status(status).json(data);
});

router.post("/createProduct", async (req, res) => {
  const { name, description, price, stock, image, category_id } = req.body;
  const { data, status } = await createProduct(
    name,
    description,
    price,
    stock,
    image,
    category_id
  );
  return res.status(status).json(data);
});

router.delete("/deleteProduct/:id", async (req, res) => {
  const { id } = req.params;
  const { data, status } = await deleteProduct(id);
  return res.status(status).json(data);
});

router.put("/UpdateProduct/:id", async (req, res) => {
  const { id } = req.params;
  const { name, description, price, stock, image, category_id } = req.body;
  const { data, status } = await updateProduct(id, {
    name,
    description,
    price,
    stock,
    image,
    category_id,
  });
  return res.status(status).json(data);
});

export default router;
