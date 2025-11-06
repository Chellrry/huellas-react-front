import React from "react";
import "../assets/style.css";

function Servicios() {
  return (
    <main className="servicios-page">
      {/* Encabezado */}
      <section className="hero-franja">
        <h1>Microchipado</h1>
      </section>

      {/* Descripción corta */}
      <section className="intro-servicios">
        <p>Nuestros peluditos con microchip.</p>
      </section>

      {/* Galería de mascotas */}
      <section className="grid-microchip">
        <article className="card-microchip">
          <img src="/imgs-rsc/tony.png" alt="Tony" className="foto-pet" />
          <h3>Tony</h3>
          <p>Macho, 3 años, grande.</p>
        </article>

        <article className="card-microchip">
          <img src="/imgs-rsc/myke.png" alt="Myke" className="foto-pet" />
          <h3>Myke</h3>
          <p>Macho, 1 año, pequeño.</p>
        </article>

        <article className="card-microchip">
          <img src="/imgs-rsc/bruno.png" alt="Brunno" className="foto-pet" />
          <h3>Brunno</h3>
          <p>Macho, 4 años, grande.</p>
        </article>

        <article className="card-microchip">
          <img src="/imgs-rsc/nara.png" alt="Nara" className="foto-pet" />
          <h3>Nara</h3>
          <p>Hembra, 1 año, pequeña.</p>
        </article>

        <article className="card-microchip">
          <img src="/imgs-rsc/kiki.png" alt="Kiki" className="foto-pet" />
          <h3>Kiki</h3>
          <p>Hembra, 2 años, pequeña.</p>
        </article>

        <article className="card-microchip">
          <img src="/imgs-rsc/lila.png" alt="Lila" className="foto-pet" />
          <h3>Lila</h3>
          <p>Hembra, 3 años, mediana.</p>
        </article>
      </section>

      {/* Texto explicativo y botón */}
      <section className="microchip-info">
        <div className="microchip-text">
          <p>
            El microchip en animales domésticos es un pequeño dispositivo electrónico,
            del tamaño de un grano de arroz, que se implanta bajo la piel del animal.
            Contiene un código único de 15 dígitos que identifica al animal y, al ser
            escaneado, permite recuperar los datos de su propietario. Este sistema de
            identificación es utilizado para facilitar la recuperación de mascotas
            extraviadas o perdidas.
          </p>
        </div>

        <div className="microchip-extra">
          <p>Recibe información veterinaria sobre nuestro servicio.</p>
          <button className="btn-mas-info">Más información.</button>
        </div>
      </section>
    </main>
  );
}

export default Servicios;
