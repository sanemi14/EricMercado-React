import CartWidget from "./CartWidget";

export default function NavBar() {
  return (
    <nav className="bg-gray-900 text-orange-600 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="text-2xl font-extrabold tracking-wide cursor-pointer">
          TABERNA DE MOE´S
        </div>
        <ul className="flex gap-8 text-lg font-medium">
          <li><a href="#" className="hover:text-orange-400 transition">Cervezas</a></li>
          <li><a href="#" className="hover:text-orange-400 transition">Bebidas sin Alcohol</a></li>
          <li><a href="#" className="hover:text-orange-400 transition">Snacks</a></li>
        </ul>
        <CartWidget />
      </div>
    </nav>
  );
}
