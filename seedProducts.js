import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBDwjxiM2rdC0OWLFkQ9Fh0I5BzA39P5Hw",
  authDomain: "coder-house-ecommerce-7b581.firebaseapp.com",
  projectId: "coder-house-ecommerce-7b581",
  storageBucket: "coder-house-ecommerce-7b581.firebasestorage.app",
  messagingSenderId: "345271439061",
  appId: "1:345271439061:web:e22b389ac3900acd75dc5c",
  measurementId: "G-3KT8E3JN10"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const productos = [
  { nombre: "Corona", precio: 3.5, categoria: "Cervezas" },
  { nombre: "Heineken", precio: 4.0, categoria: "Cervezas" },
  { nombre: "Stella Artois", precio: 4.2, categoria: "Cervezas" },
  { nombre: "Budweiser", precio: 3.8, categoria: "Cervezas" },
  { nombre: "Guinness", precio: 5.0, categoria: "Cervezas" },
  { nombre: "Paulaner", precio: 5.5, categoria: "Cervezas" },
  { nombre: "Quilmes", precio: 3.2, categoria: "Cervezas" },
  { nombre: "Amstel", precio: 3.7, categoria: "Cervezas" },
  { nombre: "Modelo Especial", precio: 4.3, categoria: "Cervezas" },
  { nombre: "Baileys", precio: 6.0, categoria: "Licores" },
  { nombre: "Jägermeister", precio: 6.5, categoria: "Licores" },
  { nombre: "Disaronno Amaretto", precio: 6.8, categoria: "Licores" },
  { nombre: "Frangelico", precio: 6.4, categoria: "Licores" },
  { nombre: "Kahlúa", precio: 6.0, categoria: "Licores" },
  { nombre: "Sambuca Molinari", precio: 6.7, categoria: "Licores" },
  { nombre: "Licor 43", precio: 6.2, categoria: "Licores" },
  { nombre: "Cointreau", precio: 7.0, categoria: "Licores" },
  { nombre: "Grand Marnier", precio: 7.2, categoria: "Licores" },
  { nombre: "Absolut Vodka", precio: 7.0, categoria: "Bebidas Blancas" },
  { nombre: "Smirnoff Vodka", precio: 6.5, categoria: "Bebidas Blancas" },
  { nombre: "Belvedere Vodka", precio: 9.0, categoria: "Bebidas Blancas" },
  { nombre: "Grey Goose Vodka", precio: 9.5, categoria: "Bebidas Blancas" },
  { nombre: "Bacardi Blanco", precio: 6.8, categoria: "Bebidas Blancas" },
  { nombre: "Malibú", precio: 6.2, categoria: "Bebidas Blancas" },
  { nombre: "Havana Club 3 Años", precio: 7.2, categoria: "Bebidas Blancas" },
  { nombre: "Ron Matusalem Platino", precio: 7.5, categoria: "Bebidas Blancas" },
  { nombre: "Ginebra Beefeater", precio: 7.0, categoria: "Bebidas Blancas" },
  { nombre: "Coca-Cola", precio: 2.0, categoria: "Bebidas sin Alcohol" },
  { nombre: "Coca-Cola Zero", precio: 2.0, categoria: "Bebidas sin Alcohol" },
  { nombre: "Sprite", precio: 2.0, categoria: "Bebidas sin Alcohol" },
  { nombre: "Fanta", precio: 2.0, categoria: "Bebidas sin Alcohol" },
  { nombre: "Agua mineral", precio: 1.5, categoria: "Bebidas sin Alcohol" },
  { nombre: "Agua con gas", precio: 1.8, categoria: "Bebidas sin Alcohol" },
  { nombre: "Tónica Schweppes", precio: 2.2, categoria: "Bebidas sin Alcohol" },
  { nombre: "Red Bull", precio: 3.5, categoria: "Bebidas sin Alcohol" },
  { nombre: "Jugo de naranja natural", precio: 3.0, categoria: "Bebidas sin Alcohol" },
  { nombre: "Maní salado", precio: 2.5, categoria: "Snacks" },
  { nombre: "Papas fritas clásicas", precio: 2.8, categoria: "Snacks" },
  { nombre: "Nachos con queso", precio: 4.0, categoria: "Snacks" },
  { nombre: "Aceitunas", precio: 3.0, categoria: "Snacks" },
  { nombre: "Mix de frutos secos", precio: 3.8, categoria: "Snacks" },
  { nombre: "Palomitas de maíz", precio: 2.5, categoria: "Snacks" },
  { nombre: "Chips de yuca", precio: 3.2, categoria: "Snacks" },
  { nombre: "Anacardos tostados", precio: 4.2, categoria: "Snacks" },
  { nombre: "Queso en cubos", precio: 3.5, categoria: "Snacks" },
  { nombre: "Camiseta del bar", precio: 15.0, categoria: "Merch" },
  { nombre: "Gorra con logo", precio: 12.0, categoria: "Merch" },
  { nombre: "Vaso de cerveza personalizado", precio: 8.0, categoria: "Merch" },
  { nombre: "Llavero con logo", precio: 4.0, categoria: "Merch" },
  { nombre: "Sudadera con capucha", precio: 25.0, categoria: "Merch" },
  { nombre: "Abridor de botellas", precio: 5.0, categoria: "Merch" },
  { nombre: "Sticker pack", precio: 3.0, categoria: "Merch" },
  { nombre: "Shot glass", precio: 6.0, categoria: "Merch" },
  { nombre: "Bolsa tote bag", precio: 10.0, categoria: "Merch" }
];

async function seedProducts() {
  try {
    const productosRef = collection(db, "productos");

    for (const producto of productos) {
      await addDoc(productosRef, producto);
      console.log(`✅ Producto agregado: ${producto.nombre}`);
    }

    console.log("🔥 Todos los productos se cargaron correctamente.");
  } catch (error) {
    console.error("❌ Error al cargar los productos:", error);
  }
}

seedProducts();