import React from "react";
import { useSelector} from "react-redux";
import Product from "./Product";

export default function Products() {
  const products = useSelector((state) =>state.products.items);

  if (!products || products.length === 0) {
    return <p>No hay productos disponibles.</p>;
  }

  return (
    <div className="product-list">
      {products.map((p) =>(
        <Product key={p.id} product={p} />
      ))}
      </div>
  );
}


