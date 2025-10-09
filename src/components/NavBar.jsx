import { Link, NavLink } from "react-router-dom";
import CartWidget from "../utils/CartWidget";

export default function NavBar() {
  const categorias = [
    "Cervezas",
    "Licores",
    "Bebidas Blancas",
    "Bebidas sin Alcohol",
    "Snacks",
    "Merch",
  ];

  return (
    <nav className="bg-gray-900 text-orange-700 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="text-2xl font-extrabold tracking-wide cursor-pointer">
          <Link to="/">TABERNA DE MOE´S</Link>
        </div>

        <ul className="flex gap-8 text-lg font-medium">
          {categorias.map((cat) => (
            <li key={cat}>
              <NavLink
                to={`/category/${cat}`}
                className={({ isActive }) =>
                  isActive
                    ? "text-orange-500 font-semibold"
                    : "hover:text-orange-500 transition"
                }
              >
                {cat}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/cart">
          <CartWidget />
        </Link>
      </div>
    </nav>
  );
}
