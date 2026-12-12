import { useEffect } from "react";
import { useProyecto } from "../../context/ProyectoContext";
import { LogoTumed } from "./LogoTumed";
import "../../admin-cuentas.css";

interface SidebarProps {
  vista: string;
  cambiarVista: (vista: string) => void;
  /** Menú desplegable: abierto o cerrado. */
  abierto?: boolean;
  cerrar?: () => void;
}

export function Sidebar({
  vista,
  cambiarVista,
  abierto = false,
  cerrar,
}: SidebarProps) {
  const { usuario, cuentas, logout } = useProyecto();

  // Esc cierra el menú (accesibilidad por teclado)
  useEffect(() => {
    if (!abierto || !cerrar) {
      return;
    }

    const alPresionar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        cerrar();
      }
    };

    document.addEventListener("keydown", alPresionar);
    return () => document.removeEventListener("keydown", alPresionar);
  }, [abierto, cerrar]);

  const farmaciasPendientes = cuentas.filter(
    (cuenta) => cuenta.rol === "farmacia" && cuenta.estado === "pendiente"
  ).length;

  return (
    <>
    {/* FONDO OSCURO: al tocarlo se cierra el menú */}
    <div
      className={abierto ? "sidebar-overlay is-open" : "sidebar-overlay"}
      onClick={cerrar}
      aria-hidden="true"
    />

    <aside
      id="menu-principal"
      className={abierto ? "sidebar sidebar-drawer is-open" : "sidebar sidebar-drawer"}
      aria-label="Menú principal"
      // inert: cerrado no se puede enfocar con el teclado
      inert={!abierto}
    >

      {/* LOGO Y TITULO DEL MENÚ */}
      <div className="sidebar-title">
        <LogoTumed tamano={96} />
        <strong>Menú</strong>
      </div>

      {/* ========================= */}
      {/* MENÚ DEL USUARIO */}
      {/* ========================= */}

      {usuario?.rol === "cliente" && (
        <>
          <button
            type="button"
            className={
              vista === "inicio"
                ? "menu-active"
                : ""
            }
            onClick={() => cambiarVista("inicio")}
          >
            🏠 Inicio
          </button>

          <button
            type="button"
            className={
              vista === "buscar"
                ? "menu-active"
                : ""
            }
            onClick={() => cambiarVista("buscar")}
          >
            🔍 Buscar medicamento
          </button>

          <button
            type="button"
            className={
              vista === "favoritos"
                ? "menu-active"
                : ""
            }
            onClick={() => cambiarVista("favoritos")}
          >
            ❤️ Favoritos
          </button>

          <button
            type="button"
            className={
              vista === "perfil-usuario"
                ? "menu-active"
                : ""
            }
            onClick={() => cambiarVista("perfil-usuario")}
          >
            👤 Mi perfil
          </button>

          <button
            type="button"
            className={
              vista === "ofertas"
                ? "menu-active"
                : ""
            }
            onClick={() => cambiarVista("ofertas")}
          >
            🏷️ Ofertas
          </button>

          <button
            type="button"
            className={
              vista === "contacto"
                ? "menu-active"
                : ""
            }
            onClick={() => cambiarVista("contacto")}
          >
            📞 Contacto
          </button>

          <button
            type="button"
            className={
              vista === "farmacias"
                ? "menu-active"
                : ""
            }
            onClick={() => cambiarVista("farmacias")}
          >
            🏥 Farmacias cercanas
          </button>

          <button
            type="button"
            className={
              vista === "notificaciones"
                ? "menu-active"
                : ""
            }
            onClick={() => cambiarVista("notificaciones")}
          >
            🔔 Notificaciones
          </button>
        </>
      )}

      {/* ========================= */}
      {/* MENÚ DE FARMACIA */}
      {/* ========================= */}

      {usuario?.rol === "farmacia" && (
        <>
          <button
            type="button"
            className={
              vista === "dashboard-farmacia"
                ? "menu-active"
                : ""
            }
            onClick={() =>
              cambiarVista("dashboard-farmacia")
            }
          >
            📊 Dashboard
          </button>

          <button
            type="button"
            className={
              vista === "inventario"
                ? "menu-active"
                : ""
            }
            onClick={() =>
              cambiarVista("inventario")
            }
          >
            💊 Inventario
          </button>

          <button
            type="button"
            className={
              vista === "disponibilidad"
                ? "menu-active"
                : ""
            }
            onClick={() =>
              cambiarVista("disponibilidad")
            }
          >
            📦 Disponibilidad
          </button>

          <button
            type="button"
            className={
              vista === "perfil-farmacia"
                ? "menu-active"
                : ""
            }
            onClick={() =>
              cambiarVista("perfil-farmacia")
            }
          >
            🏥 Mi perfil
          </button>
        </>
      )}

      {/* ========================= */}
      {/* MENÚ DEL ADMINISTRADOR */}
      {/* ========================= */}

      {usuario?.rol === "administrador" && (
        <>
          <button
            type="button"
            className={
              vista === "dashboard-admin"
                ? "menu-active"
                : ""
            }
            onClick={() =>
              cambiarVista("dashboard-admin")
            }
          >
            📊 Dashboard
          </button>

          <button
            type="button"
            className={
              vista === "gestion-medicamentos"
                ? "menu-active"
                : ""
            }
            onClick={() =>
              cambiarVista("gestion-medicamentos")
            }
          >
            💊 Medicamentos
          </button>

          <button
            type="button"
            className={
              vista === "gestion-farmacias"
                ? "menu-active"
                : ""
            }
            onClick={() =>
              cambiarVista("gestion-farmacias")
            }
          >
            🏥 Farmacias
          </button>

          <button
            type="button"
            className={
              vista === "gestion-usuarios"
                ? "menu-active"
                : ""
            }
            onClick={() =>
              cambiarVista("gestion-usuarios")
            }
          >
            👤 Usuarios
          </button>

          <button
            type="button"
            className={
              vista === "gestion-roles"
                ? "menu-active"
                : ""
            }
            onClick={() =>
              cambiarVista("gestion-roles")
            }
          >
            🛡️ Roles
          </button>

          <button
            type="button"
            className={
              vista === "aprobar-farmacias"
                ? "menu-active"
                : ""
            }
            onClick={() =>
              cambiarVista("aprobar-farmacias")
            }
          >
            ✅ Aprobaciones
            {farmaciasPendientes > 0 && (
              <span className="adm-badge-count">
                {farmaciasPendientes}
              </span>
            )}
          </button>
        </>
      )}

      {/* CERRAR SESIÓN */}
      <button
        type="button"
        className="sidebar-logout"
        onClick={logout}
      >
        🚪 Cerrar sesión
      </button>

    </aside>
    </>
  );
}