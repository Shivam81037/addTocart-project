import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Productmain from "./components/Productmain";
import Cart from "./components/Cart";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Productmain />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
