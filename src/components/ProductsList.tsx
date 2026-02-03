import { useProducts } from "../hooks/useProducts";

export const ProductsList = () => {
  const { products } = useProducts();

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
