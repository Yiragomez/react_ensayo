import { useProyecto } from "../../context/ProyectoContext";
import { medicamentos } from "../../data/medicamentos";

export function DashboardAdministrador() {
  const {
    farmacias,
    favoritos,
  } = useProyecto();

  const medicamentosDisponibles = medicamentos.filter(
    (medicamento) => medicamento.disponible
  );

  const medicamentosNoDisponibles = medicamentos.filter(
    (medicamento) => !medicamento.disponible
  );

  const farmaciasAbiertas = farmacias.filter(
    (farmacia) => farmacia.abierta
  );

  return (
    <div className="admin-dashboard">

      {/* ENCABEZADO */}
      <div className="page-header">

        <h2>
          Dashboard administrativo 📊
        </h2>

        <p>
          Consulta el estado general de la
          plataforma TUMED.
        </p>

      </div>

      {/* TARJETAS PRINCIPALES */}
      <section className="dashboard-cards">

        {/* MEDICAMENTOS */}
        <div className="dashboard-card">

          <div className="dashboard-card-icon">
            💊
          </div>

          <div>
            <span>
              Medicamentos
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
              Farmacias
            </span>

            <strong>
              {farmacias.length}
            </strong>
          </div>

        </div>

      </section>

      {/* RESUMEN DE LA PLATAFORMA */}
      <section className="dashboard-section">

        <div className="section-title">

          <h3>
            Resumen de TUMED
          </h3>

          <p>
            Información general registrada
            actualmente en el sistema.
          </p>

        </div>

        <div className="admin-summary-grid">

          {/* FARMACIAS ABIERTAS */}
          <div className="admin-summary-card">

            <span>
              🟢
            </span>

            <div>

              <strong>
                {farmaciasAbiertas.length}
              </strong>

              <p>
                Farmacias abiertas
              </p>

            </div>

          </div>

          {/* FARMACIAS CERRADAS */}
          <div className="admin-summary-card">

            <span>
              🔴
            </span>

            <div>

              <strong>
                {farmacias.length -
                  farmaciasAbiertas.length}
              </strong>

              <p>
                Farmacias cerradas
              </p>

            </div>

          </div>

          {/* FAVORITOS */}
          <div className="admin-summary-card">

            <span>
              ❤️
            </span>

            <div>

              <strong>
                {favoritos.length}
              </strong>

              <p>
                Favoritos registrados
              </p>

            </div>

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
            Distribución de disponibilidad.
          </p>

        </div>

        <div className="admin-status-list">

          <div className="admin-status-item">

            <div className="admin-status-icon">
              ✅
            </div>

            <div className="admin-status-information">

              <strong>
                Medicamentos disponibles
              </strong>

              <p>
                Actualmente disponibles
                para consulta.
              </p>

            </div>

            <strong>
              {medicamentosDisponibles.length}
            </strong>

          </div>

          <div className="admin-status-item">

            <div className="admin-status-icon">
              ❌
            </div>

            <div className="admin-status-information">

              <strong>
                Medicamentos no disponibles
              </strong>

              <p>
                Actualmente no disponibles
                para consulta.
              </p>

            </div>

            <strong>
              {medicamentosNoDisponibles.length}
            </strong>

          </div>

        </div>

      </section>

      {/* FARMACIAS */}
      <section className="dashboard-section">

        <div className="section-title">

          <h3>
            Farmacias registradas
          </h3>

          <p>
            Estado de las farmacias dentro
            de la plataforma.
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