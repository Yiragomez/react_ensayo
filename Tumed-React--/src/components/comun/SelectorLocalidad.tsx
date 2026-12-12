import { useId, useState } from "react";
import { useProyecto } from "../../context/ProyectoContext";
import { localidadesBogota } from "../../data/localidadesBogota";
import { useNavegacionLista } from "../../hooks/useNavegacionLista";
import { normalizarTexto } from "../../utils/textoUtils";

/**
 * Campo de ubicación: al poner el cursor (foco) muestra todas las
 * localidades de Bogotá y se filtran mientras la persona escribe.
 */
export function SelectorLocalidad() {
  const { ubicacion, setUbicacion } = useProyecto();

  const idLista = useId();
  const [abierto, setAbierto] = useState(false);
  // Solo se filtra cuando la persona escribe; al enfocar se ve la lista completa.
  const [textoFiltro, setTextoFiltro] = useState("");

  const filtro = normalizarTexto(textoFiltro);
  const opciones = localidadesBogota.filter((localidad) =>
    normalizarTexto(localidad).includes(filtro)
  );

  const elegirLocalidad = (indice: number) => {
    const localidad = opciones[indice];

    if (!localidad) {
      return;
    }

    setUbicacion(`${localidad}, Bogotá`);
    setTextoFiltro("");
    setAbierto(false);
  };

  const { indiceActivo, setIndiceActivo, manejarTecla } = useNavegacionLista(
    opciones.length,
    elegirLocalidad,
    () => setAbierto(false)
  );

  return (
    <div
      className="header-location location-combobox"
      onBlur={(evento) => {
        // Cierra la lista solo si el foco salió de todo el selector.
        if (!evento.currentTarget.contains(evento.relatedTarget)) {
          setAbierto(false);
          setTextoFiltro("");
        }
      }}
    >
      <span className="location-icon" aria-hidden="true">
        📍
      </span>

      <input
        type="text"
        role="combobox"
        aria-label="Ciudad o localidad"
        aria-expanded={abierto}
        aria-controls={idLista}
        aria-autocomplete="list"
        aria-activedescendant={
          indiceActivo >= 0 ? `${idLista}-${indiceActivo}` : undefined
        }
        autoComplete="off"
        value={ubicacion}
        placeholder="Ingresa tu ubicación"
        onFocus={(evento) => {
          setAbierto(true);
          setIndiceActivo(-1);
          evento.currentTarget.select();
        }}
        onChange={(evento) => {
          setUbicacion(evento.target.value);
          setTextoFiltro(evento.target.value);
          setAbierto(true);
          setIndiceActivo(-1);
        }}
        onKeyDown={manejarTecla}
      />

      <span className="location-chevron" aria-hidden="true">
        ▾
      </span>

      {abierto && (
        <ul
          id={idLista}
          role="listbox"
          aria-label="Localidades de Bogotá"
          className="suggestions-list location-list"
        >
          <li className="suggestions-heading" role="presentation">
            Localidades de Bogotá
          </li>

          {opciones.length === 0 && (
            <li className="suggestions-empty" role="presentation">
              No encontramos esa localidad.
            </li>
          )}

          {opciones.map((localidad, indice) => (
            <li
              key={localidad}
              id={`${idLista}-${indice}`}
              role="option"
              aria-selected={indice === indiceActivo}
              className={
                indice === indiceActivo
                  ? "suggestion-item is-active"
                  : "suggestion-item"
              }
              // mouseDown evita que el input pierda el foco antes del clic
              onMouseDown={(evento) => evento.preventDefault()}
              onClick={() => elegirLocalidad(indice)}
              onMouseEnter={() => setIndiceActivo(indice)}
            >
              <span aria-hidden="true">📍</span>
              <span>{localidad}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
