import { LogoTumed } from "../../components/comun/LogoTumed";

/** Logotipo principal de TUMED para las pantallas de acceso. */
export default function Logo() {
  return (
    <div className="logo" aria-label="TUMED - Medicina, simple y cercana">
      <LogoTumed tamano={96} />
    </div>
  );
}
