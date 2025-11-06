import React from "react";
import { Link } from "react-router-dom";


function Home() {
  return (
    <>
      <section className="paginageneral" id="paginageneral">
        <div className="content">
          <h3>Huellitas Felices</h3>
          <span>El arte de amar y cuidar a nuestros peludos.</span>
        </div>
      </section>

      <h4>Ayúdanos</h4>
      <div className="contenedor">
        <Link to="/adopta">
          <img className="imagn-1" src="/imgs-rsc/adoptando.png" alt="Adopta" />
        </Link>

        <Link to="/donaciones">
          <img className="imagn-2" src="/imgs-rsc/donando.png" alt="Donaciones" />
        </Link>

        <Link to="/voluntariado">
          <img className="imagn-3" src="/imgs-rsc/voluntariado.png" alt="Voluntariado" />
        </Link>
      </div>


      <h5 className="titulo-video">Video informativo</h5>
      <div className="video-info">
        <video width="350" controls>
          <source src="/imgs-rsc/tu-video.mp4" type="video/mp4" />
          Tu navegador no soporta el video.
        </video>
        <div className="video-texto">
          Nos dedicamos a rescatar y brindar protección a perros y gatos que han sido
          abandonados o maltratados. Les proporcionamos cuidado, atención veterinaria
          y un refugio cálido, con la finalidad de que puedan recuperarse y encontrar
          un hogar lleno de cariño.
        </div>
      </div>

      {/* Redes sociales */}
      <div className="redes-sociales">
        <a
          href="https://www.facebook.com/tu-pagina"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/imgs-rsc/fblogo.png"
            alt="Facebook"
            className="icono-redes"
          />
        </a>
      </div>
    </>
  );
}

export default Home;
