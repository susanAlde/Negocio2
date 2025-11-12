import { useEffect } from "react";
import axios from "axios";
import Products from "./Products";
import { useDispatch } from "react-redux";
import { setProducts, setLoading, setError } from "../store/productsSlice";

export default function Home() {
  const dispatch = useDispatch ();
 

  useEffect(() => {
    dispatch(setLoading(true));
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        dispatch(setProducts(res.data));
      })
      .catch(() => {
        dispatch(setError("Error al cargar los productos"))
      })
      .finally(() => {
        dispatch(setLoading(false));
  });
 }, [dispatch]);

  
  return (
    <div>
      
      <h1 className="bienvenida">Bienvenidos a la Tienda</h1>
      <h3>Aqui encontraras los mejores precios</h3>
      <Products />
    </div>
  );
}
