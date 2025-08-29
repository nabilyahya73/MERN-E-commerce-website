import express from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  updateCategory,
} from "../services/categoriesService";

const router = express.Router();

router.get("/", async (req, res) => {
  const allCategories = await getAllCategories();
  return res.status(200).json(allCategories);
});

router.post("/createcategory", async (req, res) => {
  const { name, description } = req.body;
  const { data, status } = await createCategory(name, description);
  return res.status(status).json(data);
});
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const { data, status } = await deleteCategory(id);
  return res.status(status).json(data);
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  const { data, status } = await updateCategory(id, name, description);
  return res.status(status).json(data);
});

export default router;
