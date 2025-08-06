import { Bot, session } from 'grammy';
import { TELEGRAM_TOKEN } from '#config/environment.config';
import { commands as command } from '#bot/commands/index';
import { conversations } from '@grammyjs/conversations';
import { createMainMenu } from '#bot/menus/main.menu';
import { initialSession } from '#bot/session/data.session';
import { registerConversations } from '#bot/conversations/index';

const bot = new Bot(TELEGRAM_TOKEN);

bot.use(session({ initial: initialSession }));
bot.use(conversations());
registerConversations(bot);

const menu = createMainMenu();
bot.use(menu);

command(bot, menu);

bot.use((ctx) => ctx.reply('Send /start'));
bot.command('registro', (ctx) => {
  console.log(ctx.session);
});
bot.catch(console.error);

export { bot };
