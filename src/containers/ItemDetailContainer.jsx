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
        const prod = productos.find((p) => p.id === id);
        resolve(prod);
      }, 500);
    });

    getProduct.then((res) => setItem(res));
  }, [id]);

  if (!item) return <p className="text-center mt-10 text-lg">Cargando producto...</p>;

  return (
    <div className="max-w-md mx-auto p-6 border rounded-lg shadow-md mt-10 flex flex-col gap-4">
      <h2 className="text-2xl font-bold">{item.nombre}</h2>
      <p className="text-gray-700">Precio: €{item.precio}</p>
      <p className="text-gray-500">Categoría: {item.categoria}</p>

      {/* ItemCount funcional */}
      <ItemCount product={item} stock={10} initial={1} />
    </div>
  );
}
