import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import productos from "../data/products";
import ItemList from "../components/ItemList";

const slugify = (text) => text.toLowerCase().replace(/\s+/g, "-");

export default function ItemListContainer() {
  const [items, setItems] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    const getProducts = new Promise((resolve) => {
      setTimeout(() => {
        if (categoryId) {
          const filtered = productos.filter(
            (p) => slugify(p.categoria) === categoryId
          );
          resolve(filtered);
        } else {
          resolve(productos);
        }
      }, 500);
    });

    getProducts.then((res) => setItems(res));
  }, [categoryId]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      {items.length === 0 ? (
        <p className="text-center mt-10 text-lg text-orange-700">Cargando productos...</p>
      ) : (
        <ItemList items={items} />
      )}
    </div>
  );
}
