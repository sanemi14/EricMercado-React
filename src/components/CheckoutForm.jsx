import { useState, useContext } from "react";
import { CartContext } from "../utils/CartContext";
import { createOrder } from "../utils/orders";

export default function CheckoutForm() {
  const { cart, clearCart } = useContext(CartContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !phone) return alert("Completa todos los campos");

    setLoading(true);
    try {
      const id = await createOrder({ name, email, phone }, cart);
      setOrderId(id);
      clearCart();
      setName(""); setEmail(""); setPhone("");
    } catch (error) {
      console.error("Error al crear la orden:", error);
      alert("Ocurrió un error al generar la orden. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="max-w-md mx-auto p-6 bg-gray-900 text-orange-300 rounded-lg mt-10 text-center">
        <h2 className="text-2xl font-bold">¡Compra realizada!</h2>
        <p className="mt-4">Tu ID de orden es:</p>
        <p className="font-mono text-lg mt-2">{orderId}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-gray-900 text-orange-300 rounded-lg mt-10 flex flex-col gap-4">
      <h2 className="text-2xl font-bold">Checkout</h2>
      <input type="text" placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} className="p-2 rounded bg-gray-800"/>
      <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="p-2 rounded bg-gray-800"/>
      <input type="tel" placeholder="Teléfono" value={phone} onChange={e=>setPhone(e.target.value)} className="p-2 rounded bg-gray-800"/>
      <button type="submit" disabled={loading} className="px-4 py-2 bg-orange-600 rounded hover:bg-orange-500">
        {loading ? "Procesando..." : "Confirmar compra"}
      </button>
    </form>
  );
}
