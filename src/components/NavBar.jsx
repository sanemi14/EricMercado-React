import { Link } from "react-router-dom";
import CartWidget from "../utils/CartWidget";

export default function NavBar() {
  return (
    <nav className="bg-gray-900 text-orange-600 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="text-2xl font-extrabold tracking-wide cursor-pointer">
          <Link to="/">TABERNA DE MOE´S</Link>
        </div>
        <ul className="flex gap-8 text-lg font-medium">
          <li>
            <Link to="/category/Cervezas" className="hover:text-orange-400 transition">
              Cervezas
            </Link>
          </li>
          <li>
            <Link to="/category/Licores" className="hover:text-orange-400 transition">
              Licores
            </Link>
          </li>
          <li>
            <Link to="/category/Bebidas Blancas" className="hover:text-orange-400 transition">
              Bebidas Blancas
            </Link>
          </li>
          <li>
            <Link to="/category/Bebidas sin Alcohol" className="hover:text-orange-400 transition">
              Bebidas sin Alcohol
            </Link>
          </li>
          <li>
            <Link to="/category/Merch" className="hover:text-orange-400 transition">
              Merch
            </Link>
          </li>
          <li>
            <Link to="/category/Snacks" className="hover:text-orange-400 transition">
              Snacks
            </Link>
          </li>
        </ul>
        <CartWidget />
      </div>
    </nav>
  );
}
