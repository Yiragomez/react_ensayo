import { useState } from "react";
import { medicamentos } from "../../data/medicamentos";

export function GestionMedicamentos() {
  const [busqueda, setBusqueda] = useState("");

  const resultados = medicamentos.filter(
    (medicamento) =>
      medicamento.nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase()) ||
      medicamento.principioActivo
        .toLowerCase()
        .includes(busqueda.toLowerCase())
  );

  return (
    <div className="admin-medicines">

      {/* ENCABEZADO */}
      <div className="page-header">

        <h2>
          Gestión de medicamentos 💊
        </h2>

        <p>
          Consulta y administra la información
          del catálogo de medicamentos.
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
          placeholder="Buscar medicamento..."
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
      <div className="admin-medicine-summary">

        <div className="admin-summary-card">

          <span>
            💊
          </span>

          <div>

            <small>
              Total
            </small>

            <strong>
              {medicamentos.length}
            </strong>

          </div>

        </div>

        <div className="admin-summary-card">

          <span>
            ✅
          </span>

          <div>

            <small>
              Disponibles
            </small>

            <strong>
              {
                medicamentos.filter(
                  (medicamento) =>
                    medicamento.disponible
                ).length
              }
            </strong>

          </div>

        </div>

        <div className="admin-summary-card">

          <span>
            ❌
          </span>

          <div>

            <small>
              No disponibles
            </small>

            <strong>
              {
                medicamentos.filter(
                  (medicamento) =>
                    !medicamento.disponible
                ).length
              }
            </strong>

          </div>

        </div>

      </div>

      {/* LISTADO */}
      <section className="admin-medicine-section">

        <div className="section-title">

          <h3>
            Catálogo de medicamentos
          </h3>

          <p>
            {resultados.length}{" "}
            {resultados.length === 1
              ? "medicamento encontrado"
              : "medicamentos encontrados"}
          </p>

        </div>

        {resultados.length > 0 ? (

          <div className="admin-medicine-list">

            {resultados.map(
              (medicamento) => (

                <div
                  className="admin-medicine-card"
                  key={medicamento.id}
                >

                  {/* ICONO */}
                  <div className="admin-medicine-icon">
                    💊
                  </div>

                  {/* INFORMACIÓN */}
                  <div className="admin-medicine-information">

                    <h3>
                      {medicamento.nombre}
                    </h3>

                    <p>
                      <strong>
                        Principio activo:
                      </strong>{" "}
                      {medicamento.principioActivo}
                    </p>

                    <p>
                      <strong>
                        Presentación:
                      </strong>{" "}
                      {medicamento.presentacion}
                    </p>

                    <p>
                      <strong>
                        Precio:
                      </strong>{" "}
                      $
                      {medicamento.precio.toLocaleString(
                        "es-CO"
                      )}
                    </p>

                  </div>

                  {/* ESTADO */}
                  <div className="admin-medicine-status">

                    <span
                      className={
                        medicamento.disponible
                          ? "available"
                          : "not-available"
                      }
                    >
                      {medicamento.disponible
                        ? "Disponible"
                        : "No disponible"}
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
              No encontramos medicamentos
            </h3>

            <p>
              Intenta buscar utilizando otro
              nombre o principio activo.
            </p>

          </div>

        )}

      </section>

    </div>
  );
}