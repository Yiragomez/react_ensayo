/**
 * Utilidades de texto compartidas por los buscadores de TUMED.
 */

/** Quita tildes y pasa a minúsculas: "acetaminofen" encuentra "Acetaminofén". */
export const normalizarTexto = (texto: string): string =>
  texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** Devuelve el primer nombre con la primera letra en mayúscula. */
export const obtenerPrimerNombre = (nombreCompleto?: string): string => {
  const primero = (nombreCompleto ?? "").trim().split(/\s+/)[0] ?? "";

  if (!primero) {
    return "";
  }

  return primero.charAt(0).toUpperCase() + primero.slice(1).toLowerCase();
};
