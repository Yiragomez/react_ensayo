import { useProyecto } from "../../context/ProyectoContext";

export function PerfilFarmacia() {
  const {
    usuario,
    farmacias,
  } = useProyecto();

  // Tomamos la primera farmacia como farmacia
  // de demostración del perfil.
  const farmacia = farmacias[0];

  if (!farmacia) {
    return (
      <div className="empty-message">

        <span>
          🏥
        </span>

        <h3>
          No hay información de farmacia
        </h3>

        <p>
          Actualmente no hay una farmacia
          registrada en el sistema.
        </p>

      </div>
    );
  }

  return (
    <div className="pharmacy-profile">

      {/* ENCABEZADO */}
      <div className="page-header">

        <h2>
          Mi perfil de farmacia 🏥
        </h2>

        <p>
          Consulta la información registrada
          de tu farmacia.
        </p>

      </div>

      {/* INFORMACIÓN PRINCIPAL */}
      <section className="profile-card">

        {/* ICONO */}
        <div className="profile-icon">
          🏥
        </div>

        {/* NOMBRE */}
        <div className="profile-main-information">

          <h2>
            {farmacia.nombre}
          </h2>

          <span
            className={
              farmacia.abierta
                ? "open"
                : "closed"
            }
          >
            {farmacia.abierta
              ? "Abierta actualmente"
              : "Cerrada actualmente"}
          </span>

        </div>

      </section>

      {/* DATOS DE LA FARMACIA */}
      <section className="profile-information">

        <div className="section-title">

          <h3>
            Información de la farmacia
          </h3>

          <p>
            Datos registrados en TUMED.
          </p>

        </div>

        <div className="profile-data-grid">

          {/* DIRECCIÓN */}
          <div className="profile-data-item">

            <span>
              📍
            </span>

            <div>

              <small>
                Dirección
              </small>

              <strong>
                {farmacia.direccion}
              </strong>

            </div>

          </div>

          {/* TELÉFONO */}
          <div className="profile-data-item">

            <span>
              📞
            </span>

            <div>

              <small>
                Teléfono
              </small>

              <strong>
                {farmacia.telefono}
              </strong>

            </div>

          </div>

          {/* DISTANCIA */}
          <div className="profile-data-item">

            <span>
              📏
            </span>

            <div>

              <small>
                Distancia
              </small>

              <strong>
                {farmacia.distancia} km
              </strong>

            </div>

          </div>

          {/* ESTADO */}
          <div className="profile-data-item">

            <span>
              🟢
            </span>

            <div>

              <small>
                Estado
              </small>

              <strong>
                {farmacia.abierta
                  ? "Abierta"
                  : "Cerrada"}
              </strong>

            </div>

          </div>

        </div>

      </section>

      {/* USUARIO RESPONSABLE */}
      <section className="profile-account">

        <div className="section-title">

          <h3>
            Cuenta responsable
          </h3>

          <p>
            Información de la cuenta que
            administra esta interfaz.
          </p>

        </div>

        <div className="account-information">

          <div className="account-icon">
            👤
          </div>

          <div>

            <strong>
              {usuario?.nombre}
            </strong>

            <p>
              {usuario?.correo}
            </p>

            <span>
              Rol: {usuario?.rol}
            </span>

          </div>

        </div>

      </section>

      {/* ACCIONES */}
      <div className="profile-actions">

        <a
          href={`tel:${farmacia.telefono.replace(
            /\s/g,
            ""
          )}`}
          className="call-button"
        >
          📞 Contactar farmacia
        </a>

        <a
          href={`https://wa.me/57${farmacia.telefono.replace(
            /\s/g,
            ""
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-button"
        >
          💬 WhatsApp
        </a>

      </div>

    </div>
  );
}