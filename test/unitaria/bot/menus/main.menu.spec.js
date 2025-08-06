import { Menu } from '@grammyjs/menu';
import assert from 'assert';
import { createMainMenu } from '#bot/menus/main.menu'; // Ajusta esta ruta según tu estructura
import { test } from 'node:test';

test('createMainMenu should register submenus: register, balance, about', () => {
  const menu = createMainMenu();

  // Verifica que sea una instancia de Menu
  assert.ok(menu instanceof Menu);

  // Asegúrate de que el índice tenga los menús esperados
  const submenuIds = [...menu.index.keys()].filter((id) => id !== 'root');

  assert.deepStrictEqual(
    submenuIds.sort(),
    ['register', 'balance', 'about'].sort(),
    'Debe contener los submenús esperados'
  );
});
