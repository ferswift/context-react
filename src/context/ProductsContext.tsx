import { createContext } from "react";
import type { Product } from "../types/Product";

type ProductsContextType = {
  products: Product[];
};

// eslint-disable-next-line react-refresh/only-export-components
export const ProductsContext = createContext<ProductsContextType | null>(null);

export const ProductsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const products: Product[] = [
    { id: 1, name: "Teclado", price: 200 },
    { id: 2, name: "Mouse", price: 100 },
    { id: 3, name: "Processador i5 14400", price: 1400 },
  ];

  return (
    <ProductsContext.Provider value={{ products }}>
      {children}
    </ProductsContext.Provider>
  );
};
