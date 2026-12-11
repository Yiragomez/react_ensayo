import { useProyecto } from "../../context/ProyectoContext";
import "../../admin-cuentas.css";

interface SidebarProps {
  vista: string;
  cambiarVista: (vista: string) => void;
}

export function Sidebar({
  vista,
  cambiarVista,
}: SidebarProps) {
  const { usuario, cuentas } = useProyecto();

  const farmaciasPendientes = cuentas.filter(
    (cuenta) => cuenta.rol === "farmacia" && cuenta.estado === "pendiente"
  ).length;

  return (
    <aside className="sidebar">

      {/* TITULO DEL MENÚ */}
      <div className="sidebar-title">
        <span>☰</span>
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

    </aside>
  );
}