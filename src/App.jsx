import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Product from "./components/Product";
import Products from "./components/Products";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import "./App.css"

function App() {
  const items = [
    { id: 1, tittle: "Producto A", description: "Descripcion del producto A" },
    { id: 2, tittle: "Producto B", description: "Descripcion del producto B" },
    { id: 3, tittle: "Producto C", description: "Descripcion del producto C" },
  ];

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/products" element={<Products />} />
      </Routes>
       <Products items={items} />

      <Footer />
    </>
  );
}

export default App;
