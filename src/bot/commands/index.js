import { helpCommands as help } from '#bot/commands/help.command';
import { registerCommands as register } from '#bot/commands/registre.command';
import { startCommand as start } from '#bot/commands/start.command';

/**
 * Registra los comandos principales del bot.
 * @function commands
 * @param {import('grammy').Bot} bot - Instancia del bot de Telegram.
 * @param {import('grammy-menu').Menu} menu - Instancia del menú principal a mostrar en el bot.
 *
 * Esta función inicializa los comandos básicos del bot:
 * - Comando de ayuda (help): Proporciona información de ayuda al usuario.
 * - Comando de inicio (start): Muestra el menú principal al usuario.
 * @example
 * import { commands } from './commands';
 * commands(bot, menu);
 */
export const commands = (bot, menu) => {
  help(bot);
  start(bot, menu);
  register(bot);
};
