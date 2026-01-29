import { useContext } from "react";
import { ProductsContext } from "../context/ProductsContext";

export const ProductsList = () => {
  const context = useContext(ProductsContext);

  if (!context) {
    throw new Error("ProductsList must be used within a ProductsProvider");
  }

  const { products } = context;

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <p key={product.id}>
          {product.name} - ${product.price}
        </p>
      ))}
    </div>
  );
};
