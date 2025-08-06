import { describe, it } from 'node:test';
import { getMainText, startCommand } from '#bot/commands/start.command';
import assert from 'assert';
import { setupMenusMock } from '#test/unitaria/bot/botMock/setup.mock';

const testStartCommand = () => {
  let capturedHandler;

  // Mock del bot
  const botMock = {
    command: (cmd, start) => {
      assert.strictEqual(cmd, 'start');
      capturedHandler = start;
    },
  };

  const getMainTextMock = (name) =>
    `¡Hola ${name}! 👋,  Bienvenido al servicio automático. ¿Qué deseas hacer hoy?`;

  startCommand(botMock, setupMenusMock, getMainTextMock);
  const firstName = 'test';
  // Mock del ctx (contexto)
  const replyMessages = [];
  const ctxMock = {
    from: {
      'first_name': firstName,
    },
    reply: (msg) => replyMessages.push(msg),
  };

  capturedHandler(ctxMock);

  assert.deepStrictEqual(replyMessages, [
    `¡Hola ${firstName}! 👋,  Bienvenido al servicio automático. ¿Qué deseas hacer hoy?`,
  ]);
};

const testgetMainText = () => {
  const name = 'Juan';
  const expectedMessage = `¡Hola ${name}! 👋,  Bienvenido al servicio automático para nuestros clientes y usuarios TecnoSuper. ¿Qué deseas hacer hoy?\n\n📝 Selecciona una opción:`;
  assert.strictEqual(getMainText(name), expectedMessage);
};

describe('-- startCommand', () => {
  it(
    '-- should register start command and reply with start message',
    testStartCommand
  );
  it('-- getMainText should return a welcome message', testgetMainText);
});
