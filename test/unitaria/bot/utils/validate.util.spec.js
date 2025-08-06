import { describe, it } from 'node:test';
import { askUntilValid } from '#bot/utils/validate.util';
import assert from 'assert';
import { conversationMock } from '#test/unitaria/bot/botMock/setup.mock';

describe('-- askUntilValid', () => {
  it('-- should retry when input is invalid and return valid input after', async () => {
    const replies = [];

    const contextMock = {
      reply: (msg) => {
        replies.push(msg);
      },
    };

    const result = await askUntilValid({
      conversation: conversationMock,
      context: contextMock,
      prompt: 'Ingrese su cédula:',
      validateFn: (input) => /^\d{6,}$/.test(input),
      errorMsg: 'Cédula inválida',
    });

    assert.strictEqual(result, '123456');
    assert.deepStrictEqual(replies, [
      'Ingrese su cédula:',
      'Cédula inválida',
      'Ingrese su cédula:',
    ]);
  });
});
