import { useState } from "react";
import { useProyecto } from "../../context/ProyectoContext";
import type { Medicamento } from "../../context/ProyectoContext";

interface TarjetaMedicamentoProps {
  medicamento: Medicamento;
}

export function TarjetaMedicamento({
  medicamento,
}: TarjetaMedicamentoProps) {
  const {
    seleccionarMedicamento,
    favoritos,
    agregarFavorito,
  } = useProyecto();

  // Si la imagen no carga, se muestra el icono 💊 original
  const [imagenFallida, setImagenFallida] = useState(false);

  const mostrarImagen = Boolean(medicamento.imagen) && !imagenFallida;

  const esFavorito = favoritos.some(
    (item) => item.id === medicamento.id
  );

  return (
    <div className="medicine-card">

      {/* IMAGEN (o ICONO si no hay imagen) */}
      <div
        className={
          mostrarImagen
            ? "medicine-icon has-image"
            : "medicine-icon"
        }
      >
        {mostrarImagen ? (
          <img
            src={medicamento.imagen}
            alt={medicamento.nombre}
            onError={() => setImagenFallida(true)}
          />
        ) : (
          "💊"
        )}
      </div>

      {/* INFORMACIÓN */}
      <div className="medicine-information">

        <h3>
          {medicamento.nombre}
        </h3>

        {medicamento.categoria && (
          <span className="medicine-category">
            {medicamento.categoria}
          </span>
        )}

        <p>
          <strong>Principio activo:</strong>{" "}
          {medicamento.principioActivo}
        </p>

        {medicamento.marcas && medicamento.marcas.length > 0 && (
          <p>
            <strong>Marcas:</strong>{" "}
            {medicamento.marcas.join(", ")}
          </p>
        )}

        <p>
          <strong>Presentación:</strong>{" "}
          {medicamento.presentacion}
        </p>

        <p className="medicine-price">
          ${medicamento.precio.toLocaleString("es-CO")}
        </p>

        {/* DISPONIBILIDAD */}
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

        {medicamento.requiereFormula && (
          <span className="medicine-prescription">
            Requiere fórmula médica
          </span>
        )}

      </div>

      {/* BOTONES */}
      <div className="medicine-actions">

        <button
          type="button"
          onClick={() =>
            seleccionarMedicamento(medicamento)
          }
        >
          Ver detalle
        </button>

        <button
          type="button"
          className="favorite-button"
          onClick={() =>
            agregarFavorito(medicamento)
          }
        >
          {esFavorito ? "❤️" : "🤍"}
        </button>

      </div>

    </div>
  );
}
