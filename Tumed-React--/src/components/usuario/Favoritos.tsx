import { useProyecto } from "../../context/ProyectoContext";
import { TarjetaMedicamento } from "../comun/TarjetaMedicamento";

export function Favoritos() {
  const { favoritos } = useProyecto();

  return (
    <div className="favorites-page">

      {/* ENCABEZADO */}
      <div className="page-header">

        <h2>
          Mis favoritos ❤️
        </h2>

        <p>
          Aquí encontrarás los medicamentos
          que has guardado como favoritos.
        </p>

      </div>

      {/* CUANDO NO HAY FAVORITOS */}
      {favoritos.length === 0 ? (

        <div className="empty-message">

          <span>
            🤍
          </span>

          <h3>
            Aún no tienes favoritos
          </h3>

          <p>
            Cuando encuentres un medicamento que
            quieras guardar, aparecerá aquí.
          </p>

        </div>

      ) : (

        /* LISTA DE FAVORITOS */
        <section className="favorites-results">

          <div className="section-title">

            <h3>
              Mis medicamentos favoritos
            </h3>

            <p>
              Tienes {favoritos.length}{" "}
              {favoritos.length === 1
                ? "medicamento guardado"
                : "medicamentos guardados"}.
            </p>

          </div>

          <div className="medicine-list">

            {favoritos.map((medicamento) => (

              <TarjetaMedicamento
                key={medicamento.id}
                medicamento={medicamento}
              />

            ))}

          </div>

        </section>

      )}

    </div>
  );
}