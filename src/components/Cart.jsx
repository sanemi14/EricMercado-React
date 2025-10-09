import { useContext } from "react";
import { CartContext } from "../utils/CartContext";

export default function Cart() {
  const { cart, removeItem, clearCart, totalPrice } = useContext(CartContext);

  if (cart.length === 0) return <div>Carrito vacío</div>;

  return (
    <div className="bg-gray-800 text-yellow-300 p-4 rounded shadow-lg w-80">
      <h2 className="font-bold mb-2">Carrito</h2>
      {cart.map((item) => (
        <div key={item.id} className="flex justify-between mb-1">
          <span>{item.nombre} x {item.quantity}</span>
          <span>
            {item.quantity * item.precio} €
            <button
              onClick={() => removeItem(item.id)}
              className="ml-2 text-red-500 font-bold"
            >
              X
            </button>
          </span>
        </div>
      ))}
      <div className="font-bold mt-2">Total: {totalPrice} €</div>
      <button
        onClick={clearCart}
        className="mt-2 bg-red-600 p-1 rounded w-full"
      >
        Vaciar carrito
      </button>
    </div>
  );
}
