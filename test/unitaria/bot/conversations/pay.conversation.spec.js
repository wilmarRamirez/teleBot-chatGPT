import {
  collectCustomerData,
  payConversation,
} from '#bot/conversations/pay.conversation';
import {
  conversationMock,
  createContextMock,
  setupMenusMock,
} from '#test/unitaria/bot/botMock/setup.mock';
import { describe, it } from 'node:test';
import assert from 'assert';

const testPayConversation = async () => {
  const collectCustomerDataMock = () => ({ document: '123456' });

  const context = createContextMock(99999);
  await payConversation(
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
  assert.strictEqual(
    context.calls.reply[0].msg,
    '✅ Datos guardados:\nCédula: 123456'
  );
  assert.strictEqual(context.calls.reply[0].opts.parseMode, 'Markdown');
};

const testCollectCustomerData = async () => {
  const context = createContextMock(99999);
  const askUntilValidMock = (data) => {
    assert.strictEqual(data.prompt, '✍️ Digita número de cédula:');
    assert.strictEqual(data.validateFn('123456'), true);
    assert.strictEqual(
      data.errorMsg,
      '⚠️ Cédula inválida. Debe contener solo números y al menos 6 dígitos.'
    );
    return '123456';
  };

  const { document } = await collectCustomerData(
    conversationMock,
    context,
    askUntilValidMock
  );
  assert.strictEqual(document, '123456');
};

describe('- conversation pay', () => {
  it(
    '-- payConversation should reply with the user document and update reply markup',
    testPayConversation
  );
  it(
    '-- collectCustomerData should return a valid document',
    testCollectCustomerData
  );
});
