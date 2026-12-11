import { useProyecto } from "../../context/ProyectoContext";
import { medicamentos } from "../../data/medicamentos";
import { Buscador } from "../comun/Buscador";
import { TarjetaMedicamento } from "../comun/TarjetaMedicamento";

// Quita tildes y pasa a minúsculas: "acetaminofen" encuentra "Acetaminofén"
const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function BuscarMedicamento() {
  const { busqueda } = useProyecto();

  const textoBusqueda = busqueda.trim().toLowerCase();
  const textoNormalizado = normalizar(busqueda.trim());

  const resultados = medicamentos.filter((medicamento) => {
    return (
      normalizar(medicamento.nombre).includes(textoNormalizado) ||
      normalizar(medicamento.principioActivo).includes(textoNormalizado) ||
      (medicamento.marcas ?? []).some((marca) =>
        normalizar(marca).includes(textoNormalizado)
      )
    );
  });

  return (
    <div className="search-page">

      {/* TÍTULO */}
      <div className="page-header">

        <h2>
          Buscar medicamento
        </h2>

        <p>
          Encuentra el medicamento que necesitas.
        </p>

      </div>

      {/* BUSCADOR */}
      <Buscador />

      {/* RESULTADOS */}
      <section className="search-results">

        <div className="section-title">

          {textoBusqueda === "" ? (
            <>
              <h3>
                Todos los medicamentos
              </h3>

              <p>
                Explora los medicamentos disponibles
                en TUMED.
              </p>
            </>
          ) : (
            <>
              <h3>
                Resultados de búsqueda
              </h3>

              <p>
                Resultados para:{" "}
                <strong>
                  {busqueda}
                </strong>
              </p>
            </>
          )}

        </div>

        {resultados.length > 0 ? (

          <div className="medicine-list">

            {resultados.map((medicamento) => (
              <TarjetaMedicamento
                key={medicamento.id}
                medicamento={medicamento}
              />
            ))}

          </div>

        ) : (

          /* CUANDO NO EXISTEN RESULTADOS */
          <div className="empty-message">

            <span>
              🔍
            </span>

            <h3>
              No encontramos resultados
            </h3>

            <p>
              Intenta buscar el medicamento
              utilizando otro nombre.
            </p>

          </div>

        )}

      </section>

    </div>
  );
}