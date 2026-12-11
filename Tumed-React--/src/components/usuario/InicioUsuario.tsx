import { useProyecto } from "../../context/ProyectoContext";
import { medicamentos } from "../../data/medicamentos";
import { Buscador } from "../comun/Buscador";
import { TarjetaMedicamento } from "../comun/TarjetaMedicamento";

export function InicioUsuario() {
  const {
    usuario,
    farmacias,
    favoritos,
  } = useProyecto();

  return (
    <div className="user-home">

      {/* BIENVENIDA */}
      <section className="welcome-section">

        <h2>
          Hola, {usuario?.nombre} 👋
        </h2>

        <p>
          Encuentra tus medicamentos y farmacias
          de forma fácil y rápida.
        </p>

      </section>

      {/* BUSCADOR */}
      <Buscador />

      {/* INFORMACIÓN RÁPIDA */}
      <section className="quick-information">

        <div className="information-card">

          <span>💊</span>

          <strong>
            {medicamentos.length}
          </strong>

          <p>
            Medicamentos
          </p>

        </div>

        <div className="information-card">

          <span>❤️</span>

          <strong>
            {favoritos.length}
          </strong>

          <p>
            Favoritos
          </p>

        </div>

        <div className="information-card">

          <span>🏥</span>

          <strong>
            {farmacias.length}
          </strong>

          <p>
            Farmacias
          </p>

        </div>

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