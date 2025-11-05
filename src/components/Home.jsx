import { useEffect, useState } from "react";
import axios from "axios";
import Products from "./Products";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]  = useState(true);
  const [error, setError]      = useState(null);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data))
      .catch(() => setError("Error al cargar los productos"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando…</p>;
  if (error)   return <p>{error}</p>;

  return (
    <div>
      <h1>Bienvenidos a la Tienda</h1>
      <h3>Aqui encontraras los mejores precios</h3>
      <Products items = {products} />
    </div>
  );
}

