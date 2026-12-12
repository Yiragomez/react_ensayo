import { useState } from "react";
import { useProyecto } from "../../context/ProyectoContext";

export function GestionFarmacias() {
  const {
    farmacias,
  } = useProyecto();

  const [busqueda, setBusqueda] = useState("");

  const resultados = farmacias.filter(
    (farmacia) =>
      farmacia.nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase()) ||
      farmacia.direccion
        .toLowerCase()
        .includes(busqueda.toLowerCase())
  );

  const farmaciasAbiertas = farmacias.filter(
    (farmacia) => farmacia.abierta
  ).length;

  const farmaciasCerradas = farmacias.filter(
    (farmacia) => !farmacia.abierta
  ).length;

  return (
    <div className="admin-pharmacies">

      {/* ENCABEZADO */}
      <div className="page-header">

        <h2>
          Gestión de farmacias 🏥
        </h2>

        <p>
          Consulta las farmacias registradas
          en la plataforma TUMED.
        </p>

      </div>

      {/* BUSCADOR */}
      <div className="admin-search">

        <span>
          🔍
        </span>

        <input
          type="text"
          value={busqueda}
          onChange={(e) =>
            setBusqueda(e.target.value)
          }
          placeholder="Buscar farmacia..."
        />

        {busqueda && (
          <button
            type="button"
            onClick={() => setBusqueda("")}
          >
            ✕
          </button>
        )}

      </div>

      {/* RESUMEN */}
      <section className="admin-pharmacy-summary">

        {/* TOTAL */}
        <div className="admin-summary-card">

          <span>
            🏥
          </span>

          <div>

            <small>
              Total farmacias
            </small>

            <strong>
              {farmacias.length}
            </strong>

          </div>

        </div>

        {/* ABIERTAS */}
        <div className="admin-summary-card">

          <span>
            🟢
          </span>

          <div>

            <small>
              Abiertas
            </small>

            <strong>
              {farmaciasAbiertas}
            </strong>

          </div>

        </div>

        {/* CERRADAS */}
        <div className="admin-summary-card">

          <span>
            🔴
          </span>

          <div>

            <small>
              Cerradas
            </small>

            <strong>
              {farmaciasCerradas}
            </strong>

          </div>

        </div>

      </section>

      {/* LISTADO */}
      <section className="admin-pharmacy-section">

        <div className="section-title">

          <h3>
            Farmacias registradas
          </h3>

          <p>
            {resultados.length}{" "}
            {resultados.length === 1
              ? "farmacia encontrada"
              : "farmacias encontradas"}
          </p>

        </div>

        {resultados.length > 0 ? (

          <div className="admin-pharmacy-list">

            {resultados.map(
              (farmacia) => (

                <div
                  className="admin-pharmacy-card"
                  key={farmacia.id}
                >

                  {/* ICONO */}
                  <div className="admin-pharmacy-icon">
                    🏥
                  </div>

                  {/* INFORMACIÓN */}
                  <div className="admin-pharmacy-information">

                    <h3>
                      {farmacia.nombre}
                    </h3>

                    <p>
                      📍 {farmacia.direccion}
                    </p>

                    <p>
                      📞 {farmacia.telefono}
                    </p>

                    <p>
                      📏 {farmacia.distancia} km
                    </p>

                  </div>

                  {/* ESTADO */}
                  <div className="admin-pharmacy-status">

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

                </div>

              )
            )}

          </div>

        ) : (

          <div className="empty-message">

            <span>
              🔍
            </span>

            <h3>
              No encontramos farmacias
            </h3>

            <p>
              Intenta buscar utilizando otro
              nombre o dirección.
            </p>

          </div>

        )}

      </section>

    </div>
  );
}