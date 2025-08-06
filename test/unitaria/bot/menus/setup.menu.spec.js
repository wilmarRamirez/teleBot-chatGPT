import { describe, it } from 'node:test';
import assert from 'assert';
import { conversationMock } from '#test/unitaria/bot/botMock/setup.mock';
import { setupMenus } from '#bot/menus/setup.menu';

const testSetupMenus = () => {
  const { settingsClone, nameMenu } = setupMenus(conversationMock);

  // Verifica que settingsClone y nameMenu no sean undefined
  assert.notStrictEqual(settingsClone, undefined);
  assert.notStrictEqual(nameMenu, undefined);
  // Verifica que los objetos tengan la estructura esperada
  assert.deepStrictEqual(settingsClone.id, 'settingsClone');
  assert.deepStrictEqual(nameMenu.id, 'nameMenu');
};
describe('- setup menus', () => {
  it('-- setupMenus should return the correct menus', testSetupMenus);
});
