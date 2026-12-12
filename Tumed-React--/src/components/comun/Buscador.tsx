import { useId, useState } from "react";
import { useProyecto } from "../../context/ProyectoContext";
import { useNavegacionLista } from "../../hooks/useNavegacionLista";
import { buscarSugerencias } from "../../utils/busquedaMedicamentos";
import { normalizarTexto } from "../../utils/textoUtils";

interface BuscadorProps {
  /**
   * Se ejecuta al presionar "Buscar" cuando hay varios resultados.
   * Permite llevar a la persona a la pantalla de resultados.
   */
  alBuscar?: () => void;
}

export function Buscador({ alBuscar }: BuscadorProps) {
  const {
    busqueda,
    setBusqueda,
    catalogoMedicamentos,
    busquedasRecientes,
    seleccionarMedicamento,
  } = useProyecto();

  const idLista = useId();
  const [abierto, setAbierto] = useState(false);

  const sugerencias = buscarSugerencias(busqueda, catalogoMedicamentos);
  const mostrarRecientes = busqueda.trim() === "";

  // Lo que se puede elegir: sugerencias o, si no se escribió nada, recientes.
  const totalOpciones = mostrarRecientes
    ? busquedasRecientes.length
    : sugerencias.length;

  /** Lleva a la descripción del medicamento elegido. */
  const abrirMedicamento = (indice: number) => {
    if (mostrarRecientes) {
      setBusqueda(busquedasRecientes[indice]);
      setAbierto(true);
      return;
    }

    const elegido = sugerencias[indice]?.medicamento;

    if (!elegido) {
      return;
    }

    setBusqueda(elegido.nombre);
    setAbierto(false);
    seleccionarMedicamento(elegido);
  };

  /** Botón "Buscar" o tecla Enter sin una opción marcada. */
  const ejecutarBusqueda = () => {
    const texto = normalizarTexto(busqueda);

    if (!texto) {
      setAbierto(true);
      return;
    }

    const directos = sugerencias.filter((s) => s.tipo === "directo");
    const exacto = directos.find(
      (s) => normalizarTexto(s.medicamento.nombre) === texto
    );

    // Una sola coincidencia (o nombre exacto): se abre su descripción.
    if (exacto || directos.length === 1) {
      const elegido = (exacto ?? directos[0]).medicamento;
      setAbierto(false);
      seleccionarMedicamento(elegido);
      return;
    }

    setAbierto(false);
    alBuscar?.();
  };

  const { indiceActivo, setIndiceActivo, manejarTecla } = useNavegacionLista(
    totalOpciones,
    abrirMedicamento,
    () => setAbierto(false)
  );

  const hayLista = abierto && (mostrarRecientes
    ? busquedasRecientes.length > 0
    : true);

  return (
    <div
      className="search-wrapper"
      onBlur={(evento) => {
        if (!evento.currentTarget.contains(evento.relatedTarget)) {
          setAbierto(false);
        }
      }}
    >
      <div className="search-box">

        <span className="search-icon" aria-hidden="true">
          🔍
        </span>

        <input
          type="text"
          role="combobox"
          aria-label="¿Qué medicamento necesitas?"
          aria-expanded={hayLista}
          aria-controls={idLista}
          aria-autocomplete="list"
          aria-activedescendant={
            indiceActivo >= 0 ? `${idLista}-${indiceActivo}` : undefined
          }
          autoComplete="off"
          value={busqueda}
          onFocus={() => setAbierto(true)}
          onChange={(e) => {
            setBusqueda(e.target.value);
            setAbierto(true);
            setIndiceActivo(-1);
          }}
          onKeyDown={(evento) => {
            if (evento.key === "Enter" && indiceActivo < 0) {
              evento.preventDefault();
              ejecutarBusqueda();
              return;
            }
            manejarTecla(evento);
          }}
          placeholder="¿Qué medicamento necesitas?"
        />

        {busqueda && (
          <button
            type="button"
            className="clear-search"
            aria-label="Borrar búsqueda"
            onClick={() => {
              setBusqueda("");
              setIndiceActivo(-1);
            }}
          >
            ✕
          </button>
        )}

        <button
          type="button"
          className="search-submit"
          onClick={ejecutarBusqueda}
        >
          Buscar
        </button>

      </div>

      {hayLista && (
        <ul
          id={idLista}
          role="listbox"
          aria-label="Sugerencias de medicamentos"
          className="suggestions-list"
        >
          {mostrarRecientes ? (
            <>
              <li className="suggestions-heading" role="presentation">
                Búsquedas recientes
              </li>

              {busquedasRecientes.map((reciente, indice) => (
                <li
                  key={reciente}
                  id={`${idLista}-${indice}`}
                  role="option"
                  aria-selected={indice === indiceActivo}
                  className={
                    indice === indiceActivo
                      ? "suggestion-item is-active"
                      : "suggestion-item"
                  }
                  onMouseDown={(evento) => evento.preventDefault()}
                  onClick={() => abrirMedicamento(indice)}
                  onMouseEnter={() => setIndiceActivo(indice)}
                >
                  <span aria-hidden="true">🕘</span>
                  <span>{reciente}</span>
                </li>
              ))}
            </>
          ) : sugerencias.length === 0 ? (
            <li className="suggestions-empty" role="presentation">
              No encontramos medicamentos con “{busqueda.trim()}”. Revisa
              cómo está escrito o prueba con otro nombre.
            </li>
          ) : (
            <>
              <li className="suggestions-heading" role="presentation">
                {sugerencias.length === 1
                  ? "1 medicamento sugerido"
                  : `${sugerencias.length} medicamentos sugeridos`}
              </li>

              {sugerencias.map((sugerencia, indice) => (
                <li
                  key={sugerencia.medicamento.id}
                  id={`${idLista}-${indice}`}
                  role="option"
                  aria-selected={indice === indiceActivo}
                  className={
                    (indice === indiceActivo
                      ? "suggestion-item is-active"
                      : "suggestion-item") +
                    (sugerencia.tipo === "relacionado" ? " is-related" : "")
                  }
                  onMouseDown={(evento) => evento.preventDefault()}
                  onClick={() => abrirMedicamento(indice)}
                  onMouseEnter={() => setIndiceActivo(indice)}
                >
                  <span className="suggestion-thumb" aria-hidden="true">
                    {sugerencia.medicamento.imagen ? (
                      <img
                        src={sugerencia.medicamento.imagen}
                        alt=""
                        onError={(e) => (e.currentTarget.style.display = "none")}
                      />
                    ) : (
                      "💊"
                    )}
                  </span>

                  <span className="suggestion-text">
                    <strong>{sugerencia.medicamento.nombre}</strong>
                    <small>{sugerencia.motivo}</small>
                  </span>

                  <span className="suggestion-go" aria-hidden="true">
                    Ver →
                  </span>
                </li>
              ))}
            </>
          )}
        </ul>
      )}

      {/* Anuncio para lectores de pantalla (WCAG 2.1, RNF-03) */}
      <p className="sr-only" aria-live="polite">
        {abierto && !mostrarRecientes
          ? `${sugerencias.length} sugerencias disponibles`
          : ""}
      </p>
    </div>
  );
}
