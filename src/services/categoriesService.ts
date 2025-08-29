import { categoriesModel } from "../models/categoriesSchema";

// Define a proper return type for services
interface ServiceResponse {
  data: any;
  status: number;
}
interface category {
  name: string;
  description: string;
}
//create category
export const createCategory: any = async (
  name: string,
  description: string
) => {
  try {
    const create = await new categoriesModel({
      name: name,
      description: description,
    });
    const savedCategory = await create.save();

    return {
      data: {
        message: "Category created successfully.",
        category: savedCategory,
      },
      status: 201,
    };
  } catch (err) {
    console.log("Error creating category: ", err);
  }
};
// ✅ Get All Categories
export const getAllCategories = async (): Promise<ServiceResponse> => {
  try {
    const findAllCategories = await categoriesModel
      .find()
      .sort({ name: 1 })
      .lean();

    return { data: findAllCategories, status: 200 };
  } catch (error) {
    console.error("Error fetching categories:", error);
    return { data: { message: "Error fetching categories" }, status: 500 };
  }
};

// ✅ Delete Category by ID
export const deleteCategory = async (id: string): Promise<ServiceResponse> => {
  try {
    const deleteCat = await categoriesModel.findByIdAndDelete(id);

    if (!deleteCat) {
      return { data: { message: "Category not found" }, status: 404 };
    }

    return { data: { message: "Category deleted successfully" }, status: 200 };
  } catch (error) {
    console.error("Error deleting category:", error);
    return { data: { message: "Error deleting category" }, status: 500 };
  }
};

// update category
export const updateCategory: any = async (
  id: string,
  name: string,
  description: string
) => {
  try {
    const updatedCategory = await categoriesModel.findByIdAndUpdate(
      id,
      { name, description },
      { new: true } // return the updated document
    );

    if (!updatedCategory) {
      return { data: { message: "category not found." }, status: 404 };
    }

    return { data: { message: "category updated successfuly." }, status: 404 };
  } catch (error) {
    console.error("Error updating category:", error);
  }
};
