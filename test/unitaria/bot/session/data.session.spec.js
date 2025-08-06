import { describe, it } from 'node:test';
import assert from 'assert';
import { initialSession } from '#bot/session/data.session';

const testInitialSession = () => {
  const session = initialSession();

  // Verifica que el objeto no sea undefined
  assert.notStrictEqual(session, undefined);

  // Verifica que las propiedades existan y tengan los valores esperados
  assert.strictEqual(session.customer, undefined);
  assert.strictEqual(session.user, undefined);
  assert.strictEqual(session.chatId, undefined);
  assert.strictEqual(session.balance, undefined);
  assert.strictEqual(session.language, undefined);
};

describe('- initial session data', () => {
  it(
    '-- initialSession should return an object with default values',
    testInitialSession
  );
});
