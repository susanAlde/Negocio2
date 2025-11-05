import { useState } from "react";
import Product from "./Product";

export default function Products({ items = [] }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h2>Lista de Productos</h2>
      <ul>
        {items.map(p => (
          <li key={p.id} onClick={() => setSelected(p)}>
            {p.title}
          </li>
        ))}
      </ul>

      <Product product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

