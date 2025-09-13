import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import ItemList from "../components/ItemList";

export default function ItemListContainer() {
  const [items, setItems] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    const getProducts = new Promise((resolve) => {
      setTimeout(() => {
        if (categoryId) {
          resolve(products.filter((p) => p.categoria === categoryId));
        } else {
          resolve(products);
        }
      }, 1000);
    });

    getProducts.then((res) => setItems(res));
  }, [categoryId]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        {categoryId ? `Categoría: ${categoryId}` : "Todos los productos"}
      </h2>
      <ItemList items={items} />
    </div>
  );
}
