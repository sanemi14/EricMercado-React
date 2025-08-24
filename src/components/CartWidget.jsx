import { ShoppingCart } from "lucide-react";

export default function CartWidget() {
  return (
    <div className="relative cursor-pointer">
      <ShoppingCart size={28} className="text-orange-600" />
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
        7
      </span>
    </div>
  );
}
