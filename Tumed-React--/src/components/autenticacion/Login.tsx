import { useState } from "react";
import { useProyecto } from "../../context/ProyectoContext";

type RolLogin = "cliente" | "farmacia" | "administrador";

const roles: Array<{
  id: RolLogin;
  titulo: string;
  descripcion: string;
  icono: string;
  email: string;
  password: string;
}> = [
  {
    id: "cliente",
    titulo: "Usuario",
    descripcion: "Busca medicamentos, consulta farmacias y revisa tus ofertas.",
    icono: "👤",
    email: "cliente@tumed.com",
    password: "cliente123",
  },
  {
    id: "farmacia",
    titulo: "Farmacia",
    descripcion: "Administra tu inventario, disponibilidad y promociones.",
    icono: "🏥",
    email: "farmacia@tumed.com",
    password: "farmacia123",
  },
  {
    id: "administrador",
    titulo: "Administrador",
    descripcion: "Supervisa usuarios, farmacias, inventario y estadísticas.",
    icono: "📊",
    email: "admin@tumed.com",
    password: "admin123",
  },
];

export function Login() {
  const { login } = useProyecto();
  const [rolSeleccionado, setRolSeleccionado] = useState<RolLogin | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const rol = roles.find((opcion) => opcion.id === rolSeleccionado);
  const rolActivo = rol ?? roles[0];

  const seleccionarRol = (rolId: RolLogin) => {
    const opcion = roles.find((item) => item.id === rolId);

    if (!opcion) {
      return;
    }

    setRolSeleccionado(rolId);
    setEmail(opcion.email);
    setPassword(opcion.password);
    setError("");
  };

  const volverASeleccion = () => {
    setRolSeleccionado(null);
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const ok = login(email, password, rolSeleccionado ?? undefined);

    if (!ok) {
      setError(`Las credenciales no corresponden al acceso de ${rolActivo.titulo.toLowerCase()}.`);
      return;
    }

    setError("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #eaf5fb 0%, #f5f8ff 100%)",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#fff",
          borderRadius: "18px",
          boxShadow: "0 18px 45px rgba(25, 118, 163, 0.12)",
          padding: "32px 24px",
        }}
      >
        <h2
          style={{
            margin: "0 0 8px",
            color: "#1976a3",
            textAlign: "center",
          }}
        >
          TUMED
        </h2>

        <p
          style={{
            margin: "0 0 24px",
            color: "#546e7a",
            textAlign: "center",
          }}
        >
          {rol ? `Acceso exclusivo para ${rol.titulo.toLowerCase()}` : "Selecciona el tipo de acceso"}
        </p>

        {!rolSeleccionado ? (
          <div style={{ display: "grid", gap: "12px" }}>
            {roles.map((opcion) => (
              <button
                key={opcion.id}
                type="button"
                onClick={() => seleccionarRol(opcion.id)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "48px 1fr",
                  gap: "12px",
                  alignItems: "center",
                  textAlign: "left",
                  border: "1px solid #d6e5ef",
                  borderRadius: "12px",
                  background: "#fff",
                  padding: "14px",
                  color: "#263238",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: "28px", textAlign: "center" }}>{opcion.icono}</span>
                <span style={{ display: "grid", gap: "4px" }}>
                  <strong style={{ color: "#1976a3", fontSize: "15px" }}>{opcion.titulo}</strong>
                  <small style={{ color: "#607d8b", lineHeight: 1.4 }}>{opcion.descripcion}</small>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "#f3f8fc",
                borderRadius: "10px",
                padding: "12px",
                color: "#1976a3",
                fontWeight: 700,
              }}
            >
              <span style={{ fontSize: "24px" }}>{rolActivo.icono}</span>
              <span>Portal de {rolActivo.titulo.toLowerCase()}</span>
            </div>

          <div style={{ display: "grid", gap: "8px" }}>
            <label htmlFor="email" style={{ color: "#37474f", fontWeight: 600 }}>
              Correo
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@tumed.com"
              style={{
                border: "1px solid #d6dee8",
                borderRadius: "10px",
                padding: "12px 14px",
                fontSize: "14px",
              }}
            />
          </div>

          <div style={{ display: "grid", gap: "8px" }}>
            <label htmlFor="password" style={{ color: "#37474f", fontWeight: 600 }}>
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                border: "1px solid #d6dee8",
                borderRadius: "10px",
                padding: "12px 14px",
                fontSize: "14px",
              }}
            />
          </div>

          {error && (
            <div
              style={{
                background: "#ffebee",
                color: "#c62828",
                borderRadius: "10px",
                padding: "10px 12px",
                fontSize: "13px",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            style={{
              border: "none",
              background: "#1976a3",
              color: "#fff",
              fontWeight: 700,
              borderRadius: "10px",
              padding: "12px 16px",
              cursor: "pointer",
            }}
          >
            Iniciar sesión
          </button>
            <button
              type="button"
              onClick={volverASeleccion}
              style={{
                border: "none",
                background: "transparent",
                color: "#1976a3",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ← Elegir otro tipo de acceso
            </button>
          </form>
        )}

        <div
          style={{
            marginTop: "22px",
            padding: "12px",
            borderRadius: "10px",
            background: "#f3f8fc",
            color: "#456",
            fontSize: "12px",
            lineHeight: 1.5,
          }}
        >
          Selecciona un portal para entrar a su interfaz independiente.
        </div>
      </div>
    </div>
  );
}
