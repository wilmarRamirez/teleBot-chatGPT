import { askUntilValid } from '#bot/utils/validate.util';
//Import { clienteService } from '#services/client.service';
import { setupMenus } from '#bot/menus/setup.menu';

/**
 * Solicita y valida el número de cédula del usuario.
 *
 * Esta función utiliza un flujo de validación reutilizable para pedir al usuario su número de cédula,
 * mostrando mensajes de error y reintentando hasta que el dato sea válido.
 * @async
 * @function collectCustomerData
 * @param {import('@grammyjs/conversations').Conversation} conversation - Instancia de la conversación de grammyjs.
 * @param {import('grammy').Context} context - Contexto de la actualización de Telegram.
 * @param {Function} [askUntilValidFn] - Función para solicitar y validar la entrada del usuario.
 * @returns {Promise<{ document: string }>} Objeto con el número de cédula validado.
 * @example
 * const { document } = await collectCustomerData(conversation, context);
 */
export const collectCustomerData = async (
  conversation,
  context,
  askUntilValidFn = askUntilValid
) => {
  const document = await askUntilValidFn({
    conversation,
    context,
    prompt: '✍️ Digita número de cédula:',
    validateFn: (val) => /^\d{6,}$/.test(val),
    errorMsg:
      '⚠️ Cédula inválida. Debe contener solo números y al menos 6 dígitos.',
  });

  return { document };
};

/**
 * Conversación para registrar los datos de un cliente solicitando su número de cédula.
 *
 * Esta conversación guía al usuario para ingresar su número de cédula, valida el dato y lo almacena en la sesión.
 * Utiliza menús personalizados y muestra mensajes de confirmación.
 * @async
 * @function customerConversation
 * @param {import('@grammyjs/conversations').Conversation} conversation - Instancia de la conversación de grammyjs.
 * @param {import('grammy').Context} context - Contexto de la actualización de Telegram.
 * @param {Function} setupMenusFn - Función para configurar los menús personalizados.
 * @param {Function} collectCustomerDataFn - Función para recolectar y validar los datos del cliente.
 * @returns {Promise<void>} No retorna valor, solo realiza acciones en el bot.
 * @example
 * import { customerConversation } from './customer.conversation';
 * bot.use(createConversation(customerConversation, { id: 'customer' }));
 * // Para iniciar la conversación desde un menú:
 * // ctx.conversation.enter('customer');
 */
export const customerConversation = async (
  conversation,
  context,
  setupMenusFn = setupMenus,
  collectCustomerDataFn = collectCustomerData
) => {
  const { settingsClone, nameMenu } = setupMenusFn(conversation);

  await context.editMessageReplyMarkup({ 'reply_markup': nameMenu });

  const { document } = await collectCustomerDataFn(conversation, context);
  //Const chatId = context.from?.id;
  //Const message = await clienteService(document, chatId);

  await conversation.external((ctxExt) => {
    ctxExt.session.document = document;
  });

  await context.reply('message', {
    parseMode: 'Markdown',
  });
  await context.editMessageReplyMarkup({ 'reply_markup': settingsClone });
};
