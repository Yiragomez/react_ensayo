import { useState } from "react";
import { useProyecto } from "../../context/ProyectoContext";

export function DetalleMedicamento() {
  const {
    medicamentoSeleccionado,
    favoritos,
    agregarFavorito,
    seleccionarMedicamento,
  } = useProyecto();

  // Si la imagen no carga, se muestra el icono 💊 original
  const [imagenFallida, setImagenFallida] = useState<string | null>(null);

  // Si no hay medicamento seleccionado
  if (!medicamentoSeleccionado) {
    return (
      <div className="empty-message">

        <span>
          💊
        </span>

        <h3>
          No hay un medicamento seleccionado
        </h3>

        <p>
          Selecciona un medicamento para
          consultar sus detalles.
        </p>

      </div>
    );
  }

  const esFavorito = favoritos.some(
    (medicamento) =>
      medicamento.id === medicamentoSeleccionado.id
  );

  return (
    <div className="medicine-detail-page">

      {/* ENCABEZADO */}
      <div className="page-header">

        <button
          type="button"
          className="back-button"
          onClick={() =>
            seleccionarMedicamento(null)
          }
        >
          ← Volver
        </button>

        <h2>
          Detalle del medicamento
        </h2>

        <p>
          Información del medicamento seleccionado.
        </p>

      </div>

      {/* TARJETA PRINCIPAL */}
      <div className="medicine-detail-card">

        {/* IMAGEN (o ICONO si no hay imagen) */}
        <div
          className={
            medicamentoSeleccionado.imagen !== imagenFallida && medicamentoSeleccionado.imagen
              ? "medicine-detail-icon has-image"
              : "medicine-detail-icon"
          }
        >
          {medicamentoSeleccionado.imagen !== imagenFallida && medicamentoSeleccionado.imagen ? (
            <img
              src={medicamentoSeleccionado.imagen}
              alt={medicamentoSeleccionado.nombre}
              onError={() => setImagenFallida(medicamentoSeleccionado.imagen ?? null)}
            />
          ) : (
            "💊"
          )}
        </div>

        {/* INFORMACIÓN */}
        <div className="medicine-detail-information">

          <h2>
            {medicamentoSeleccionado.nombre}
          </h2>

          <div className="detail-item">

            <strong>
              Principio activo
            </strong>

            <span>
              {medicamentoSeleccionado.principioActivo}
            </span>

          </div>

          {medicamentoSeleccionado.marcas &&
            medicamentoSeleccionado.marcas.length > 0 && (
              <div className="detail-item">

                <strong>
                  Marcas comerciales
                </strong>

                <span>
                  {medicamentoSeleccionado.marcas.join(", ")}
                </span>

              </div>
            )}

          {medicamentoSeleccionado.categoria && (
            <div className="detail-item">

              <strong>
                Categoría
              </strong>

              <span>
                {medicamentoSeleccionado.categoria}
              </span>

            </div>
          )}

          <div className="detail-item">

            <strong>
              Presentación
            </strong>

            <span>
              {medicamentoSeleccionado.presentacion}
            </span>

          </div>

          <div className="detail-item">

            <strong>
              Precio
            </strong>

            <span className="detail-price">
              $
              {medicamentoSeleccionado.precio.toLocaleString(
                "es-CO"
              )}
            </span>

          </div>

          <div className="detail-item">

            <strong>
              Disponibilidad
            </strong>

            <span
              className={
                medicamentoSeleccionado.disponible
                  ? "available"
                  : "not-available"
              }
            >
              {medicamentoSeleccionado.disponible
                ? "Disponible"
                : "No disponible"}
            </span>

          </div>

          {medicamentoSeleccionado.requiereFormula !== undefined && (
            <div className="detail-item">

              <strong>
                Fórmula médica
              </strong>

              <span>
                {medicamentoSeleccionado.requiereFormula
                  ? "Requiere fórmula médica"
                  : "Venta libre"}
              </span>

            </div>
          )}

          {medicamentoSeleccionado.descripcion && (
            <div className="detail-item">

              <strong>
                Descripción
              </strong>

              <span>
                {medicamentoSeleccionado.descripcion}
              </span>

            </div>
          )}

          {medicamentoSeleccionado.usos && (
            <div className="detail-item">

              <strong>
                Para qué se usa
              </strong>

              <span>
                {medicamentoSeleccionado.usos}
              </span>

            </div>
          )}

          {medicamentoSeleccionado.advertencias && (
            <div className="detail-item">

              <strong>
                Advertencias
              </strong>

              <span>
                {medicamentoSeleccionado.advertencias}
              </span>

            </div>
          )}

        </div>

        {/* ACCIONES */}
        <div className="medicine-detail-actions">

          <button
            type="button"
            className="favorite-detail-button"
            onClick={() =>
              agregarFavorito(
                medicamentoSeleccionado
              )
            }
          >
            {esFavorito
              ? "❤️ Quitar de favoritos"
              : "🤍 Agregar a favoritos"}
          </button>

        </div>

      </div>

      {/* INFORMACIÓN ADICIONAL */}
      <div className="medicine-information-box">

        <span>
          ℹ️
        </span>

        <div>

          <h3>
            Información importante
          </h3>

          <p>
            Consulta siempre con un profesional
            de la salud antes de utilizar un
            medicamento.
          </p>

        </div>

      </div>

    </div>
  );
}