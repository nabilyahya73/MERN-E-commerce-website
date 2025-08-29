import { productModel } from "../models/productSchema";

// seed Prduct bexause we have to test before
export const seedProduct = async () => {
  const products = [
    {
      name: "samsung",
      description: "is the best",
      price: 200,
      stock: 10,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDwOC6_XLG0gr4PCKqb1CzYd1SzD6yb39CkA&s",
      category_id: "68b04ed83023ac62367d17fe",
    },
    {
      name: "iphone",
      description: "is the best",
      price: 200,
      stock: 10,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDwOC6_XLG0gr4PCKqb1CzYd1SzD6yb39CkA&s",
      category_id: "68b051181d24da5c08649f88",
    },
  ];
  const seed = await productModel.insertMany(products);
};
