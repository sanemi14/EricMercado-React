import { Link } from "react-router-dom";

export default function Item({ id, nombre, precio, categoria }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold">{nombre}</h3>
        <p className="text-gray-300">Precio: €{precio}</p>
        <p className="text-gray-400 text-sm">{categoria}</p>
      </div>
      <Link
        to={`/item/${id}`}
        className="mt-4 bg-orange-800 text-white py-2 px-4 rounded hover:bg-orange-700 text-center"
      >
        Ver detalle
      </Link>
    </div>
  );
}
