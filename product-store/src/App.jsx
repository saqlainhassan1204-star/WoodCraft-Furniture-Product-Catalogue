import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetail from "./Pages/ProductDetails";
import NotFound from "./pages/NotFound";
import Wishlist from "./Components/Wishlist";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;