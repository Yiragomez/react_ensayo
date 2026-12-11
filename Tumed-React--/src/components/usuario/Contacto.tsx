export function Contacto() {
  return (
    <div className="contact-page">
      <div className="page-header">
        <h2>Contacto 📞</h2>
        <p>Estamos aquí para ayudarte con tu salud y tus compras.</p>
      </div>

      <div className="profile-data-grid">
        <div className="profile-data-item">
          <span>📞</span>
          <div>
            <small>Soporte</small>
            <strong>+57 300 000 0000</strong>
          </div>
        </div>

        <div className="profile-data-item">
          <span>✉️</span>
          <div>
            <small>Email</small>
            <strong>soporte@tumed.com</strong>
          </div>
        </div>

        <div className="profile-data-item">
          <span>💬</span>
          <div>
            <small>WhatsApp</small>
            <strong>+57 300 000 0000</strong>
          </div>
        </div>

        <div className="profile-data-item">
          <span>🕒</span>
          <div>
            <small>Horario</small>
            <strong>Lunes a domingo 24/7</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
