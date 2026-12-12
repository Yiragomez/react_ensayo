interface LogoTumedProps {
  /** Tamaño del logotipo en píxeles (se conserva la proporción original). */
  tamano?: number;
  className?: string;
}

/**
 * Logotipo principal de TUMED.
 * No se deforma ni se recolorea (Manual de Identidad Corporativa, 24.6).
 */
export function LogoTumed({ tamano = 64, className = "" }: LogoTumedProps) {
  return (
    <img
      className={`logo-tumed ${className}`.trim()}
      src="/tumed/logo-tumed.png"
      alt="TUMED: medicina, simple y cercana"
      width={tamano}
      height={tamano}
    />
  );
}
