import { useProyecto } from "../../context/ProyectoContext";

export function PerfilUsuario() {
  const { usuario } = useProyecto();

  return (
    <div className="profile-page">
      <div className="page-header">
        <h2>Mi perfil 👤</h2>
        <p>Consulta tu información personal y tus preferencias.</p>
      </div>

      <section className="profile-card">
        <div className="profile-icon">👤</div>

        <div className="profile-main-information">
          <h2>{usuario?.nombre}</h2>
          <span className="open">Cuenta activa</span>
        </div>
      </section>

      <section className="profile-information">
        <div className="section-title">
          <h3>Información personal</h3>
          <p>Detalles de la cuenta registrada.</p>
        </div>

        <div className="profile-data-grid">
          <div className="profile-data-item">
            <span>📧</span>
            <div>
              <small>Correo</small>
              <strong>{usuario?.correo}</strong>
            </div>
          </div>

          <div className="profile-data-item">
            <span>🏷️</span>
            <div>
              <small>Rol</small>
              <strong>{usuario?.rol}</strong>
            </div>
          </div>

          <div className="profile-data-item">
            <span>📍</span>
            <div>
              <small>Ubicación</small>
              <strong>Bogotá, Colombia</strong>
            </div>
          </div>

          <div className="profile-data-item">
            <span>🩺</span>
            <div>
              <small>Plan</small>
              <strong>Premium</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
