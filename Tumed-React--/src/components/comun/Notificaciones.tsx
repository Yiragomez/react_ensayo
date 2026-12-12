import { useProyecto } from "../../context/ProyectoContext";

export function Notificaciones() {
  const { notificaciones } = useProyecto();

  const lista = [
    "Se actualizó la disponibilidad de Paracetamol.",
    "Tu farmacia favorita tiene oferta del 10%.",
    "Recibiste un mensaje de soporte de TUMED.",
  ];

  return (
    <div style={{ display: "grid", gap: "16px" }}>
      <div className="notifications-card">
        <div className="notification-icon">🔔</div>
        <div className="notification-content">
          <h3>Notificaciones</h3>
          <p>Tienes {notificaciones} notificaciones pendientes.</p>
        </div>
      </div>

      <div
        style={{
          background: "#fff",
          borderRadius: "18px",
          boxShadow: "0 12px 30px rgba(25, 118, 163, 0.08)",
          padding: "20px",
          display: "grid",
          gap: "12px",
        }}
      >
        {lista.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 12px",
              borderRadius: "12px",
              border: "1px solid #e1edf7",
              background: index % 2 === 0 ? "#f5fbff" : "#fff",
            }}
          >
            <span style={{ fontSize: "18px" }}>{index === 0 ? "📦" : index === 1 ? "🏷️" : "💬"}</span>
            <span style={{ color: "#37474f", fontWeight: 500 }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}