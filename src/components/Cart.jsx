import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../utils/CartContext";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const navigate = useNavigate(); 

  const total = cart.reduce((acc, item) => acc + item.precio * item.quantity, 0);

  if (cart.length === 0) {
    return <p className="text-center mt-10 text-lg">Tu carrito está vacío</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-900 text-orange-300 rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-4">Carrito de Compras</h2>
      <ul className="divide-y divide-gray-700">
        {cart.map(item => (
          <li key={item.id} className="flex justify-between items-center py-4">
            <div>
              <h3 className="font-semibold">{item.nombre}</h3>
              <p>Cantidad: {item.quantity}</p>
              <p>Subtotal: €{(item.precio * item.quantity).toFixed(2)}</p>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="px-3 py-1 bg-red-600 rounded hover:bg-red-500"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-6 text-right">
        <p className="text-xl font-bold">Total: €{total.toFixed(2)}</p>
        <div className="flex justify-end gap-3 mt-3">
          <button
            onClick={clearCart}
            className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600"
          >
            Vaciar carrito
          </button>
          <button
            onClick={() => navigate("/checkout")} 
            className="px-4 py-2 bg-orange-600 rounded hover:bg-orange-500"
          >
            Finalizar compra
          </button>
        </div>
      </div>
    </div>
  );
}
