import { useState } from "react";
import { useProyecto } from "../../context/ProyectoContext";
import { medicamentos } from "../../data/medicamentos";
import { consejosSalud } from "../../data/consejosSalud";
import { obtenerPrimerNombre } from "../../utils/textoUtils";
import { Buscador } from "../comun/Buscador";
import { TarjetaMedicamento } from "../comun/TarjetaMedicamento";

interface InicioUsuarioProps {
  /** Permite que las tarjetas lleven a otras pantallas. */
  cambiarVista?: (vista: string) => void;
}

export function InicioUsuario({ cambiarVista }: InicioUsuarioProps) {
  const {
    usuario,
    farmacias,
    favoritos,
    notificaciones,
    ubicacion,
    seleccionarMedicamento,
  } = useProyecto();

  const irA = (vista: string) => {
    if (cambiarVista) {
      cambiarVista(vista);
    }
  };

  // El saludo se actualiza solo según la persona que inició sesión
  const primerNombre = obtenerPrimerNombre(usuario?.nombre);

  // Consejo del día: cambia cada día y se puede avanzar con el botón
  const diaDelAnio = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      86400000
  );
  const [indiceConsejo, setIndiceConsejo] = useState(
    diaDelAnio % consejosSalud.length
  );
  const [verConsejos, setVerConsejos] = useState(false);

  const farmaciaCercana = [...farmacias].sort(
    (a, b) => a.distancia - b.distancia
  )[0];

  const urlMapa = farmaciaCercana
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${farmaciaCercana.nombre}, ${farmaciaCercana.direccion}, ${ubicacion}`
      )}`
    : "#";

  const primerFavorito = favoritos[0];

  return (
    <div className="user-home">

      {/* BIENVENIDA */}
      <section className="welcome-section">

        <div className="welcome-text">

          <h2>
            ¡Hola, <span className="welcome-name">{primerNombre || "bienvenido"}</span>!
          </h2>

          <p className="welcome-sub">
            Qué gusto verte de nuevo en TUMED 💙
          </p>

          <div className="welcome-search">

            <h3>
              Encuentra tus medicamentos de forma rápida y sencilla
            </h3>

            {/* BUSCADOR: sugerencias mientras escribes */}
            <Buscador alBuscar={() => irA("buscar")} />

          </div>

        </div>

        <div className="welcome-photo">
          <img
            src="/tumed/pareja.jpg"
            alt="Pareja de adultos mayores sonriendo"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <p className="welcome-bubble">¡Tu salud es primero!</p>
        </div>

      </section>

      {/* ACCESOS RÁPIDOS (también muestran la información rápida original) */}
      <section className="quick-information quick-actions">

        <button
          type="button"
          className="information-card card-blue"
          onClick={() => irA("buscar")}
        >
          <span aria-hidden="true">💊</span>
          <strong>Mis Medicamentos</strong>
          <p>Consulta y busca · {medicamentos.length} disponibles</p>
          <em aria-hidden="true">›</em>
        </button>

        <button
          type="button"
          className="information-card card-green"
          onClick={() => irA("farmacias")}
        >
          <span aria-hidden="true">🏥</span>
          <strong>Farmacias Cercanas</strong>
          <p>Encuentra en tu zona · {farmacias.length} farmacias</p>
          <em aria-hidden="true">›</em>
        </button>

        <button
          type="button"
          className="information-card card-yellow"
          onClick={() => irA("notificaciones")}
        >
          <span aria-hidden="true">🔔</span>
          {notificaciones > 0 && (
            <b className="card-badge">{notificaciones}</b>
          )}
          <strong>Mis Notificaciones</strong>
          <p>Ver alertas</p>
          <em aria-hidden="true">›</em>
        </button>

        <button
          type="button"
          className="information-card card-purple"
          aria-expanded={verConsejos}
          onClick={() => setVerConsejos((abierto) => !abierto)}
        >
          <span aria-hidden="true">📖</span>
          <strong>Consejos de Salud</strong>
          <p>Cuida tu bienestar</p>
          <em aria-hidden="true">{verConsejos ? "⌃" : "›"}</em>
        </button>

      </section>

      {/* LISTA DE CONSEJOS (se abre con la tarjeta "Consejos de Salud") */}
      {verConsejos && (
        <section className="tips-panel" aria-label="Consejos de salud">
          <h3>Consejos de salud</h3>
          <ul>
            {consejosSalud.map((consejo) => (
              <li key={consejo}>{consejo}</li>
            ))}
          </ul>
          <p className="tips-note">
            Estos consejos son informativos y no reemplazan la consulta con
            un profesional de la salud.
          </p>
        </section>
      )}

      {/* TARJETAS INFORMATIVAS */}
      <section className="home-widgets">

        <article className="widget widget-blue">
          <header>
            <span aria-hidden="true">❤️</span>
            <h3>Tus medicamentos guardados</h3>
          </header>

          <div className="widget-body">
            {primerFavorito ? (
              <>
                <strong>{primerFavorito.nombre}</strong>
                <p>
                  {primerFavorito.presentacion}
                  {favoritos.length > 1 &&
                    ` · y ${favoritos.length - 1} más`}
                </p>
                <button
                  type="button"
                  className="widget-button"
                  onClick={() => seleccionarMedicamento(primerFavorito)}
                >
                  Ver descripción
                </button>
              </>
            ) : (
              <p>
                Aún no tienes medicamentos guardados. Toca el corazón en un
                medicamento para guardarlo aquí.
              </p>
            )}

            <button
              type="button"
              className="widget-button widget-button-light"
              onClick={() => irA("favoritos")}
            >
              Ver todos ›
            </button>
          </div>
        </article>

        <article className="widget widget-teal">
          <header>
            <span aria-hidden="true">📍</span>
            <h3>Farmacias cerca de ti</h3>
          </header>

          <div className="widget-body">
            {farmaciaCercana ? (
              <>
                <strong>{farmaciaCercana.nombre}</strong>
                <p>{farmaciaCercana.direccion}</p>
                <span className="distance-pill">
                  A {farmaciaCercana.distancia} km
                </span>
                <a
                  className="widget-button widget-button-light"
                  href={urlMapa}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver en el mapa ›
                </a>
              </>
            ) : (
              <p>Aún no hay farmacias disponibles en tu zona.</p>
            )}

            <button
              type="button"
              className="widget-button widget-button-light"
              onClick={() => irA("farmacias")}
            >
              Ver todas ›
            </button>
          </div>
        </article>

        <article className="widget widget-green">
          <header>
            <span aria-hidden="true">💡</span>
            <h3>Consejo del día</h3>
          </header>

          <div className="widget-body">
            <p className="tip-text">{consejosSalud[indiceConsejo]}</p>

            <button
              type="button"
              className="widget-button widget-button-light"
              onClick={() =>
                setIndiceConsejo((actual) => (actual + 1) % consejosSalud.length)
              }
            >
              Otro consejo ›
            </button>
          </div>
        </article>

      </section>

      {/* MENSAJE DE CIERRE */}
      <section className="home-banner">
        <span aria-hidden="true">🛡️</span>
        <div>
          <strong>En TUMED, estamos contigo</strong>
          <p>Para que cuides tu salud, de manera fácil y segura.</p>
        </div>
        <button
          type="button"
          className="widget-button"
          onClick={() => irA("buscar")}
        >
          Explorar más ›
        </button>
      </section>

      {/* MEDICAMENTOS DISPONIBLES */}
      <section className="available-medicines">

        <div className="section-title">
          <h2>
            Medicamentos disponibles
          </h2>

          <p>
            Consulta los medicamentos disponibles.
          </p>
        </div>

        <div className="medicine-list">

          {medicamentos
            .filter(
              (medicamento) =>
                medicamento.disponible
            )
            .map((medicamento) => (

              <TarjetaMedicamento
                key={medicamento.id}
                medicamento={medicamento}
              />

            ))}

        </div>

      </section>

    </div>
  );
}
