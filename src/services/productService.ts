import { productModel } from "../models/productSchema";
// getProduct function

export const getProducts: any = async (id: string) => {
  try {
    const findProductInThisCategorie = await productModel.find({
      category_id: id,
    });
    if (!findProductInThisCategorie) {
      return { data: { message: "There is not any product." }, status: 404 };
    } else {
      return { data: findProductInThisCategorie, status: 200 };
    }
  } catch (err) {
    console.log("Something went wrong in the server process: ", err);
  }
};

export const createProduct: any = async (
  name: string,
  description: string,
  price: number,
  stock: number,
  image: string,
  category_id: string
) => {
  const create = await new productModel({
    name,
    description,
    price,
    stock,
    image,
    category_id,
  });
  await create.save();
  if (create) {
    return { data: { message: "Create product successfuly." }, status: 201 };
  }
};

//Delete Products

export const deleteProduct = async (id: string) => {
  try {
    const deleted = await productModel.findByIdAndDelete(id);

    if (!deleted) {
      return {
        status: 404,
        data: { message: "Product not found" },
      };
    }

    return {
      status: 200,
      data: { message: "Product deleted successfully" },
    };
  } catch (err) {
    console.error("Error deleting product:", err);
    return {
      status: 500,
      data: { message: "Server error" },
    };
  }
};

// Update Product

export const updateProduct = async (
  id: string,
  {
    name,
    description,
    price,
    stock,
    image,
    category_id,
  }: {
    name?: string;
    description?: string;
    price?: number;
    stock?: number;
    image?: string[];
    category_id?: string;
  }
) => {
  try {
    const updated = await productModel.findByIdAndUpdate(
      id,
      { name, description, price, stock, image, category_id },
      { new: true } // ✅ returns the updated product instead of old one
    );

    if (!updated) {
      return {
        status: 404,
        data: { message: "Product not found" },
      };
    }

    return {
      status: 200,
      data: updated,
    };
  } catch (err) {
    console.error("Error updating product:", err);
    return {
      status: 500,
      data: { message: "Server error" },
    };
  }
};
