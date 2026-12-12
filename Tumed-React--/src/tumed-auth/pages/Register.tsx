import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  ArrowLeftIcon,
  MailIcon,
  PharmacyIcon,
  PhoneIcon,
  PinIcon,
  ShieldCheckIcon,
  UserIcon,
  UserPlusIcon,
} from "../components/Icons";
import PasswordInput from "../components/PasswordInput";
import { localidadesBogota } from "../../data/localidadesBogota";

type Role = "usuario" | "farmacia";

const ROLES = [
  { id: "usuario", label: "Usuario", hint: "Busco medicamentos", Icon: UserIcon },
  { id: "farmacia", label: "Farmacia", hint: "Represento una farmacia", Icon: PharmacyIcon },
] as const;

type RegisterForm = {
  name: string;
  email: string;
  password: string;
  confirm: string;
  phone: string;
  location: string;
  terms: boolean;
};

const initialForm: RegisterForm = {
  name: "",
  email: "",
  password: "",
  confirm: "",
  phone: "",
  location: "",
  terms: false,
};

export type DatosRegistroForm = {
  role: Role;
  name: string;
  email: string;
  password: string;
  phone: string;
  location: string;
  localidad: string;
};

type Props = {
  onGoLogin: () => void;
  /** Devuelve un mensaje de error si no se pudo registrar; si no devuelve nada, el registro fue exitoso. */
  onRegister?: (data: DatosRegistroForm) => string | void;
};

export default function Register({ onGoLogin, onRegister }: Props) {
  const [role, setRole] = useState<Role>("usuario");
  const [form, setForm] = useState<RegisterForm>(initialForm);
  const [error, setError] = useState("");
  const [localidad, setLocalidad] = useState("");

  const isPharmacy = role === "farmacia";

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    setError("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    if (!form.terms) {
      setError("Debes aceptar los términos y condiciones.");
      return;
    }
    if (isPharmacy && !localidad) {
  setError("Selecciona la localidad de la farmacia.");
  return;
}
    const { name, email, password, phone, location } = form;
    const mensaje = onRegister?.({ role, name, email, password, phone, location, localidad });
    if (mensaje) setError(mensaje);
  };

  return (
    <form className="card-form" onSubmit={handleSubmit}>
      <div className="card-head">
        <UserPlusIcon />
        <h2>Registrar {isPharmacy ? "Farmacia" : "Usuario"}</h2>
      </div>

      <div className="card-body">
        <div className="roles" role="radiogroup" aria-label="Tipo de cuenta">
          {ROLES.map(({ id, label, hint, Icon }) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={role === id}
              className={"role" + (role === id ? " role-active" : "")}
              onClick={() => setRole(id)}
            >
              <Icon width={26} height={26} />
              <strong>{label}</strong>
              <small>{hint}</small>
            </button>
          ))}
        </div>

        <label className="field">
          {isPharmacy ? <PharmacyIcon className="field-icon" /> : <UserIcon className="field-icon" />}
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder={isPharmacy ? "Nombre de la farmacia" : "Nombre completo"}
            autoComplete={isPharmacy ? "organization" : "name"}
            required
          />
        </label>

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
          autoComplete="new-password"
        />

        <PasswordInput
          name="confirm"
          value={form.confirm}
          onChange={handleChange}
          placeholder="Confirmar contraseña"
          autoComplete="new-password"
        />

        <label className="field">
          <PhoneIcon className="field-icon" />
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder={isPharmacy ? "Teléfono" : "Teléfono (opcional)"}
            autoComplete="tel"
            required={isPharmacy}
          />
        </label>

        <label className="field">
          <PinIcon className="field-icon" />
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder={isPharmacy ? "Dirección y ciudad" : "Ciudad o ubicación"}
            autoComplete="address-level2"
            required={isPharmacy}
          />
        </label>
                {isPharmacy && (
          <label className="field">
            <PinIcon className="field-icon" />
            <select
              value={localidad}
              onChange={(e) => {
                setLocalidad(e.target.value);
                setError("");
              }}
              required
            >
              <option value="">Localidad de la farmacia</option>
              {localidadesBogota.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="check check-terms">
          <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} />
          <span>
            Acepto los{" "}
            <a href="#" className="link" onClick={(e) => e.preventDefault()}>
              términos y condiciones
            </a>
          </span>
        </label>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn-primary">
          <UserPlusIcon width={22} height={22} /> Registrarse
        </button>

        <div className="divider">
          <span>o</span>
        </div>

        <button type="button" className="btn btn-outline" onClick={onGoLogin}>
          <ArrowLeftIcon width={20} height={20} /> Volver al inicio de sesión
        </button>

        <p className="secure">
          <ShieldCheckIcon width={16} height={16} /> Tu información está segura
        </p>
      </div>
    </form>
  );
}
