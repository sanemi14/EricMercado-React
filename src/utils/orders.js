import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export const createOrder = async (buyer, cart) => {
  const order = {
    buyer,
    items: cart.map(i => ({ id: i.id, nombre: i.nombre, precio: i.precio, quantity: i.quantity })),
    total: cart.reduce((acc, i) => acc + i.precio * i.quantity, 0),
    date: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, "orders"), order);
  return docRef.id;
};
