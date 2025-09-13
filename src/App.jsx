import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import ItemListContainer from "./containers/ItemListContainer";
import ItemDetailContainer from "./containers/ItemDetailContainer";

export default function App() {
  return (
    <div className="bg-gray-900 min-h-screen text-yellow-300">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/category/:categoryId" element={<ItemListContainer />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="*" element={<h1 className="text-center mt-10 text-3xl">404 - Página no encontrada</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
