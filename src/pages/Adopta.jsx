import React, { useEffect, useState } from "react";
import "../assets/style.css";

function Adopta() {
  const [animales, setAnimales] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8086/api/animales")
      .then((res) => res.json())
      .then((data) => setAnimales(data))
      .catch((err) => console.error("Error cargando animales:", err));
  }, []);

  return (
    <main className="adopta-page">
      {/* Header */}
      <section className="hero-franja">
        <h1>Adopta</h1>
      </section>

      {/* Subtítulo */}
      <section className="intro-servicios">
        <p>Conoce a nuestros peluditos en busca de un hogar.</p>
      </section>

      {/* Grid de animales */}
      <section className="grid-microchip">
        {animales.length > 0 ? (
          animales.map((animal) => (
          <article key={animal.id} className="card-microchip">
            <img src={animal.url_foto} alt={animal.nombre} className="foto-pet" />
             <h3>{animal.nombre}</h3>
        <p>
          {animal.sexo}, {animal.edad}.
          </p>
          <p className="estado">{animal.estado}, {animal.tamanio.toLowerCase()}.
          </p>
          </article>
          ))
        ) : (
        <p>Cargando animales...</p>
        )}
        </section>

      {/* Texto explicativo */}
      <section className="microchip-info">
        <div className="microchip-text">
          <p>
            En nuestra fundación, cada peludito espera por un hogar lleno de amor.
            Si estás listo para abrir tu corazón, adopta y cambia una vida hoy.
          </p>
        </div>

        <div className="microchip-extra">
          <p>¿Quieres conocer más sobre el proceso de adopción?</p>
          <button className="btn-mas-info">Más información</button>
        </div>
      </section>
    </main>
  );
}

export default Adopta;
