/**
 * Retorna el estado inicial de la sesión del usuario para el bot.
 *
 * Esta función define la estructura base de los datos de sesión que se almacenarán
 * por usuario, permitiendo agregar más campos según las necesidades del flujo conversacional.
 * @function initialSession
 * @returns {object} Objeto con los campos iniciales de la sesión (ej: cedula, nombre).
 * @example
 * import { initialSession } from './sessionData';
 * const session = initialSession();
 * // session = { cedula: null, nombre: null }
 */
export const initialSession = () => {
  return {
    document: null,
    email: null,
  };
};
