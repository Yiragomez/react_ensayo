import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  AdminIcon,
  MailIcon,
  PharmacyIcon,
  ShieldCheckIcon,
  UserIcon,
} from "../components/Icons";
import PasswordInput from "../components/PasswordInput";

type Role = "usuario" | "farmacia" | "administrador";

const ROLES = [
  { id: "usuario", label: "Usuario", Icon: UserIcon },
  { id: "farmacia", label: "Farmacia", Icon: PharmacyIcon },
  { id: "administrador", label: "Administrador", Icon: AdminIcon },
] as const;

export type LoginRole = Role;

type Props = {
  onGoRegister: () => void;
  /** Mensaje informativo (por ejemplo, tras registrarse). */
  aviso?: string;
  /** Devuelve un mensaje de error si las credenciales no son válidas. */
  onLogin?: (data: { email: string; password: string; role: Role }) => string | void;
};

type LoginForm = {
  email: string;
  password: string;
  remember: boolean;
};

const DEMO: Record<Role, { email: string; password: string }> = {
  usuario: { email: "cliente@tumed.com", password: "cliente123" },
  farmacia: { email: "farmacia@tumed.com", password: "farmacia123" },
  administrador: { email: "admin@tumed.com", password: "admin123" },
};

export default function Login({ onGoRegister, onLogin, aviso }: Props) {
  const [role, setRole] = useState<Role>("usuario");
  const isAdmin = role === "administrador";
  const [error, setError] = useState("");
  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    setError("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mensaje = onLogin?.({ email: form.email, password: form.password, role });
    if (mensaje) setError(mensaje);
  };

  return (
    <form className="card-form" onSubmit={handleSubmit}>
      <div className="card-head">
        <UserIcon />
        <h2>{isAdmin ? "Acceso Administrador" : "Iniciar Sesión"}</h2>
      </div>

      <div className="card-body">
        <div className="roles roles-3" role="radiogroup" aria-label="Tipo de acceso">
          {ROLES.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={role === id}
              className={"role" + (role === id ? " role-active" : "")}
              onClick={() => {
                setRole(id);
                setError("");
              }}
            >
              <Icon width={24} height={24} />
              <strong>{label}</strong>
            </button>
          ))}
        </div>

        <label className="field">
          <MailIcon className="field-icon" />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Correo electrónico"
            autoComplete="email"
            required
          />
        </label>

        <PasswordInput
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Contraseña"
          autoComplete="current-password"
        />

        {aviso && !error && (
          <p className="form-ok" role="status">
            {aviso}
          </p>
        )}

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn-primary">
          Ingresar
        </button>

        <button
          type="button"
          className="link demo-link"
          onClick={() => setForm((f) => ({ ...f, ...DEMO[role] }))}
        >
          Usar datos de prueba ({DEMO[role].email})
        </button>

        <div className="login-extra">
          <label className="check">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
            />
            <span>Recordarme</span>
          </label>
          <a href="#" className="link" onClick={(e) => e.preventDefault()}>
            ¿Olvidaste tu contraseña?
          </a>
        </div>

        {!isAdmin && (
          <>
            <div className="divider">
              <span>o</span>
            </div>

            <button type="button" className="btn btn-outline" onClick={onGoRegister}>
              Crear cuenta
            </button>
          </>
        )}

        <p className="secure">
          <ShieldCheckIcon width={16} height={16} /> Tu información está segura
        </p>
      </div>
    </form>
  );
}
