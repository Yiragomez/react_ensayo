import { useProyecto } from "../../context/ProyectoContext";

export function Ofertas() {
  const { ofertas } = useProyecto();

  return (
    <div className="offers-page">
      <div className="page-header">
        <h2>Ofertas y promociones 🏷️</h2>
        <p>Descubre descuentos y promos vigentes en tus farmacias favoritas.</p>
      </div>

      <div className="pharmacy-list">
        {ofertas.map((oferta) => (
          <div className="pharmacy-card" key={oferta.id}>
            <div className="pharmacy-icon">🏷️</div>

            <div className="pharmacy-information">
              <h3>{oferta.titulo}</h3>
              <p>{oferta.descripcion}</p>
              <p>📍 {oferta.farmacia}</p>
              <p>⏳ {oferta.vigencia}</p>
              <span className="open">{oferta.descuento}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
