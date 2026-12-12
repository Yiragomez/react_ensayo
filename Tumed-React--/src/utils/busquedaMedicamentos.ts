import type { Medicamento } from "../context/ProyectoContext";
import { normalizarTexto } from "./textoUtils";

export interface Sugerencia {
  medicamento: Medicamento;
  /** Texto corto que explica por qué se sugiere (marca, categoría, etc.). */
  motivo: string;
  tipo: "directo" | "relacionado";
  puntaje: number;
}

/** Distancia de Levenshtein: permite encontrar "paracetmol" -> "Paracetamol". */
const calcularDistancia = (a: string, b: string): number => {
  const anterior = Array.from({ length: b.length + 1 }, (_, i) => i);

  for (let i = 1; i <= a.length; i++) {
    let diagonal = anterior[0];
    anterior[0] = i;

    for (let j = 1; j <= b.length; j++) {
      const temporal = anterior[j];
      anterior[j] = Math.min(
        anterior[j] + 1,
        anterior[j - 1] + 1,
        diagonal + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      diagonal = temporal;
    }
  }

  return anterior[b.length];
};

/** Puntaje de coincidencia de un campo con lo escrito (0 = no coincide). */
const puntuarCampo = (
  campo: string,
  consulta: string,
  soloInicioDePalabra = false
): number => {
  const texto = normalizarTexto(campo);

  if (texto === consulta) return 100;
  if (texto.startsWith(consulta)) return 80;
  if (texto.split(/[\s(),/-]+/).some((palabra) => palabra.startsWith(consulta))) {
    return 60;
  }
  if (soloInicioDePalabra) return 0;
  if (texto.includes(consulta)) return 40;

  // Tolerancia a errores de digitación (solo con 4 letras o más).
  if (consulta.length >= 4) {
    const palabras = texto.split(/[\s(),/-]+/);
    const margen = consulta.length >= 7 ? 2 : 1;
    const cerca = palabras.some(
      (palabra) =>
        palabra.length >= 4 &&
        calcularDistancia(palabra.slice(0, consulta.length + 1), consulta) <=
          margen
    );

    if (cerca) return 25;
  }

  return 0;
};

/**
 * Busca medicamentos del catálogo relacionados con lo que escribe la persona:
 * por nombre, principio activo, marca, categoría o uso. Primero las
 * coincidencias directas y luego los medicamentos de la misma categoría.
 */
export function buscarSugerencias(
  texto: string,
  catalogo: Medicamento[],
  limite = 6
): Sugerencia[] {
  const consulta = normalizarTexto(texto);

  if (!consulta) {
    return [];
  }

  const directos: Sugerencia[] = [];

  catalogo.forEach((medicamento) => {
    const candidatos: { puntaje: number; motivo: string }[] = [
      { puntaje: puntuarCampo(medicamento.nombre, consulta) + 5, motivo: "" },
      {
        puntaje: puntuarCampo(medicamento.principioActivo, consulta),
        motivo: `Principio activo: ${medicamento.principioActivo}`,
      },
      ...(medicamento.marcas ?? []).map((marca) => ({
        puntaje: puntuarCampo(marca, consulta),
        motivo: `Marca: ${marca}`,
      })),
      {
        puntaje: puntuarCampo(medicamento.categoria ?? "", consulta, true) - 15,
        motivo: `Categoría: ${medicamento.categoria}`,
      },
      {
        puntaje: puntuarCampo(medicamento.usos ?? "", consulta, true) - 25,
        motivo: "Se usa para esta necesidad",
      },
    ];

    const mejor = candidatos.reduce((a, b) => (b.puntaje > a.puntaje ? b : a));

    // El +5 del nombre solo desempata; sin coincidencia real no se sugiere.
    if (mejor.puntaje > 5) {
      directos.push({
        medicamento,
        motivo: mejor.motivo || medicamento.presentacion,
        tipo: "directo",
        puntaje: mejor.puntaje,
      });
    }
  });

  directos.sort(
    (a, b) =>
      b.puntaje - a.puntaje ||
      a.medicamento.nombre.localeCompare(b.medicamento.nombre, "es")
  );

  const resultado = directos.slice(0, limite);

  // Relacionados: misma categoría que el mejor resultado.
  const categoria = resultado[0]?.medicamento.categoria;

  if (categoria && resultado.length < limite) {
    const yaIncluidos = new Set(resultado.map((s) => s.medicamento.id));

    catalogo
      .filter(
        (m) => m.categoria === categoria && !yaIncluidos.has(m.id) && m.disponible
      )
      .slice(0, limite - resultado.length)
      .forEach((medicamento) =>
        resultado.push({
          medicamento,
          motivo: `Relacionado: ${categoria}`,
          tipo: "relacionado",
          puntaje: 0,
        })
      );
  }

  return resultado;
}
