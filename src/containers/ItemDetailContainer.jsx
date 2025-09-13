import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import productos from "../data/products";
import ItemCount from "../components/ItemCount";

export default function ItemDetailContainer() {
  const [item, setItem] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const getProduct = new Promise((resolve) => {
      setTimeout(() => {
        const prod = productos.find((p) => p.id === Number(id));
        resolve(prod);
      }, 500);
    });

    getProduct.then((res) => setItem(res));
  }, [id]);

  if (!item) return <p className="text-center mt-10 text-lg text-orange-700">Cargando producto...</p>;

  return (
    <div className="max-w-md mx-auto p-6 bg-gray-800 border border-gray-700 rounded-lg shadow-md mt-10 flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-orange-700">{item.nombre}</h2>
      <p className="text-gray-300">Precio: €{item.precio}</p>
      <p className="text-gray-400">Categoría: {item.categoria}</p>

      <ItemCount product={item} stock={10} initial={1} />
    </div>
  );
}
