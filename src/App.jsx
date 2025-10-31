import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import Conocenos from "./pages/Conocenos.jsx";
import Adopta from "./pages/Adopta.jsx";
import Servicios from "./pages/Servicios.jsx";
import Donaciones from "./pages/Donaciones.jsx";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/conocenos" element={<Conocenos />} />
        <Route path="/adopta" element={<Adopta />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/donaciones" element={<Donaciones />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
