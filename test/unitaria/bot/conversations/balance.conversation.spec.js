import {
  createContextMock,
  setupMenusMock,
} from '#test/unitaria/bot/botMock/setup.mock';
import { describe, it } from 'node:test';
import assert from 'assert';
import { balanceConversation } from '#bot/conversations/balance.conversation';

const testBalanceConversation = async () => {
  const context = createContextMock(99999);
  await balanceConversation({}, context, setupMenusMock);

  // Verifica que se llamó a editMessageReplyMarkup con nameMenu y settingsClone
  assert.deepStrictEqual(context.calls.editMessageReplyMarkup[0], {
    'reply_markup': { id: 'nameMenu' },
  });
  assert.deepStrictEqual(context.calls.editMessageReplyMarkup[1], {
    'reply_markup': { id: 'settingsClone' },
  });

  // Verifica que el mensaje de respuesta contiene el chatId
  assert.strictEqual(context.calls.reply[0].msg, 'message de prueba 99999');
  assert.strictEqual(context.calls.reply[0].opts.parseMode, 'Markdown');
};

describe('- conversation balance', () => {
  it(
    '-- balanceConversation should reply with the user chat id and update reply markup',
    testBalanceConversation
  );
});
