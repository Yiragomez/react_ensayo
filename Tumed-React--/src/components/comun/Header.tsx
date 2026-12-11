import { useProyecto } from "../../context/ProyectoContext";

interface HeaderProps {
  cambiarVista?: (vista: string) => void;
}

export function Header({ cambiarVista }: HeaderProps) {
  const {
    usuario,
    ubicacion,
    notificaciones,
    setUbicacion,
    logout,
  } = useProyecto();

  return (
    <header className="header">

      {/* LOGO */}
      <div className="header-logo">
        <h1>TUMED</h1>
        <span>Tu salud, más cerca</span>
      </div>

      {/* UBICACIÓN */}
      <div className="header-location">
        <span className="location-icon">📍</span>

        <input
          type="text"
          value={ubicacion}
          onChange={(e) => setUbicacion(e.target.value)}
          placeholder="Ingresa tu ubicación"
        />
      </div>

      {/* USUARIO Y NOTIFICACIONES */}
      <div className="header-user">

        <button
          className="notification-button"
          type="button"
          onClick={() => {
            if (cambiarVista) {
              cambiarVista("notificaciones");
            }
          }}
        >
          🔔

          <span className="notification-number">
            {notificaciones}
          </span>
        </button>

        <div className="user-info">

          <strong>
            {usuario?.nombre}
          </strong>

          <small>
            {usuario?.rol}
          </small>

        </div>

        <div style={{ marginLeft: "12px" }}>
          <button
            type="button"
            onClick={logout}
            style={{
              border: "1px solid #d7dbe5",
              background: "#fff",
              color: "#546e7a",
              borderRadius: "8px",
              padding: "6px 10px",
              fontSize: "11px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Cerrar sesión
          </button>
        </div>

      </div>

    </header>
  );
}