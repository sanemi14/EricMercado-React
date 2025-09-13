import { Link } from "react-router-dom";

export default function Item({ id, nombre, precio, categoria }) {
  return (
    <div className="border rounded p-4 shadow-md flex flex-col justify-between">
      <h3 className="text-xl font-bold mb-2">{nombre}</h3>
      <p className="text-gray-700 mb-2">Precio: €{precio}</p>
      <p className="text-gray-500 mb-2">Categoría: {categoria}</p>
      <Link
        to={`/item/${id}`}
        className="mt-auto text-center px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-500"
      >
        Ver detalle
      </Link>
    </div>
  );
}
