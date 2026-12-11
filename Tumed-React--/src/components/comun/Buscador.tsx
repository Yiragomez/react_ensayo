import { useProyecto } from "../../context/ProyectoContext";

export function Buscador() {
  const {
    busqueda,
    setBusqueda,
  } = useProyecto();

  return (
    <div className="search-box">

      <span className="search-icon">
        🔍
      </span>

      <input
        type="text"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Buscar medicamento..."
      />

      {busqueda && (
        <button
          type="button"
          className="clear-search"
          onClick={() => setBusqueda("")}
        >
          ✕
        </button>
      )}

    </div>
  );
}