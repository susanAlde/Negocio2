import Products from "./Products";

export default function Product({ product, onClose }) {
  if (!product) return null;
  console.log(product);

  return (
    <div>
      <h3>Detalle del Producto</h3>
      <img className="imagen" src={product.image} alt="imagen no encontrada" />
      <p><strong>Título:</strong> {product.title}</p>
      <p><strong>Precio:</strong> ${product.price}</p>
      <p><strong>Categoría:</strong> {product.category}</p>
      <p><strong>Descripción:</strong> {product.description}</p>
      <button onClick={onClose}>Cerrar</button>
    </div>
  );
}

