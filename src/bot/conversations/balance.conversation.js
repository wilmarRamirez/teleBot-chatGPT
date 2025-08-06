import { setupMenus } from '#bot/menus/setup.menu';

/**
 * Conversación para consultar el saldo de un usuario solicitando su número de cédula.
 *
 * Esta conversación guía al usuario para ingresar su número de cédula, valida el dato y lo almacena en la sesión.
 * Utiliza menús personalizados y muestra mensajes de confirmación.
 * @async
 * @function balanceConversation
 * @param {import('@grammyjs/conversations').Conversation} conversation - Instancia de la conversación de grammyjs.
 * @param {import('grammy').Context} context - Contexto de la actualización de Telegram.
 * @param {Function} [setupMenusFn] - Función opcional para configurar los menús, permite inyectar mocks en pruebas.
 * @returns {Promise<void>} No retorna valor, solo realiza acciones en el bot.
 * @example
 * import { balanceConversation } from './balance.conversation';
 * bot.use(createConversation(balanceConversation, { id: 'balance' }));
 * // Para iniciar la conversación desde un menú:
 * // ctx.conversation.enter('balance');
 */
export const balanceConversation = async (
  conversation,
  context,
  setupMenusFn = setupMenus
) => {
  const { settingsClone, nameMenu } = setupMenusFn(conversation);

  await context.editMessageReplyMarkup({ 'reply_markup': nameMenu });

  /* Const { document } = await collectCustomerData(conversation, context); */

  const chatId = context.from?.id;

  await context.reply(`message de prueba ${chatId}`, {
    parseMode: 'Markdown',
  });
  await context.editMessageReplyMarkup({ 'reply_markup': settingsClone });
};
