import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Brand from "./pages/Brand";
import Products from "./pages/Products";
import AllProducts from "./components/product/AllProducts";
import EggProducts from "./components/product/EggProducts";
import FoodProducts from "./components/product/FoodProducts";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/brand" element={<Brand />} />

        <Route path="/products" element={<Products />}>
          <Route index element={<Navigate to="all" replace />} />
          <Route path="all" element={<AllProducts />} />
          <Route path="egg" element={<EggProducts />} />
          <Route path="food" element={<FoodProducts />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
