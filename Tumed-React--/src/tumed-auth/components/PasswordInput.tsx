import { useState } from "react";
import type { ChangeEventHandler } from "react";
import { EyeIcon, EyeOffIcon, LockIcon } from "./Icons";

type Props = {
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  placeholder: string;
  name: string;
  autoComplete?: string;
};

export default function PasswordInput({
  value,
  onChange,
  placeholder,
  name,
  autoComplete,
}: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <label className="field">
      <LockIcon className="field-icon" />
      <input
        type={visible ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
      />
      <button
        type="button"
        className="field-eye"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
      >
        {visible ? <EyeOffIcon /> : <EyeIcon />}
      </button>
    </label>
  );
}
