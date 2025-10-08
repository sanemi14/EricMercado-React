import { Link } from "react-router-dom";
import CartWidget from "../utils/CartWidget";

export default function NavBar() {
  return (
    <nav className="bg-gray-900 text-orange-700 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="text-2xl font-extrabold tracking-wide cursor-pointer">
          <Link to="/">TABERNA DE MOE´S</Link>
        </div>
        <ul className="flex gap-8 text-lg font-medium">
          <li><Link to="/category/cervezas" className="hover:text-orange-500 transition">Cervezas</Link></li>
          <li><Link to="/category/licores" className="hover:text-orange-500 transition">Licores</Link></li>
          <li><Link to="/category/bebidas-blancas" className="hover:text-orange-500 transition">Bebidas Blancas</Link></li>
          <li><Link to="/category/bebidas-sin-alcohol" className="hover:text-orange-500 transition">Bebidas sin Alcohol</Link></li>
          <li><Link to="/category/snacks" className="hover:text-orange-500 transition">Snacks</Link></li>
          <li><Link to="/category/merch" className="hover:text-orange-500 transition">Merch</Link></li>
        </ul>
        <Link to="/cart">
          <CartWidget />
        </Link>
      </div>
    </nav>
  );
}
