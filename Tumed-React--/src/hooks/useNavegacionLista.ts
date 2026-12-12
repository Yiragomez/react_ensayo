import { useState, type KeyboardEvent } from "react";

/**
 * Navegación con teclado (flechas, Enter y Escape) para listas desplegables.
 * La usan el selector de localidad y el buscador de medicamentos.
 */
export function useNavegacionLista(
  total: number,
  alElegir: (indice: number) => void,
  alCerrar: () => void
) {
  const [indiceActivo, setIndiceActivo] = useState(-1);

  const manejarTecla = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key === "ArrowDown") {
      evento.preventDefault();
      setIndiceActivo((actual) => (total === 0 ? -1 : (actual + 1) % total));
    } else if (evento.key === "ArrowUp") {
      evento.preventDefault();
      setIndiceActivo((actual) =>
        total === 0 ? -1 : (actual - 1 + total) % total
      );
    } else if (evento.key === "Enter" && indiceActivo >= 0) {
      evento.preventDefault();
      alElegir(indiceActivo);
    } else if (evento.key === "Escape") {
      setIndiceActivo(-1);
      alCerrar();
    }
  };

  return { indiceActivo, setIndiceActivo, manejarTecla };
}
