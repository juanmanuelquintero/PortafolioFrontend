import { useEffect, useState } from "react";
import SideBar from "../components/sidebar";
import Modal from "../components/modalImagenes";
import { Comentarios, HacerComentarios } from "../api/comentarios";
import Swal from "sweetalert2";

function PaginaP() {
  const [activeId, setActiveId] = useState("perfil");
  const [visible, setVisible] = useState(false);
  const [verModal, setVerModal] = useState(false);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [ids, setIds] = useState(0);
  const [liked, setLiked] = useState("");
  const [listaDeComentarios, setListaDeComentarios] = useState([]);
  const fechaActual = new Date();
  const fechaFormateada = fechaActual.toISOString().split("T")[0];

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll(".section"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            setActiveId(id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth >= 910) {
        if (window.scrollY > 150) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hacerComentario = async (e) => {
    e.preventDefault();

    // Validación: calificación obligatoria
    if (!liked) {
      Swal.fire({
        icon: "info",
        text: "Por favor seleccione una calificación",
        timer: 3000,
      });
      return;
    }

    // Nombre opcional
    const nombreFinal = nombre.trim() === "" ? "Anónimo" : nombre.trim();
    const descripcionFinal = descripcion.trim(); // puede ir vacía

    try {
      const response = await HacerComentarios({
        calificacion: liked,
        nombre: nombreFinal,
        descripcion: descripcionFinal,
        fecha: String(fechaFormateada),
      });

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          text: "Su comentario se agregó con éxito. ¡Muchas gracias!",
          timer: 4000,
        });
        // Resetear formulario
        setNombre("");
        setDescripcion("");
        setLiked("");
        // Actualizar lista de comentarios
        CargarComentarios();
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        text: "Error en el servidor",
        timer: 4000,
      });
    }
  };

  const CargarComentarios = async () => {
    try {
      const response = await Comentarios();
      setListaDeComentarios(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    CargarComentarios();
  }, []);

  const AbrirModal = (id) => {
    setVerModal(true);
    setIds(id);
  };

  return (
    <div className="layout">
      <div className={`Portafolio-title ${visible ? "activate" : ""}`}>
        Portafolio
      </div>
      {verModal && <Modal id={ids} onClick={() => setVerModal(false)} />}
      <SideBar activeId={activeId} />
      <main className="content">
        <section id="perfil" className="section">
          <h2>Información personal</h2>
          <p>
            ¡Hola! Soy Juan Manuel Quintero, un desarrollador Fullstack de 20
            años apasionado por crear experiencias web intuitivas, rápidas y
            bien pensadas. Me encanta trabajar con React y Django, construir
            interfaces claras y desarrollar soluciones que realmente ayuden a
            las personas. Siempre estoy aprendiendo, mejorando y disfrutando
            cada proyecto que hago.
          </p>
        </section>

        <section id="habilidades" className="section">
          <h2>Habilidades / Tecnologías</h2>
          <div className="skills-grid">
            <div>
              <h3>Lenguajes</h3>
              <span className="badge">Python</span>
              <span className="badge">JavaScript</span>
              <span className="badge">SQL</span>
            </div>
            <div>
              <h3>Frontend</h3>
              <span className="badge">React</span>
              <span className="badge">HTML5</span>
              <span className="badge">CSS3</span>
              <span className="badge">Bootstrap</span>
            </div>
            <div>
              <h3>Backend</h3>
              <span className="badge">Django</span>
              <span className="badge">Node.js</span>
            </div>
            <div>
              <h3>Bases de datos</h3>
              <span className="badge">MySQL</span>
              <span className="badge">PostgreSQL</span>
            </div>
            <div>
              <h3>Herramientas</h3>
              <span className="badge">Git</span>
              <span className="badge">GitHub</span>
              <span className="badge">Docker</span>
              <span className="badge">VSCode</span>
            </div>
            <div>
              <h3>Otros</h3>
              <span className="badge">Testing</span>
              <span className="badge">APIs REST</span>
            </div>
          </div>
        </section>

        <section id="proyectos" className="section">
          <h2>Proyectos</h2>
          <div className="project-card">
            <h3>RIUCV</h3>
            <p>
              Sistema para gestionar la entradas y salidas de los estudiantes en
              Universidad del Valle.
            </p>
            <div className="badge">React</div>
            <div className="links">
              <a className="MostrarDemo" onClick={() => AbrirModal(1)}>
                Vistaso
                <div className="MostrarINF">
                  <span>Clickear para ver imagenes del proyecto</span>
                </div>
              </a>
            </div>
          </div>
          <div className="project-card">
            <h3>SRP</h3>
            <p>
              Sistema de gestion de estudiantes, profesores, materias, cursos,
              notas etc... para el instituto Rafael Pombo.
            </p>
            <div className="badge">Django</div>
            <div className="links">
              <a className="MostrarDemo" onClick={() => AbrirModal(2)}>
                Vistaso
                <div className="MostrarINF">
                  <span>Clickear para ver imagenes del proyecto</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        <section id="experiencia" className="section">
          <h2>Experiencia académica</h2>
          <div className="timeline">
            <div className="item">
              <strong>Sistema de Tienda Virtual — Proyecto final</strong>
              <div className="DESC">2024 - Desarrollo de software I</div>
              <div className="INF">
                Desarrollo completo de una tienda virtual con carrito de
                compras, gestión de usuarios y administración de inventario.
              </div>
              <div className="Tecnologias">
                Tecnologías: React, Django REST, MySQL.
              </div>
              <div>
                Logros: Arquitectura modular, autenticación JWT, panel admin
                personalizado.
              </div>
            </div>
            <div className="item">
              <strong>Sistema de Gestión Escolar — Proyecto académico</strong>
              <div className="DESC">2025</div>
              <div className="INF">
                Aplicación para registrar estudiantes, materias, notas y
                docentes. Incluye dashboards y filtros avanzados.
              </div>
              <div className="Tecnologias">
                Tecnologías: Django, React, SQL.
              </div>
              <div>
                Logros: CRUDs optimizados, roles y permisos, manejo eficiente de
                base de datos.
              </div>
            </div>
            <div className="item">
              <strong>
                Control de Acceso Universitario — Proyecto académico
              </strong>
              <div className="DESC">2025</div>
              <div className="INF">
                Sistema para gestionar entradas y salidas de estudiantes
                mediante carned universitario o códigos QR generados para
                visitantes.
              </div>
              <div className="Tecnologias">
                Tecnologías: Python, Django, React.
              </div>
              <div>
                Logros: flujo de acceso seguro, interfaz limpia y validación en
                tiempo real.
              </div>
            </div>
          </div>
        </section>

        <section id="educacion" className="section">
          <h2>Educación / Certificaciones</h2>
          <ul>
            <li>
              Tecnologia en desarrollo de software — Universidad del valle —
              2026
            </li>
          </ul>
        </section>

        <section id="extras" className="section">
          <h2>Reseñas</h2>
          <div className="Reseñas">
            <h2>Tu opinion es muy importante</h2>
            <div className="Calificacion">
              <div>
                <svg
                  className={`like  ${liked == "positiva" ? "activate" : ""}`}
                  onClick={() => setLiked("positiva")}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3zm3 0V5a3 3 0 0 1 6 0v5h2.5c1.5 0 2.7 1.3 2.4 2.7l-1.1 6a3 3 0 0 1-2.9 2.3H10V10z" />
                </svg>
                {liked == "like" && <p>Bueno</p>}
              </div>

              <div>
                <svg
                  className={`dislike  ${
                    liked == "negativa" ? "activate" : ""
                  }`}
                  onClick={() => setLiked("negativa")}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3zm3 0V5a3 3 0 0 1 6 0v5h2.5c1.5 0 2.7 1.3 2.4 2.7l-1.1 6a3 3 0 0 1-2.9 2.3H10V10z" />
                </svg>
                {liked == "dislike" && <p>Malo</p>}
              </div>
            </div>
            <form className="form" onSubmit={(e) => hacerComentario(e)}>
              <div className="Contenedor-inputs">
                <label>Nombre (opcional)</label>
                <input
                  placeholder="Nombre"
                  className="input1"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                ></input>
              </div>
              <div className="Contenedor-inputs">
                <label>Descripcion (opcional)</label>
                <input
                  placeholder="Descripcion"
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  className="input1"
                ></input>
              </div>
              <button className="btnCalificar" type="submit">
                ¡Calificar!
              </button>
            </form>
            <h2>Caja de Comentarios</h2>
            <div className="Comentarios">
              {listaDeComentarios.length > 0 ? (
                listaDeComentarios.map((item, index) => (
                  <div key={index} className="Target-coments">
                    <div>
                      <h3>Calificacion:</h3>
                      <p>{item.calificacion}</p>
                    </div>
                    <div>
                      <h3>Nombre:</h3>
                      <p>{item.nombre}</p>
                    </div>
                    <div>
                      <h3>Descripcion:</h3>
                      <p>{item.descripcion}</p>
                    </div>
                    <div>
                      <h3>Fecha:</h3>
                      <p>{item.fecha}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="Targets-comentsVacio">No hay comentarios</div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PaginaP;
