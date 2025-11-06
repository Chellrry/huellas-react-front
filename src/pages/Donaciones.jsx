import React from "react";
import "../assets/style.css";

function Donaciones() {
  return (
    <main>
      {/* Encabezado tipo franja azul */}
      <section className="hero-franja">
        <h1>Donaciones</h1>
      </section>

      {/* Contenido principal */}
      <section className="donaciones-container">
        <div className="intro">
          <h3 className="donaciones-subtitulo">Donaciones monetarias</h3>
          <p>
            Si desea realizar una donación monetaria, puede hacerlo por los siguientes medios:
          </p>
          <p className="texto-sub">Transferencia o consignación:</p>
        </div>

        <div className="banco-section">
          <img src="/imgs-rsc/Logo_Bancolombia2.png" alt="Bancolombia" className="logo-banco" />
          <p>
            Cuenta de ahorros Bancolombia <br />
            Fundación Huellitas Felices: <b>854-000942-21</b> <br />
            NIT: 604.030.224-1
          </p>
        </div>

        <hr className="separador" />

        <div className="nequi-section">
          <img src="/imgs-rsc/Nequi-Logo.png" alt="Nequi" className="logo-nequi" />
          <p>En Nequi con código QR:</p>
          <img src="/imgs-rsc/qr-nequi.png" alt="Código QR Nequi" className="qr-nequi" />
        </div>

        <hr className="separador" />

        <div className="intro">
          <h3 className="donaciones-subtitulo">Donaciones de insumos</h3>
          <p>
            Si desea realizar una donación de insumos (comida para animales, camas, elementos de aseo,
            medicina, cobijas, etc). <br />
            Por favor, póngase en contacto con nosotros.
          </p>
          <button className="btn-contacto">Contáctenos</button>
        </div>
      </section>
    </main>
  );
}

export default Donaciones;
