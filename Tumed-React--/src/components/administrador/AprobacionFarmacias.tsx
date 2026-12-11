import { useMemo, useState } from "react";
import { useProyecto, type EstadoCuenta } from "../../context/ProyectoContext";
import { EstadoBadge, formatearFecha } from "./CuentaBadges";

import "../../admin-cuentas.css";

const RUES_BUSQUEDA = "https://www.rues.org.co/buscar/RM/";

const urlRues = (consulta: string) =>
  `${RUES_BUSQUEDA}${encodeURIComponent(consulta.trim())}`;

const FILTROS: Array<{ id: EstadoCuenta; etiqueta: string }> = [
  { id: "pendiente", etiqueta: "Pendientes" },
  { id: "activa", etiqueta: "Aprobadas" },
  { id: "rechazada", etiqueta: "Rechazadas" },
];

export function AprobacionFarmacias() {
  const { cuentas, resolverFarmacia } = useProyecto();

  const [filtro, setFiltro] = useState<EstadoCuenta>("pendiente");
  const [seleccionadaId, setSeleccionadaId] = useState<number | null>(null);
  const [consulta, setConsulta] = useState("");
  const [consultaActiva, setConsultaActiva] = useState("");
  const [observacion, setObservacion] = useState("");
  const [aviso, setAviso] = useState("");

  const farmacias = useMemo(
    () => cuentas.filter((cuenta) => cuenta.rol === "farmacia"),
    [cuentas]
  );

  const lista = useMemo(
    () =>
      farmacias
        .filter((cuenta) => cuenta.estado === filtro)
        .sort((a, b) => b.fechaRegistro.localeCompare(a.fechaRegistro)),
    [farmacias, filtro]
  );

  const seleccionada = farmacias.find((cuenta) => cuenta.id === seleccionadaId);

  const abrir = (id: number) => {
    const cuenta = farmacias.find((item) => item.id === id);

    if (!cuenta) {
      return;
    }

    setSeleccionadaId(id);
    setConsulta(cuenta.nombre);
    setConsultaActiva(cuenta.nombre);
    setObservacion(cuenta.observacion ?? "");
    setAviso("");
  };

  const volver = () => {
    setSeleccionadaId(null);
  };

  const resolver = (estado: "activa" | "rechazada") => {
    if (!seleccionada) {
      return;
    }

    resolverFarmacia(seleccionada.id, estado, observacion);
    setAviso(
      estado === "activa"
        ? `Aprobaste a ${seleccionada.nombre}. Ya puede iniciar sesión.`
        : `Rechazaste a ${seleccionada.nombre}.`
    );
    setSeleccionadaId(null);
  };

  /* ---------- Vista de revisión ---------- */
  if (seleccionada) {
    return (
      <div className="adm-page">
        <div className="adm-review-head">
          <div className="page-header" style={{ marginBottom: 0 }}>
            <h2>Verificar farmacia ✅</h2>
            <p>Confirma en el RUES que la droguería existe antes de aprobarla.</p>
          </div>

          <button type="button" className="adm-btn" onClick={volver}>
            ← Volver a la lista
          </button>
        </div>

        <div className="adm-review-grid">
          <section className="adm-section">
            <h3 style={{ color: "#1976a3", marginBottom: 14 }}>
              {seleccionada.nombre}
            </h3>

            <dl className="adm-dl" style={{ gridTemplateColumns: "100px 1fr" }}>
              <dt>Correo</dt>
              <dd>{seleccionada.correo}</dd>
              <dt>Teléfono</dt>
              <dd>{seleccionada.telefono || "—"}</dd>
              <dt>Dirección</dt>
              <dd>{seleccionada.ubicacion || "—"}</dd>
              <dt>Registro</dt>
              <dd>{formatearFecha(seleccionada.fechaRegistro)}</dd>
              <dt>Estado</dt>
              <dd>
                <EstadoBadge estado={seleccionada.estado} />
              </dd>
            </dl>

            <div className="adm-form" style={{ marginTop: 18 }}>
              <label>
                Observaciones de la verificación
                <textarea
                  value={observacion}
                  onChange={(e) => setObservacion(e.target.value)}
                  placeholder="Ej.: Matrícula mercantil verificada en el RUES"
                />
              </label>
            </div>

            <div className="adm-actions" style={{ marginTop: 16 }}>
              {seleccionada.estado !== "activa" && (
                <button
                  type="button"
                  className="adm-btn adm-btn-ok"
                  onClick={() => resolver("activa")}
                >
                  ✅ Confirmar y aprobar
                </button>
              )}
              {seleccionada.estado !== "rechazada" && (
                <button
                  type="button"
                  className="adm-btn adm-btn-danger"
                  onClick={() => resolver("rechazada")}
                >
                  ❌ Rechazar
                </button>
              )}
            </div>
          </section>

          <section className="adm-section">
            <form
              className="adm-rues-bar"
              onSubmit={(e) => {
                e.preventDefault();
                if (consulta.trim()) {
                  setConsultaActiva(consulta.trim());
                }
              }}
            >
              <input
                className="adm-search"
                value={consulta}
                onChange={(e) => setConsulta(e.target.value)}
                placeholder="Nombre de la droguería a buscar en el RUES"
                aria-label="Buscar en el RUES"
              />
              <button type="submit" className="adm-btn adm-btn-primary">
                🔍 Buscar en RUES
              </button>
              <a
                className="adm-link-btn"
                href={urlRues(consultaActiva || consulta)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir en pestaña nueva ↗
              </a>
            </form>

            <div className="adm-note" style={{ marginTop: 0, marginBottom: 10 }}>
              Si el recuadro aparece vacío o con error, el RUES no permite
              mostrarse dentro de otra página: usa «Abrir en pestaña nueva»,
              verifica allí y vuelve a esta pantalla para aprobar o rechazar.
            </div>

            <iframe
              key={consultaActiva}
              className="adm-rues-frame"
              title="Registro Único Empresarial y Social (RUES)"
              src={urlRues(consultaActiva)}
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </section>
        </div>
      </div>
    );
  }

  /* ---------- Lista ---------- */
  return (
    <div className="adm-page">
      <div className="page-header">
        <h2>Aprobación de farmacias ✅</h2>
        <p>
          Revisa las droguerías recién registradas y confírmalas con el RUES
          antes de habilitar su acceso.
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
            {FILTROS.map(({ id, etiqueta }) => (
              <button
                key={id}
                type="button"
                className={"adm-tab" + (filtro === id ? " adm-tab-active" : "")}
                onClick={() => setFiltro(id)}
              >
                {etiqueta} ({farmacias.filter((c) => c.estado === id).length})
              </button>
            ))}
          </div>
        </div>

        {lista.length === 0 ? (
          <div className="adm-empty">
            {filtro === "pendiente"
              ? "No hay farmacias pendientes de aprobación. 🎉"
              : "No hay farmacias en este estado."}
          </div>
        ) : (
          <div className="adm-list">
            {lista.map((cuenta) => (
              <article className="adm-card" key={cuenta.id}>
                <div className="adm-card-icon">🏥</div>

                <div className="adm-card-info">
                  <h3>{cuenta.nombre}</h3>
                  <p>📧 {cuenta.correo}</p>
                  <p>
                    📞 {cuenta.telefono || "Sin teléfono"} · 📍{" "}
                    {cuenta.ubicacion || "Sin dirección"}
                  </p>
                  <p>Registrada: {formatearFecha(cuenta.fechaRegistro)}</p>
                </div>

                <EstadoBadge estado={cuenta.estado} />

                <div className="adm-actions">
                  <button
                    type="button"
                    className="adm-btn adm-btn-primary"
                    onClick={() => abrir(cuenta.id)}
                  >
                    Verificar en RUES
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
