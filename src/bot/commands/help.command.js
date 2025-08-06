/**
 * Registra el comando /help en el bot de Telegram.
 *
 * Este comando responde al usuario con una lista de comandos disponibles y su descripción básica.
 * @function helpCommands
 * @param {import('grammy').Bot} bot - Instancia del bot de Telegram.
 * @example
 * import { helpCommands } from './help.command';
 * helpCommands(bot);
 */
export const helpCommands = (bot) => {
  bot.command('help', (ctx) => {
    ctx.reply('Comandos disponibles:\n/start - Iniciar\n/help - Ayuda');
  });
};
