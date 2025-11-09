import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  // Estado para saber si el menú está abierto o cerrado
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Función para alternar el menú
  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  // Cerrar el menú al hacer clic en un enlace
  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  return (
    <header>
      <h1>Animales con amor</h1>
      <h2>
        <Link to="/" className="logo">
          <img src="/imgs-rsc/huellaog.png" alt="huellita" />
        </Link>

        <button
          className="menu-toggle"
          aria-label="Abrir menú"
          onClick={toggleMenu}
        >
          &#9776;
        </button>

        {/* Menú responsive controlado con estado */}
        <nav className={`navbar ${menuAbierto ? "active" : ""}`}>
          <Link to="/conocenos" onClick={cerrarMenu}>
            Conócenos
          </Link>
          <Link to="/adopta" onClick={cerrarMenu}>
            Adopta
          </Link>
          <Link to="/voluntariado" onClick={cerrarMenu}>
            Voluntariado
          </Link>
          <Link to="/servicios" onClick={cerrarMenu}>
            Servicios
          </Link>
          <Link to="/eventos" onClick={cerrarMenu}>
            Eventos
          </Link>
          <Link className="btn-1" to="/donaciones" onClick={cerrarMenu}>
            Donaciones
          </Link>
        </nav>
      </h2>
    </header>
  );
}

export default Header;
