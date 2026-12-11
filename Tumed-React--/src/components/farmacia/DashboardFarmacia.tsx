import { useProyecto } from "../../context/ProyectoContext";
import { medicamentos } from "../../data/medicamentos";

export function DashboardFarmacia() {
  const {
    usuario,
    farmacias,
  } = useProyecto();

  const medicamentosDisponibles = medicamentos.filter(
    (medicamento) => medicamento.disponible
  );

  const medicamentosNoDisponibles = medicamentos.filter(
    (medicamento) => !medicamento.disponible
  );

  return (
    <div className="pharmacy-dashboard">

      {/* ENCABEZADO */}
      <div className="page-header">

        <h2>
          Dashboard de farmacia 🏥
        </h2>

        <p>
          Bienvenido, {usuario?.nombre}. Consulta
          el estado general de tu farmacia.
        </p>

      </div>

      {/* TARJETAS DE RESUMEN */}
      <section className="dashboard-cards">

        {/* MEDICAMENTOS */}
        <div className="dashboard-card">

          <div className="dashboard-card-icon">
            💊
          </div>

          <div>
            <span>
              Medicamentos registrados
            </span>

            <strong>
              {medicamentos.length}
            </strong>
          </div>

        </div>

        {/* DISPONIBLES */}
        <div className="dashboard-card">

          <div className="dashboard-card-icon">
            ✅
          </div>

          <div>
            <span>
              Disponibles
            </span>

            <strong>
              {medicamentosDisponibles.length}
            </strong>
          </div>

        </div>

        {/* NO DISPONIBLES */}
        <div className="dashboard-card">

          <div className="dashboard-card-icon">
            ⚠️
          </div>

          <div>
            <span>
              No disponibles
            </span>

            <strong>
              {medicamentosNoDisponibles.length}
            </strong>
          </div>

        </div>

        {/* FARMACIAS */}
        <div className="dashboard-card">

          <div className="dashboard-card-icon">
            🏥
          </div>

          <div>
            <span>
              Farmacias registradas
            </span>

            <strong>
              {farmacias.length}
            </strong>
          </div>

        </div>

      </section>

      {/* ESTADO DE MEDICAMENTOS */}
      <section className="dashboard-section">

        <div className="section-title">

          <h3>
            Estado de medicamentos
          </h3>

          <p>
            Resumen de disponibilidad del catálogo.
          </p>

        </div>

        <div className="status-summary">

          <div className="status-item">

            <span className="status-dot available-dot">
              ●
            </span>

            <div>
              <strong>
                Disponibles
              </strong>

              <p>
                {medicamentosDisponibles.length} medicamentos
              </p>
            </div>

          </div>

          <div className="status-item">

            <span className="status-dot unavailable-dot">
              ●
            </span>

            <div>
              <strong>
                No disponibles
              </strong>

              <p>
                {medicamentosNoDisponibles.length} medicamentos
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* INFORMACIÓN DE FARMACIAS */}
      <section className="dashboard-section">

        <div className="section-title">

          <h3>
            Farmacias registradas
          </h3>

          <p>
            Información disponible en el sistema.
          </p>

        </div>

        <div className="dashboard-pharmacy-list">

          {farmacias.map((farmacia) => (

            <div
              className="dashboard-pharmacy-card"
              key={farmacia.id}
            >

              <div className="dashboard-pharmacy-icon">
                🏥
              </div>

              <div className="dashboard-pharmacy-info">

                <h4>
                  {farmacia.nombre}
                </h4>

                <p>
                  📍 {farmacia.direccion}
                </p>

                <p>
                  📞 {farmacia.telefono}
                </p>

              </div>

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

          ))}

        </div>

      </section>

    </div>
  );
}