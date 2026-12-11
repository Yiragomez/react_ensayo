import { useProyecto } from "../../context/ProyectoContext";

export function FarmaciasCercanas() {
  const {
    farmacias,
    ubicacion,
  } = useProyecto();

  return (
    <div className="pharmacies-page">

      {/* ENCABEZADO */}
      <div className="page-header">

        <h2>
          Farmacias cercanas 🏥
        </h2>

        <p>
          Consulta las farmacias disponibles
          cerca de tu ubicación.
        </p>

      </div>

      {/* UBICACIÓN ACTUAL */}
      <div className="current-location">

        <span>
          📍
        </span>

        <div>
          <small>
            Ubicación actual
          </small>

          <strong>
            {ubicacion}
          </strong>
        </div>

      </div>

      {/* LISTA DE FARMACIAS */}
      <section className="pharmacy-results">

        <div className="section-title">

          <h3>
            Farmacias disponibles
          </h3>

          <p>
            Encontramos {farmacias.length}{" "}
            {farmacias.length === 1
              ? "farmacia"
              : "farmacias"}.
          </p>

        </div>

        <div className="pharmacy-list">

          {farmacias.map((farmacia) => (

            <div
              className="pharmacy-card"
              key={farmacia.id}
            >

              {/* ICONO */}
              <div className="pharmacy-icon">
                🏥
              </div>

              {/* INFORMACIÓN */}
              <div className="pharmacy-information">

                <h3>
                  {farmacia.nombre}
                </h3>

                <p>
                  📍 {farmacia.direccion}
                </p>

                <p>
                  📏 {farmacia.distancia} km
                </p>

                <p>
                  📞 {farmacia.telefono}
                </p>

                <span
                  className={
                    farmacia.abierta
                      ? "open"
                      : "closed"
                  }
                >
                  {farmacia.abierta
                    ? "Abierta"
                    : "Cerrada"}
                </span>

              </div>

              {/* ACCIONES */}
              <div className="pharmacy-actions">

                <a
                  href={`tel:${farmacia.telefono.replace(
                    /\s/g,
                    ""
                  )}`}
                  className="call-button"
                >
                  📞 Llamar
                </a>

                <a
                  href={`https://wa.me/57${farmacia.telefono.replace(
                    /\s/g,
                    ""
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-button"
                >
                  💬 WhatsApp
                </a>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}