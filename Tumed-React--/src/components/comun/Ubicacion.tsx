import { SelectorLocalidad } from "./SelectorLocalidad";

export function Ubicacion() {
  return (
    <div className="location-card">

      <div className="location-icon">
        📍
      </div>

      <div className="location-content">

        <span>
          Tu ubicación
        </span>

        {/* Al enfocar muestra todas las localidades de Bogotá */}
        <SelectorLocalidad />

      </div>

    </div>
  );
}
