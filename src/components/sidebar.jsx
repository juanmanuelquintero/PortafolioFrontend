import React, { useState } from "react";
import "../index.css";
function SideBar({ activeId }) {
  const [Activate, setActivate] = useState(1);

  const likedink = () => {
    window.open("https://www.linkedin.com/in/juan-quintero-14083539b/");
  };

  const github = () => {
    window.open("https://github.com/juanmanuelquintero");
  };

  const CORREO_DESTINO = "juanmanuelquinterol013@gmail.com";
  const asunto = "Laborar";
  const cuerpo = "Quiero consultar mas informacion";

  const enviarCorreo = () => {
    const asuntoCodificado = encodeURIComponent(
      asunto.trim() || "Consulta desde mi web"
    );
    const cuerpoCodificado = encodeURIComponent(cuerpo);
    const urlMailto = `mailto:${CORREO_DESTINO}?subject=${asuntoCodificado}&body=${cuerpoCodificado}`;
    window.location.href = urlMailto;
  };

  const mensaje = "Hola, quiero mas informacion";

  const NUMERO_DESTINO = "573148756304";

  const enviarMensaje = () => {
    const mensajeCodificado = encodeURIComponent(mensaje);
    const urlWhatsApp = `https://wa.me/${NUMERO_DESTINO}?text=${mensajeCodificado}`;
    window.open(urlWhatsApp, "_blank");
  };
  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="/juan.png" alt="Foto de perfil" />
        <div className="name">juan quintero</div>
      </div>
      <nav className="nav">
        <a
          href="#perfil"
          className={Activate === 1 ? "active" : ""}
          onClick={() => setActivate(1)}
        >
          Perfil
        </a>
        <a
          href="#habilidades"
          className={Activate === 2 ? "active" : ""}
          onClick={() => setActivate(2)}
        >
          Habilidades
        </a>
        <a
          href="#proyectos"
          className={Activate === 3 ? "active" : ""}
          onClick={() => setActivate(3)}
        >
          Proyectos
        </a>
        <a
          href="#experiencia"
          className={Activate === 4 ? "active" : ""}
          onClick={() => setActivate(4)}
        >
          Experiencia
        </a>
        <a
          href="#educacion"
          className={Activate === 5 ? "active" : ""}
          onClick={() => setActivate(5)}
        >
          Educación
        </a>
        <a
          href="#extras"
          className={Activate === 6 ? "active" : ""}
          onClick={() => setActivate(6)}
        >
          Reseñas
        </a>
      </nav>
      <div className="contact">
        <a onClick={enviarCorreo}>juanmanuelquinterol013@gmail.com</a>
        <a onClick={likedink}>LinkedIn</a>
        <a onClick={github}>GitHub</a>
        <a onClick={() => enviarMensaje()}>Contactame</a>
      </div>
    </aside>
  );
}

export default SideBar;
