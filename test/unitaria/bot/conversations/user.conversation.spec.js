import {
  collectUserData,
  userConversation,
} from '#bot/conversations/user.conversation';
import {
  conversationMock,
  createContextMock,
  setupMenusMock,
} from '#test/unitaria/bot/botMock/setup.mock';
import { describe, it } from 'node:test';
import assert from 'assert';

const testUserConversation = async () => {
  const collectCustomerDataMock = () => ({ document: '123456' });

  const context = createContextMock(99999);

  await userConversation(
    conversationMock,
    context,
    setupMenusMock,
    collectCustomerDataMock
  );
  // Verifica que se llamó a editMessageReplyMarkup con nameMenu y settingsClone
  assert.deepStrictEqual(context.calls.editMessageReplyMarkup[0], {
    'reply_markup': { id: 'nameMenu' },
  });
  assert.deepStrictEqual(context.calls.editMessageReplyMarkup[1], {
    'reply_markup': { id: 'settingsClone' },
  });
  // Verifica que el mensaje de respuesta contiene el chatId
  assert.strictEqual(context.calls.reply[0].msg, 'message');
  assert.strictEqual(context.calls.reply[0].opts.parseMode, 'Markdown');
};

const testcollectUserData = async () => {
  const context = createContextMock(99999);
  const askUntilValidMock = (data) => {
    assert.strictEqual(data.prompt, '✍️ Digita tu correo electrónico:');
    assert.strictEqual(data.validateFn('correo@ejemplo.com'), true);
    assert.strictEqual(
      data.errorMsg,
      '⚠️ Email inválido. Asegúrate de que tenga un @ y termine en un dominio válido como .com, .org, .co, etc.'
    );
    return 'correo@ejemplo.com';
  };
  const { email } = await collectUserData(
    conversationMock,
    context,
    askUntilValidMock
  );
  assert.strictEqual(email, 'correo@ejemplo.com');
};

describe('- conversation user', () => {
  it(
    '-- userConversation should collect user email and update reply markup',
    testUserConversation
  );
  it('-- collectUserData should return a valid email', testcollectUserData);
});
