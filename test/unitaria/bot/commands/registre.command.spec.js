import { describe, it } from 'node:test';
import assert from 'assert';
import { registerCommands } from '#bot/commands/registre.command';

describe('-- registreCommands', () => {
  it('-- should register register command and reply with register message', () => {
    let capturedHandler;

    // Mock del bot
    const botMock = {
      command: (cmd, register) => {
        assert.strictEqual(cmd, 'register');
        capturedHandler = register;
      },
    };

    registerCommands(botMock);

    // Mock del ctx (contexto)
    const replyMessages = [];
    const ctxMock = {
      reply: (msg) => replyMessages.push(msg),
    };

    capturedHandler(ctxMock);

    assert.deepStrictEqual(replyMessages, [
      'Comando de registro activado. Por favor, sigue las instrucciones.',
    ]);
  });
});
