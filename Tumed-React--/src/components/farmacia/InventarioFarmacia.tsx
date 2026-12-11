import { useState } from "react";
import { medicamentos } from "../../data/medicamentos";

export function InventarioFarmacia() {
  const [filtro, setFiltro] = useState("");

  const medicamentosFiltrados = medicamentos.filter(
    (medicamento) =>
      medicamento.nombre
        .toLowerCase()
        .includes(filtro.toLowerCase()) ||
      medicamento.principioActivo
        .toLowerCase()
        .includes(filtro.toLowerCase())
  );

  return (
    <div className="pharmacy-inventory">

      {/* ENCABEZADO */}
      <div className="page-header">

        <h2>
          Inventario de medicamentos 💊
        </h2>

        <p>
          Consulta los medicamentos registrados
          en el inventario.
        </p>

      </div>

      {/* BUSCADOR */}
      <div className="inventory-search">

        <span>
          🔍
        </span>

        <input
          type="text"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          placeholder="Buscar medicamento..."
        />

        {filtro && (
          <button
            type="button"
            onClick={() => setFiltro("")}
          >
            ✕
          </button>
        )}

      </div>

      {/* RESUMEN */}
      <div className="inventory-summary">

        <div className="inventory-summary-card">

          <span>
            📦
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

        <div className="inventory-summary-card">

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

        <div className="inventory-summary-card">

          <span>
            ⚠️
          </span>

          <div>
            <small>
              Agotados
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

      {/* TABLA */}
      <section className="inventory-section">

        <div className="section-title">

          <h3>
            Inventario
          </h3>

          <p>
            {medicamentosFiltrados.length}{" "}
            {medicamentosFiltrados.length === 1
              ? "resultado"
              : "resultados"}
          </p>

        </div>

        {medicamentosFiltrados.length > 0 ? (

          <div className="inventory-table-container">

            <table className="inventory-table">

              <thead>

                <tr>

                  <th>
                    Medicamento
                  </th>

                  <th>
                    Principio activo
                  </th>

                  <th>
                    Presentación
                  </th>

                  <th>
                    Precio
                  </th>

                  <th>
                    Estado
                  </th>

                </tr>

              </thead>

              <tbody>

                {medicamentosFiltrados.map(
                  (medicamento) => (

                    <tr key={medicamento.id}>

                      <td>

                        <div className="medicine-table-name">

                          <span>
                            💊
                          </span>

                          <strong>
                            {medicamento.nombre}
                          </strong>

                        </div>

                      </td>

                      <td>
                        {medicamento.principioActivo}
                      </td>

                      <td>
                        {medicamento.presentacion}
                      </td>

                      <td>
                        $
                        {medicamento.precio.toLocaleString(
                          "es-CO"
                        )}
                      </td>

                      <td>

                        <span
                          className={
                            medicamento.disponible
                              ? "available"
                              : "not-available"
                          }
                        >
                          {medicamento.disponible
                            ? "Disponible"
                            : "Agotado"}
                        </span>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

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
              Intenta realizar la búsqueda con
              otro nombre.
            </p>

          </div>

        )}

      </section>

    </div>
  );
}