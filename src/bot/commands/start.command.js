/**
 * Genera el mensaje principal de bienvenida para el usuario.
 * @function getMainText
 * @param {string} name - Nombre del usuario.
 * @returns {string} Mensaje de bienvenida personalizado.
 * @example
 * getMainText('Juan');
 * // Devuelve: '¡Hola Juan! 👋,  Bienvenido al servicio automático...'
 */
export const getMainText = (name) =>
  `¡Hola ${name}! 👋,  Bienvenido al servicio automático para nuestros clientes y usuarios TecnoSuper. ¿Qué deseas hacer hoy?\n\n📝 Selecciona una opción:`;

/**
 * Registra el comando /start en el bot de Telegram.
 *
 * Este comando da la bienvenida al usuario y muestra el menú principal.
 * @function startCommand
 * @param {import('grammy').Bot} bot - Instancia del bot de Telegram.
 * @param {any} menu - Instancia del menú principal a mostrar.
 * @param {Function} getMainTextFn - Función para obtener el texto principal de bienvenida.
 * @example
 * import { startCommand } from './start.command';
 * startCommand(bot, menu);
 */
export const startCommand = (bot, menu, getMainTextFn = getMainText) => {
  bot.command('start', async (ctx) => {
    await ctx.reply(getMainTextFn(ctx.from?.first_name), {
      'reply_markup': menu,
    });
  });
};
