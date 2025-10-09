import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../utils/firebase";
import ItemCount from "../components/ItemCount";

export default function ItemDetailContainer() {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const docRef = doc(db, "productos", id);

    getDoc(docRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setItem({ id: snapshot.id, ...snapshot.data() });
        } else {
          console.warn("Producto no encontrado");
        }
      })
      .catch((error) => console.error("Error al obtener producto:", error))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-center mt-10">Cargando producto...</p>;
  if (!item) return <p className="text-center mt-10">Producto no encontrado.</p>;

  return (
    <div className="max-w-md mx-auto p-6 border rounded-lg shadow-md mt-10 flex flex-col gap-4 bg-gray-900 text-orange-300">
      <img
        src={item.imagen || `/assets/default.jpg`}
        alt={item.nombre}
        className="w-full h-64 object-cover rounded-lg"
      />
      <h2 className="text-2xl font-bold">{item.nombre}</h2>
      <p className="text-gray-300">Precio: €{item.precio}</p>
      <p className="text-gray-400">Categoría: {item.categoria}</p>

      {!addedToCart ? (
        <ItemCount
          product={item}
          stock={10}
          initial={1}
          onAdd={() => setAddedToCart(true)}
        />
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-center text-green-400 font-semibold">
            Producto agregado al carrito ✅
          </p>
          <div className="flex justify-between gap-3">
            <button
              onClick={() => navigate("/cart")}
              className="flex-1 px-4 py-2 bg-orange-600 rounded hover:bg-orange-500"
            >
              Ir al carrito
            </button>
            <button
              onClick={() => setAddedToCart(false)}
              className="flex-1 px-4 py-2 bg-gray-700 rounded hover:bg-gray-600"
            >
              Seguir comprando
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
