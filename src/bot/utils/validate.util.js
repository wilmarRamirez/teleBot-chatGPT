/**
 * Utilidad para validar entradas de usuario en conversaciones.
 * Esta función permite solicitar al usuario una entrada y validar
 * su respuesta hasta que sea válida.
 * @async
 * @function askUntilValid
 * @param {object} options - Opciones para la validación.
 * @param {import('@grammyjs/conversations').Conversation} options.conversation - Instancia de la conversación de grammyjs.
 * @param {import('grammy').Context} options.context - Contexto de la actualización
 * de Telegram.
 * @param {string} options.prompt - Mensaje que se muestra al usuario para solicitar la entrada.
 * @param {Function} options.validateFn - Función que valida la entrada del usuario.
 * @param {string} options.errorMsg - Mensaje de error que se muestra si la entrada no es válida.
 * @returns {Promise<string>} La entrada del usuario validada.
 * @example
 * const input = await askUntilValid({
 *   conversation,
 *  context,
 *  prompt: 'Por favor, ingresa tu número de cédula:',
 * validateFn: (val) => /^\d{6,}$/.test(val),
 * errorMsg: 'Cédula inválida. Debe contener al menos 6 dígitos.',
 * });
 */
export const askUntilValid = async ({
  conversation,
  context,
  prompt,
  validateFn,
  errorMsg,
}) => {
  await context.reply(prompt);
  const input = await conversation.form.text();

  if (!validateFn(input)) {
    await context.reply(errorMsg);
    return askUntilValid({
      conversation,
      context,
      prompt,
      validateFn,
      errorMsg,
    });
  }

  return input;
};
