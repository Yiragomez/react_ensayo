import { useEffect, useMemo, useState } from "react";
import { useProyecto, type Cuenta } from "../context/ProyectoContext";
import {
  EstadoBadge,
  RolBadge,
  formatearFecha,
} from "./administrador/CuentaBadges";

import "../admin-cuentas.css";

type Pestana = "cliente" | "farmacia";

type Accion =
  | { tipo: "ver"; cuenta: Cuenta }
  | { tipo: "editar"; cuenta: Cuenta }
  | { tipo: "eliminar"; cuenta: Cuenta }
  | null;

export function GestionUsuarios() {
  const { cuentas, actualizarCuenta, eliminarCuenta } = useProyecto();

  const [pestana, setPestana] = useState<Pestana>("cliente");
  const [busqueda, setBusqueda] = useState("");
  const [accion, setAccion] = useState<Accion>(null);
  const [aviso, setAviso] = useState("");

  const usuarios = useMemo(
    () => cuentas.filter((cuenta) => cuenta.rol === "cliente"),
    [cuentas]
  );
  const farmacias = useMemo(
    () => cuentas.filter((cuenta) => cuenta.rol === "farmacia"),
    [cuentas]
  );
  const pendientes = farmacias.filter((cuenta) => cuenta.estado === "pendiente").length;

  const lista = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    const base = pestana === "cliente" ? usuarios : farmacias;

    return [...base]
      .filter(
        (cuenta) =>
          !texto ||
          cuenta.nombre.toLowerCase().includes(texto) ||
          cuenta.correo.toLowerCase().includes(texto) ||
          cuenta.ubicacion.toLowerCase().includes(texto)
      )
      .sort((a, b) => b.fechaRegistro.localeCompare(a.fechaRegistro));
  }, [pestana, busqueda, usuarios, farmacias]);

  const cerrar = () => setAccion(null);

  return (
    <div className="adm-page">
      <div className="page-header">
        <h2>Gestión de usuarios 👤</h2>
        <p>
          Consulta, modifica o elimina las cuentas de usuarios y farmacias
          creadas en TUMED.
        </p>
      </div>

      {aviso && (
        <div className="adm-aviso" role="status">
          {aviso}
        </div>
      )}

      <section className="adm-summary">
        <div className="admin-summary-card">
          <span>👤</span>
          <div>
            <small>Usuarios creados</small>
            <strong>{usuarios.length}</strong>
          </div>
        </div>
        <div className="admin-summary-card">
          <span>🏥</span>
          <div>
            <small>Farmacias creadas</small>
            <strong>{farmacias.length}</strong>
          </div>
        </div>
        <div className="admin-summary-card">
          <span>⏳</span>
          <div>
            <small>Farmacias por aprobar</small>
            <strong>{pendientes}</strong>
          </div>
        </div>
      </section>

      <section className="adm-section">
        <div className="adm-toolbar">
          <div className="adm-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={pestana === "cliente"}
              className={"adm-tab" + (pestana === "cliente" ? " adm-tab-active" : "")}
              onClick={() => setPestana("cliente")}
            >
              👤 Usuarios ({usuarios.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pestana === "farmacia"}
              className={"adm-tab" + (pestana === "farmacia" ? " adm-tab-active" : "")}
              onClick={() => setPestana("farmacia")}
            >
              🏥 Farmacias / droguerías ({farmacias.length})
            </button>
          </div>

          <input
            className="adm-search"
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre, correo o ubicación"
            aria-label="Buscar cuentas"
          />
        </div>

        {lista.length === 0 ? (
          <div className="adm-empty">
            {busqueda
              ? "No hay cuentas que coincidan con la búsqueda."
              : pestana === "cliente"
              ? "Aún no hay usuarios creados."
              : "Aún no hay farmacias creadas."}
          </div>
        ) : (
          <div className="adm-list">
            {lista.map((cuenta) => (
              <article className="adm-card" key={cuenta.id}>
                <div className="adm-card-icon">
                  {cuenta.rol === "farmacia" ? "🏥" : "👤"}
                </div>

                <div className="adm-card-info">
                  <h3>{cuenta.nombre}</h3>
                  <p>📧 {cuenta.correo}</p>
                  <p>
                    📞 {cuenta.telefono || "Sin teléfono"} · 📍{" "}
                    {cuenta.ubicacion || "Sin ubicación"}
                  </p>
                  <p>Registrado: {formatearFecha(cuenta.fechaRegistro)}</p>
                </div>

                <EstadoBadge estado={cuenta.estado} />

                <div className="adm-actions">
                  <button
                    type="button"
                    className="adm-btn"
                    onClick={() => setAccion({ tipo: "ver", cuenta })}
                  >
                    Ver
                  </button>
                  <button
                    type="button"
                    className="adm-btn"
                    onClick={() => setAccion({ tipo: "editar", cuenta })}
                  >
                    Modificar
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn-danger"
                    onClick={() => setAccion({ tipo: "eliminar", cuenta })}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {accion?.tipo === "ver" && (
        <Modal onClose={cerrar}>
          <h3>Información de la cuenta</h3>
          <dl className="adm-dl">
            <dt>Nombre</dt>
            <dd>{accion.cuenta.nombre}</dd>
            <dt>Correo</dt>
            <dd>{accion.cuenta.correo}</dd>
            <dt>Teléfono</dt>
            <dd>{accion.cuenta.telefono || "—"}</dd>
            <dt>Ubicación</dt>
            <dd>{accion.cuenta.ubicacion || "—"}</dd>
            <dt>Tipo de cuenta</dt>
            <dd>
              <RolBadge rol={accion.cuenta.rol} />
            </dd>
            <dt>Estado</dt>
            <dd>
              <EstadoBadge estado={accion.cuenta.estado} />
            </dd>
            <dt>Fecha de registro</dt>
            <dd>{formatearFecha(accion.cuenta.fechaRegistro)}</dd>
            <dt>Identificador</dt>
            <dd>{accion.cuenta.id}</dd>
            <dt>Observaciones</dt>
            <dd>{accion.cuenta.observacion || "—"}</dd>
          </dl>
          <div className="adm-modal-actions">
            <button type="button" className="adm-btn" onClick={cerrar}>
              Cerrar
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-primary"
              onClick={() => setAccion({ tipo: "editar", cuenta: accion.cuenta })}
            >
              Modificar
            </button>
          </div>
        </Modal>
      )}

      {accion?.tipo === "editar" && (
        <FormularioEdicion
          cuenta={accion.cuenta}
          onCancel={cerrar}
          onSave={(cambios) => {
            const resultado = actualizarCuenta(accion.cuenta.id, cambios);

            if (!resultado.ok) {
              return resultado.mensaje;
            }

            setAviso(`Se actualizó la cuenta de ${cambios.nombre}.`);
            cerrar();
          }}
        />
      )}

      {accion?.tipo === "eliminar" && (
        <Modal onClose={cerrar}>
          <h3>Eliminar cuenta</h3>
          <p style={{ lineHeight: 1.5 }}>
            ¿Seguro que quieres eliminar la cuenta de{" "}
            <strong>{accion.cuenta.nombre}</strong> ({accion.cuenta.correo})?
            Esta acción no se puede deshacer.
          </p>
          <div className="adm-modal-actions">
            <button type="button" className="adm-btn" onClick={cerrar}>
              Cancelar
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-danger"
              onClick={() => {
                eliminarCuenta(accion.cuenta.id);
                setAviso(`Se eliminó la cuenta de ${accion.cuenta.nombre}.`);
                cerrar();
              }}
            >
              Sí, eliminar
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  useEffect(() => {
    const alPulsar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", alPulsar);
    return () => window.removeEventListener("keydown", alPulsar);
  }, [onClose]);

  return (
    <div className="adm-backdrop" onClick={onClose}>
      <div
        className="adm-modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

function FormularioEdicion({
  cuenta,
  onCancel,
  onSave,
}: {
  cuenta: Cuenta;
  onCancel: () => void;
  onSave: (cambios: {
    nombre: string;
    correo: string;
    telefono: string;
    ubicacion: string;
    observacion: string;
  }) => string | void;
}) {
  const [form, setForm] = useState({
    nombre: cuenta.nombre,
    correo: cuenta.correo,
    telefono: cuenta.telefono,
    ubicacion: cuenta.ubicacion,
    observacion: cuenta.observacion ?? "",
  });
  const [error, setError] = useState("");

  const cambiar = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((actual) => ({ ...actual, [e.target.name]: e.target.value }));
    setError("");
  };

  return (
    <Modal onClose={onCancel}>
      <h3>Modificar cuenta</h3>
      <form
        className="adm-form"
        onSubmit={(e) => {
          e.preventDefault();
          const mensaje = onSave({ ...form, nombre: form.nombre.trim() });
          if (mensaje) setError(mensaje);
        }}
      >
        <label>
          {cuenta.rol === "farmacia" ? "Nombre de la farmacia" : "Nombre completo"}
          <input name="nombre" value={form.nombre} onChange={cambiar} required />
        </label>
        <label>
          Correo electrónico
          <input
            name="correo"
            type="email"
            value={form.correo}
            onChange={cambiar}
            required
          />
        </label>
        <label>
          Teléfono
          <input name="telefono" value={form.telefono} onChange={cambiar} />
        </label>
        <label>
          Ubicación
          <input name="ubicacion" value={form.ubicacion} onChange={cambiar} />
        </label>
        <label>
          Observaciones
          <textarea
            name="observacion"
            value={form.observacion}
            onChange={cambiar}
          />
        </label>

        {error && <div className="adm-aviso adm-aviso-error">{error}</div>}

        <div className="adm-modal-actions">
          <button type="button" className="adm-btn" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="adm-btn adm-btn-primary">
            Guardar cambios
          </button>
        </div>
      </form>
    </Modal>
  );
}
