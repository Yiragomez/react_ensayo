import { useProyecto } from "../../context/ProyectoContext";

export function Ubicacion() {
  const {
    ubicacion,
    setUbicacion,
  } = useProyecto();

  return (
    <div className="location-card">

      <div className="location-icon">
        📍
      </div>

      <div className="location-content">

        <span>
          Tu ubicación
        </span>

        <input
          type="text"
          value={ubicacion}
          onChange={(e) => setUbicacion(e.target.value)}
          placeholder="Ingresa tu ubicación"
        />

      </div>

    </div>
  );
}