import { useState } from "react";
import { addToCart } from "../utils/Cart";

export default function ItemCount({ product, stock = 10, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial);

  const handleIncrement = () => {
    if (count < stock) setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 1) setCount(count - 1);
  };

  const handleAddToCart = () => {
    addToCart(product, count);
    alert(`Agregaste ${count} unidades de ${product.nombre} al carrito`);
    if (onAdd) onAdd(); 
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        <button
          onClick={handleDecrement}
          className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
        >
          -
        </button>
        <span className="px-3 py-1 border rounded">{count}</span>
        <button
          onClick={handleIncrement}
          className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
        >
          +
        </button>
      </div>
      <button
        onClick={handleAddToCart}
        className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-500"
      >
        Agregar al carrito
      </button>
    </div>
  );
}
