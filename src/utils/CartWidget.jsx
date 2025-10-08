import { useContext } from "react";
import { CartContext } from "../utils/CartContext";

export default function CartWidget() {
  const { totalItems } = useContext(CartContext);

  return (
    <div className="relative text-3xl cursor-pointer hover:text-orange-500 transition-colors">
      <span>🛒</span>
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-3 bg-red-600 text-white rounded-full px-3 py-1 text-sm font-bold shadow-lg">
          {totalItems}
        </span>
      )}
    </div>
  );
}
