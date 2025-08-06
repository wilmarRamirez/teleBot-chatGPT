import { balanceConversation as balance } from '#bot/conversations/balance.conversation';
import { createConversation } from '@grammyjs/conversations';
import { customerConversation as customer } from '#bot/conversations/customer.conversation';
import { hydrate } from '@grammyjs/hydrate';
import { payConversation as pay } from '#bot/conversations/pay.conversation';
import { userConversation as user } from '#bot/conversations/user.conversation';

/**
 * Registra las conversaciones personalizadas del bot en el middleware de grammy.
 *
 * Esta función agrega el middleware de hydrate y registra las conversaciones
 * de cliente y usuario, asignando un identificador único a cada una para
 * poder ser invocadas desde menús u otros comandos.
 * @function registerConversations
 * @param {import('grammy').Bot} bot - Instancia del bot de Telegram.
 * import { registerConversations } from './conversations';
 * @example
 * registerConversations(bot);
 * // Luego puedes iniciar una conversación con:
 * // ctx.conversation.enter('customer');
 */
export const registerConversations = (bot) => {
  bot.use(hydrate());

  bot.use(createConversation(customer, { id: 'customer' }));
  bot.use(createConversation(user, { id: 'user' }));
  bot.use(createConversation(balance, { id: 'checkBalance' }));
  bot.use(createConversation(pay, { id: 'pay' }));
};
