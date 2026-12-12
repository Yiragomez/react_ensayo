import { useState } from "react";
import { useProyecto } from "../context/ProyectoContext";
import AuthLayout from "./components/AuthLayout";
import LoginPage from "./pages/Login";
import type { LoginRole } from "./pages/Login";
import Register from "./pages/Register";
import type { DatosRegistroForm } from "./pages/Register";
import "./tumed-auth.css";

type View = "login" | "register";

/** El selector usa "usuario"; el contexto del proyecto lo llama "cliente". */
const ROL_CONTEXTO = {
  usuario: "cliente",
  farmacia: "farmacia",
  administrador: "administrador",
} as const;

/**
 * Pantallas de Iniciar Sesión (Usuario / Farmacia / Administrador) y Registro
 * (Usuario / Farmacia) de TUMED, conectadas a ProyectoContext.
 */
export function Login() {
  const { iniciarSesion, registrarCuenta } = useProyecto();
  const [view, setView] = useState<View>("login");
  const [aviso, setAviso] = useState("");

  const handleLogin = (data: { email: string; password: string; role: LoginRole }) => {
    const resultado = iniciarSesion(data.email, data.password, ROL_CONTEXTO[data.role]);
    if (!resultado.ok) return resultado.mensaje;
  };

  const handleRegister = (data: DatosRegistroForm) => {
    const resultado = registrarCuenta({
      nombre: data.name,
      correo: data.email,
      password: data.password,
      telefono: data.phone,
      ubicacion: data.localidad
        ? `${data.location}, ${data.localidad}, Bogotá`
        : data.location,
      rol: ROL_CONTEXTO[data.role] as "cliente" | "farmacia",
    });

    if (!resultado.ok) return resultado.mensaje;

    setAviso(
      data.role === "farmacia"
        ? "Farmacia registrada. Quedó pendiente de aprobación del administrador; te avisaremos cuando puedas ingresar."
        : "Cuenta creada con éxito. Ya puedes iniciar sesión."
    );
    setView("login");
  };

  return (
    <AuthLayout>
      {view === "login" ? (
        <LoginPage
          onGoRegister={() => {
            setAviso("");
            setView("register");
          }}
          onLogin={handleLogin}
          aviso={aviso}
        />
      ) : (
        <Register onGoLogin={() => setView("login")} onRegister={handleRegister} />
      )}
    </AuthLayout>
  );
}

export default Login;
