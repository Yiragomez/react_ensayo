import { useProyecto } from "../../context/ProyectoContext";
import { LogoTumed } from "./LogoTumed";
import { SelectorLocalidad } from "./SelectorLocalidad";

interface HeaderProps {
  cambiarVista?: (vista: string) => void;
  /** Estado del menú desplegable (lo controla App). */
  menuAbierto?: boolean;
  alternarMenu?: () => void;
}

export function Header({
  cambiarVista,
  menuAbierto = false,
  alternarMenu,
}: HeaderProps) {
  const {
    usuario,
    notificaciones,
  } = useProyecto();

  const irANotificaciones = () => {
    if (cambiarVista) {
      cambiarVista("notificaciones");
    }
  };

  return (
    <header className="header">

      {/* BOTÓN DEL MENÚ: solo se ve el icono */}
      <button
        type="button"
        className="menu-toggle"
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuAbierto}
        aria-controls="menu-principal"
        onClick={alternarMenu}
      >
        <span aria-hidden="true">{menuAbierto ? "✕" : "☰"}</span>
      </button>

      {/* LOGO */}
      <div className="header-logo">
        <LogoTumed tamano={72} />
        <h1 className="sr-only">TUMED</h1>
      </div>

      {/* UBICACIÓN: al enfocar muestra las localidades de Bogotá */}
      <SelectorLocalidad />

      {/* ALERTAS, USUARIO Y NOTIFICACIONES */}
      <div className="header-user">

        {notificaciones > 0 && (
          <button
            className="alert-pill"
            type="button"
            onClick={irANotificaciones}
          >
            <span aria-hidden="true">🔔</span>
            Tienes {notificaciones}{" "}
            {notificaciones === 1 ? "alerta importante" : "alertas importantes"}
            <span aria-hidden="true">›</span>
          </button>
        )}

        <button
          className="notification-button"
          type="button"
          aria-label={`Notificaciones: ${notificaciones} pendientes`}
          onClick={irANotificaciones}
        >
          <span aria-hidden="true">🔔</span>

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

        <span className="user-avatar" aria-hidden="true">
          {(usuario?.nombre ?? "?").trim().charAt(0).toUpperCase()}
        </span>

      </div>

    </header>
  );
}
