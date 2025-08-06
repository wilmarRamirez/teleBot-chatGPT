import { describe, it } from 'node:test';
import assert from 'assert';
import { helpCommands } from '#bot/commands/help.command';

describe('-- helpCommands', () => {
  it('-- should register help command and reply with help message', () => {
    let capturedHandler;

    // Mock del bot
    const botMock = {
      command: (cmd, handler) => {
        assert.strictEqual(cmd, 'help'); // Verifica que se registre el comando correcto
        capturedHandler = handler;
      },
    };

    // Ejecutamos la función que registra los comandos
    helpCommands(botMock);

    // Mock del ctx (contexto)
    const replyMessages = [];
    const ctxMock = {
      reply: (msg) => replyMessages.push(msg),
    };

    // Ejecutamos el handler registrado como si se disparara el comando /help
    capturedHandler(ctxMock);

    // Verificamos la respuesta
    assert.deepStrictEqual(replyMessages, [
      'Comandos disponibles:\n/start - Iniciar\n/help - Ayuda',
    ]);
  });
});
