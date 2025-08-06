/**
 * Registra el comando /register en el bot de Telegram.
 *
 * Este comando permite iniciar el proceso de registro para el usuario y muestra un mensaje de instrucciones.
 * También imprime en consola la sesión actual del usuario para propósitos de depuración.
 * @function registerCommands
 * @param {import('grammy').Bot} bot - Instancia del bot de Telegram.
 * @example
 * import { registerCommands } from './registre.command';
 * registerCommands(bot);
 */
export const registerCommands = (bot) => {
  bot.command('register', (ctx) => {
    ctx.reply(
      'Comando de registro activado. Por favor, sigue las instrucciones.'
    );
  });
};
