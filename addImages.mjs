import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, updateDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBDwjxiM2rdC0OWLFkQ9Fh0I5BzA39P5Hw",
  authDomain: "coder-house-ecommerce-7b581.firebaseapp.com",
  projectId: "coder-house-ecommerce-7b581",
  storageBucket: "coder-house-ecommerce-7b581.appspot.com",
  messagingSenderId: "345271439061",
  appId: "1:345271439061:web:e22b389ac3900acd75dc5c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const productosConImagen = [
  { nombre: "Corona", imagen: "/assets/corona.jpg" },
  { nombre: "Heineken", imagen: "/assets/heineken.jpg" },
  { nombre: "Stella Artois", imagen: "/assets/stella-artois.jpg" },
  { nombre: "Budweiser", imagen: "/assets/budweiser.jpg" },
  { nombre: "Guinness", imagen: "/assets/guinness.jpg" },
  { nombre: "Paulaner", imagen: "/assets/paulaner.jpg" },
  { nombre: "Quilmes", imagen: "/assets/quilmes.jpg" },
  { nombre: "Amstel", imagen: "/assets/amstel.jpg" },
  { nombre: "Modelo Especial", imagen: "/assets/modelo-especial.jpg" },
  { nombre: "Baileys", imagen: "/assets/baileys.jpg" },
  { nombre: "Jägermeister", imagen: "/assets/jagermeister.jpg" },
  { nombre: "Disaronno Amaretto", imagen: "/assets/disaronno-amaretto.jpg" },
  { nombre: "Frangelico", imagen: "/assets/frangelico.jpg" },
  { nombre: "Kahlúa", imagen: "/assets/kahlua.jpg" },
  { nombre: "Sambuca Molinari", imagen: "/assets/sambuca-molinari.jpg" },
  { nombre: "Licor 43", imagen: "/assets/licor-43.jpg" },
  { nombre: "Cointreau", imagen: "/assets/cointreau.jpg" },
  { nombre: "Grand Marnier", imagen: "/assets/grand-marnier.jpg" },
  { nombre: "Absolut Vodka", imagen: "/assets/absolut-vodka.jpg" },
  { nombre: "Smirnoff Vodka", imagen: "/assets/smirnoff-vodka.jpg" },
  { nombre: "Belvedere Vodka", imagen: "/assets/belvedere-vodka.jpg" },
  { nombre: "Grey Goose Vodka", imagen: "/assets/grey-goose-vodka.jpg" },
  { nombre: "Bacardi Blanco", imagen: "/assets/bacardi-blanco.jpg" },
  { nombre: "Malibú", imagen: "/assets/malibu.jpg" },
  { nombre: "Havana Club 3 Años", imagen: "/assets/havana-club-3.jpg" },
  { nombre: "Ron Matusalem Platino", imagen: "/assets/ron-matusalem-platino.jpg" },
  { nombre: "Ginebra Beefeater", imagen: "/assets/ginebra-beefeater.jpg" },
  { nombre: "Coca-Cola", imagen: "/assets/coca-cola.jpg" },
  { nombre: "Coca-Cola Zero", imagen: "/assets/coca-cola-zero.jpg" },
  { nombre: "Sprite", imagen: "/assets/sprite.jpg" },
  { nombre: "Fanta", imagen: "/assets/fanta.jpg" },
  { nombre: "Agua mineral", imagen: "/assets/agua-mineral.jpg" },
  { nombre: "Agua con gas", imagen: "/assets/agua-gas.jpg" },
  { nombre: "Tónica Schweppes", imagen: "/assets/tonica-schweppes.jpg" },
  { nombre: "Red Bull", imagen: "/assets/red-bull.jpg" },
  { nombre: "Jugo de naranja natural", imagen: "/assets/jugo-naranja.jpg" },
  { nombre: "Maní salado", imagen: "/assets/mani-salado.jpg" },
  { nombre: "Papas fritas clásicas", imagen: "/assets/papas-fritas.jpg" },
  { nombre: "Nachos con queso", imagen: "/assets/nachos.jpg" },
  { nombre: "Aceitunas", imagen: "/assets/aceitunas.jpg" },
  { nombre: "Mix de frutos secos", imagen: "/assets/mix-frutos.jpg" },
  { nombre: "Palomitas de maíz", imagen: "/assets/palomitas.jpg" },
  { nombre: "Chips de yuca", imagen: "/assets/chips-yuca.jpg" },
  { nombre: "Anacardos tostados", imagen: "/assets/anacardos.jpg" },
  { nombre: "Queso en cubos", imagen: "/assets/queso.jpg" },
  { nombre: "Camiseta del bar", imagen: "/assets/camiseta-bar.jpg" },
  { nombre: "Gorra con logo", imagen: "/assets/gorra.jpg" },
  { nombre: "Vaso de cerveza personalizado", imagen: "/assets/vaso-cerveza.jpg" },
  { nombre: "Llavero con logo", imagen: "/assets/llavero-logo.jpg" },
  { nombre: "Sudadera con capucha", imagen: "/assets/sudadera.jpg" },
  { nombre: "Abridor de botellas", imagen: "/assets/abridor.jpg" },
  { nombre: "Sticker pack", imagen: "/assets/sticker-pack.jpg" },
  { nombre: "Shot glass", imagen: "/assets/shot-glass.jpg" },
  { nombre: "Bolsa tote bag", imagen: "/assets/totebag.jpg" },
];

async function actualizarImagenes() {
  const productosRef = collection(db, "productos");
  const querySnapshot = await getDocs(productosRef);

  const mapaProductos = {};
  productosConImagen.forEach((p) => {
    mapaProductos[p.nombre.toLowerCase()] = p.imagen;
  });

  querySnapshot.forEach(async (docSnap) => {
    const data = docSnap.data();
    const nombreDoc = data.nombre?.toLowerCase();
    if (nombreDoc && mapaProductos[nombreDoc]) {
      try {
        await updateDoc(docSnap.ref, { imagen: mapaProductos[nombreDoc] });
        console.log(`Imagen actualizada para: ${data.nombre}`);
      } catch (error) {
        console.error(`Error actualizando ${data.nombre}:`, error);
      }
    } else {
      console.warn(`No hay imagen para: ${data.nombre}`);
    }
  });
}

actualizarImagenes();
