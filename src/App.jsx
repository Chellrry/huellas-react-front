import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Conocenos from "./pages/Conocenos";
import Donaciones from "./pages/Donaciones";
import Voluntariado from "./pages/Voluntariado";
import Servicios from "./pages/Servicios";
import Adopta from "./pages/Adopta";
import Eventos from "./pages/Eventos";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/conocenos" element={<Conocenos />} />
        <Route path="/donaciones" element={<Donaciones />} />
        <Route path="/voluntariado" element={<Voluntariado />} />
        <Route path="/adopta" element={<Adopta />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/eventos" element={<Eventos />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
