import { Link } from "react-router-dom";

export default function Item({ producto }) {
  return (
    <div className="bg-gray-700 p-4 rounded shadow">
      <img src={producto.imagen} alt={producto.nombre} className="mb-2 w-full h-48 object-cover rounded" />
      <h3 className="font-bold">{producto.nombre}</h3>
      <p>{producto.precio} €</p>
      <Link
        to={`/item/${producto.id}`}
        className="mt-2 inline-block bg-yellow-300 text-gray-900 px-2 py-1 rounded"
      >
        Ver detalle
      </Link>
    </div>
  );
}
