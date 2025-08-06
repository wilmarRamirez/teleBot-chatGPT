import { askUntilValid } from '#bot/utils/validate.util';
import { setupMenus } from '#bot/menus/setup.menu';
//Import { userService } from '#services/user.service';

export const collectUserData = async (
  conversation,
  context,
  askUntilValidFn = askUntilValid
) => {
  const email = await askUntilValidFn({
    conversation,
    context,
    prompt: '✍️ Digita tu correo electrónico:',
    validateFn: (val) =>
      /^[^\s@]+@[^\s@]+\.(?:com|org|co|net|edu|gov|io|info|biz)$/.test(val),
    errorMsg:
      '⚠️ Email inválido. Asegúrate de que tenga un @ y termine en un dominio válido como .com, .org, .co, etc.',
  });

  return { email };
};

export const userConversation = async (
  conversation,
  context,
  setupMenusFn = setupMenus,
  collectUserDataFn = collectUserData
) => {
  const { settingsClone, nameMenu } = setupMenusFn(conversation);

  await context.editMessageReplyMarkup({ 'reply_markup': nameMenu });

  const { email } = await collectUserDataFn(conversation, context);

  //Const chatId = context.from?.id;
  //Const user = context.from?.first_name;
  //Const message = await userService(email, chatId, user);

  await conversation.external((ctxExt) => {
    ctxExt.session.email = email;
  });

  await context.reply('message', {
    parseMode: 'Markdown',
  });
  await context.editMessageReplyMarkup({ 'reply_markup': settingsClone });
};
