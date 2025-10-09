import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../utils/firebase.js";
import Item from "../components/Item.jsx"; 
import { useParams } from "react-router-dom";

export default function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const { categoryId } = useParams(); 

  useEffect(() => {
    const getProducts = async () => {
      const colRef = collection(db, "productos");
      let q = colRef;
      if (categoryId) {
        q = query(colRef, where("categoria", "==", categoryId));
      }

      const snapshot = await getDocs(q);
      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setProductos(items);
    };
    getProducts();
  }, [categoryId]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {productos.map((prod) => (
        <Item key={prod.id} producto={prod} /> 
      ))}
    </div>
  );
}
