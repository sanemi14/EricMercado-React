import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import ItemListContainer from "./containers/ItemListContainer";
import ItemDetailContainer from "./containers/ItemDetailContainer";
import Cart from "./components/Cart";

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-gray-900 min-h-screen text-yellow-300">
        <Navbar />

        <div className="fixed top-0 right-0 p-4 z-50">
          <Cart />
        </div>

        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/category/:categoryId" element={<ItemListContainer />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
