import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />
      <ItemListContainer greeting="Bienvenidos a la Taberda de MOE.
      
      Bueno, podria haber sido una situacion realmente fea, pero logre dispararle en la columna vertebral... Si, supongo que el proximo lugar que robe tendra que tener una rampa." />
    </div>
  );
}
