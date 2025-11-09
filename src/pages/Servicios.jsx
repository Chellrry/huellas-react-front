import React, { useState, useEffect } from "react";
import "../assets/style.css";

function Servicios() {
  const [animales, setAnimales] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8086/api/microchipados") 
      .then((res) => res.json())
      .then((data) => setAnimales(data))
      .catch((err) => console.error("Error al cargar los animales:", err));
  }, []);

  return (
    <main className="servicios-page">
      {/* Header */}
      <section className="hero-franja">
        <h1>Microchipado</h1>
      </section>

      {/* Descripción */}
      <section className="intro-servicios">
        <p>Nuestros peluditos con microchip.</p>
      </section>

      {/* Galería de animales */}
      <section className="grid-microchip">
        {animales.length > 0 ? (
          animales.map((a) => (
            <article key={a.id} className="card-microchip">
              <img src={a.fotoUrl} alt={a.nombre} className="foto-pet" />
              <h3>{a.nombre}</h3>
              <p>
                {a.genero}, {a.edad}, {a.tamanio.toLowerCase()}.
              </p>
            </article>
          ))
        ) : (
          <p>Cargando animales...</p>
        )}
      </section>

      {/* Texto inferior */}
      <section className="microchip-info">
        <div className="microchip-text">
          <p>
            El microchip en animales domésticos es un pequeño dispositivo
            electrónico, del tamaño de un grano de arroz, que se implanta bajo la
            piel del animal. Contiene un código único de 15 dígitos que identifica al
            animal y permite recuperar los datos de su propietario.
          </p>
        </div>

        <div className="microchip-extra">
          <p>Recibe información veterinaria sobre nuestro servicio.</p>
          <button className="btn-mas-info">Más información</button>
        </div>
      </section>
    </main>
  );
}

export default Servicios;
