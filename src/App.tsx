import { BrowserRouter, Route, Routes } from "react-router-dom";
import { NotFound } from "./Pages/NotFound";
import { Users } from "./Pages/Users";
import { UsersProvider } from "./context/UsersContext";
import { ProductsProvider } from "./context/ProductsContext";

export const App = () => {
  return (
    <ProductsProvider>
      <UsersProvider>
        <BrowserRouter>
          <Routes>
            <Route path="*" element={<NotFound />} />
            <Route path="/users" element={<Users />} />
          </Routes>
        </BrowserRouter>
      </UsersProvider>
    </ProductsProvider>
  );
};
