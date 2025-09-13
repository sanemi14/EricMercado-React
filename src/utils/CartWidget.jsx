import { useEffect, useState } from "react";

export default function CartWidget() {
  const [cartCount, setCartCount] = useState(0);
  const [animate, setAnimate] = useState(false);

  const updateCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const total = cart.reduce((acc, item) => acc + item.quantity, 0);

    if (total !== cartCount) {
      setAnimate(true);
      setTimeout(() => setAnimate(false), 300); 
    }

    setCartCount(total);
  };

  useEffect(() => {
    updateCount();
    window.addEventListener("storage", updateCount);
    return () => window.removeEventListener("storage", updateCount);
  }, []);

  return (
    <div className="relative text-3xl cursor-pointer hover:text-orange-500 transition-colors">
      <span className={`inline-block ${animate ? "animate-bounce" : ""}`}>🛒</span>

      {cartCount > 0 && (
        <span className="absolute -top-2 -right-3 bg-red-600 text-white rounded-full px-3 py-1 text-sm font-bold shadow-lg">
          {cartCount}
        </span>
      )}
    </div>
  );
}

