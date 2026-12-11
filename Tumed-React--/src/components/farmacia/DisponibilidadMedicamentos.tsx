import { useState } from "react";
import { medicamentos } from "../../data/medicamentos";

export function DisponibilidadMedicamentos() {
  const [mostrarSoloDisponibles, setMostrarSoloDisponibles] =
    useState(false);

  const medicamentosFiltrados = mostrarSoloDisponibles
    ? medicamentos.filter(
        (medicamento) => medicamento.disponible
      )
    : medicamentos;

  const disponibles = medicamentos.filter(
    (medicamento) => medicamento.disponible
  ).length;

  const noDisponibles = medicamentos.filter(
    (medicamento) => !medicamento.disponible
  ).length;

  return (
    <div className="medicine-availability">

      {/* ENCABEZADO */}
      <div className="page-header">

        <h2>
          Disponibilidad de medicamentos 📦
        </h2>

        <p>
          Consulta rápidamente qué medicamentos
          se encuentran disponibles.
        </p>

      </div>

      {/* RESUMEN */}
      <section className="availability-summary">

        <div className="availability-card">

          <span>
            💊
          </span>

          <div>
            <small>
              Total medicamentos
            </small>

            <strong>
              {medicamentos.length}
            </strong>
          </div>

        </div>

        <div className="availability-card available-card">

          <span>
            ✅
          </span>

          <div>
            <small>
              Disponibles
            </small>

            <strong>
              {disponibles}
            </strong>
          </div>

        </div>

        <div className="availability-card unavailable-card">

          <span>
            ❌
          </span>

          <div>
            <small>
              No disponibles
            </small>

            <strong>
              {noDisponibles}
            </strong>
          </div>

        </div>

      </section>

      {/* FILTRO */}
      <section className="availability-section">

        <div className="availability-header">

          <div className="section-title">

            <h3>
              Estado de disponibilidad
            </h3>

            <p>
              Revisa el estado actual de cada
              medicamento.
            </p>

          </div>

          <button
            type="button"
            className={
              mostrarSoloDisponibles
                ? "filter-active"
                : ""
            }
            onClick={() =>
              setMostrarSoloDisponibles(
                !mostrarSoloDisponibles
              )
            }
          >
            {mostrarSoloDisponibles
              ? "Mostrar todos"
              : "Solo disponibles"}
          </button>

        </div>

        {/* LISTA */}
        <div className="availability-list">

          {medicamentosFiltrados.map(
            (medicamento) => (

              <div
                className="availability-item"
                key={medicamento.id}
              >

                {/* ICONO */}
                <div className="availability-icon">
                  💊
                </div>

                {/* INFORMACIÓN */}
                <div className="availability-information">

                  <h3>
                    {medicamento.nombre}
                  </h3>

                  <p>
                    {medicamento.principioActivo}
                  </p>

                  <small>
                    {medicamento.presentacion}
                  </small>

                </div>

                {/* PRECIO */}
                <div className="availability-price">

                  <strong>
                    $
                    {medicamento.precio.toLocaleString(
                      "es-CO"
                    )}
                  </strong>

                </div>

                {/* ESTADO */}
                <div className="availability-status">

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

      </section>

    </div>
  );
}