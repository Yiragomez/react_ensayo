import type { Cuenta, EstadoCuenta } from "../../context/ProyectoContext";

export const ETIQUETA_ROL: Record<Cuenta["rol"], string> = {
  cliente: "Usuario",
  farmacia: "Farmacia",
  administrador: "Administrador",
};

const ETIQUETA_ESTADO: Record<EstadoCuenta, string> = {
  activa: "Activa",
  pendiente: "Pendiente de aprobación",
  rechazada: "Rechazada",
};

export function EstadoBadge({ estado }: { estado: EstadoCuenta }) {
  return (
    <span className={`adm-badge adm-badge-${estado}`}>
      {ETIQUETA_ESTADO[estado]}
    </span>
  );
}

export function RolBadge({ rol }: { rol: Cuenta["rol"] }) {
  return <span className="adm-badge adm-badge-rol">{ETIQUETA_ROL[rol]}</span>;
}

export function formatearFecha(iso: string) {
  const fecha = new Date(iso);

  if (Number.isNaN(fecha.getTime())) {
    return "—";
  }

  return fecha.toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
