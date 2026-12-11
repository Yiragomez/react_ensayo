import { useMemo, useState } from "react";
import { useProyecto } from "../../context/ProyectoContext";
import {
  ETIQUETA_ROL,
  EstadoBadge,
  RolBadge,
} from "./CuentaBadges";

import "../../admin-cuentas.css";

type RolAsignable = "cliente" | "farmacia";
type Filtro = "todos" | RolAsignable;

export function GestionRoles() {
  const { cuentas, cambiarRolCuenta } = useProyecto();

  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [seleccion, setSeleccion] = useState<Record<number, RolAsignable>>({});
  const [aviso, setAviso] = useState("");

  const lista = useMemo(
    () =>
      [...cuentas]
        .filter((cuenta) => filtro === "todos" || cuenta.rol === filtro)
        .sort((a, b) => b.fechaRegistro.localeCompare(a.fechaRegistro)),
    [cuentas, filtro]
  );

  const aplicar = (id: number, nombre: string, actual: string, nuevo: RolAsignable) => {
    const confirmado = window.confirm(
      `¿Cambiar a "${nombre}" de ${actual} a ${ETIQUETA_ROL[nuevo]}?` +
        (nuevo === "farmacia"
          ? "\n\nQuedará pendiente de aprobación hasta que la verifiques."
          : "")
    );

    if (!confirmado) {
      return;
    }

    cambiarRolCuenta(id, nuevo);
    setSeleccion((actualSel) => {
      const copia = { ...actualSel };
      delete copia[id];
      return copia;
    });
    setAviso(`${nombre} ahora es ${ETIQUETA_ROL[nuevo]}.`);
  };

  return (
    <div className="adm-page">
      <div className="page-header">
        <h2>Gestión de roles 🛡️</h2>
        <p>
          Reclasifica las cuentas: por ejemplo, un registro que se creó como
          farmacia pero en realidad es un usuario, o al revés.
        </p>
      </div>

      {aviso && (
        <div className="adm-aviso" role="status">
          {aviso}
        </div>
      )}

      <section className="adm-section">
        <div className="adm-toolbar">
          <div className="adm-tabs">
            {(
              [
                ["todos", "Todos"],
                ["cliente", "Usuarios"],
                ["farmacia", "Farmacias"],
              ] as const
            ).map(([id, etiqueta]) => (
              <button
                key={id}
                type="button"
                className={"adm-tab" + (filtro === id ? " adm-tab-active" : "")}
                onClick={() => setFiltro(id)}
              >
                {etiqueta}
              </button>
            ))}
          </div>
        </div>

        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol actual</th>
                <th>Estado</th>
                <th>Nuevo rol</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {lista.map((cuenta) => {
                const nuevo =
                  seleccion[cuenta.id] ??
                  (cuenta.rol === "farmacia" ? "farmacia" : "cliente");

                return (
                  <tr key={cuenta.id}>
                    <td>
                      <strong>{cuenta.nombre}</strong>
                    </td>
                    <td>{cuenta.correo}</td>
                    <td>
                      <RolBadge rol={cuenta.rol} />
                    </td>
                    <td>
                      <EstadoBadge estado={cuenta.estado} />
                    </td>
                    <td>
                      {cuenta.protegida ? (
                        <small>Cuenta protegida</small>
                      ) : (
                        <select
                          className="adm-select"
                          aria-label={`Nuevo rol de ${cuenta.nombre}`}
                          value={nuevo}
                          onChange={(e) =>
                            setSeleccion((actual) => ({
                              ...actual,
                              [cuenta.id]: e.target.value as RolAsignable,
                            }))
                          }
                        >
                          <option value="cliente">Usuario</option>
                          <option value="farmacia">Farmacia</option>
                        </select>
                      )}
                    </td>
                    <td>
                      {!cuenta.protegida && (
                        <button
                          type="button"
                          className="adm-btn adm-btn-primary"
                          disabled={nuevo === cuenta.rol}
                          onClick={() =>
                            aplicar(
                              cuenta.id,
                              cuenta.nombre,
                              ETIQUETA_ROL[cuenta.rol],
                              nuevo
                            )
                          }
                        >
                          Aplicar cambio
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {lista.length === 0 && (
            <div className="adm-empty">No hay cuentas en esta clasificación.</div>
          )}
        </div>

        <div className="adm-note">
          Al pasar una cuenta a <strong>Farmacia</strong> queda pendiente de
          aprobación (la verificas en «Aprobaciones»). Al pasarla a{" "}
          <strong>Usuario</strong> queda activa de inmediato. La cuenta de
          administrador está protegida y no se puede reclasificar.
        </div>
      </section>
    </div>
  );
}
