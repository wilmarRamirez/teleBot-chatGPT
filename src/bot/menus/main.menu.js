import { Menu } from '@grammyjs/menu';

/**
 * Crear menu principal y sus submenus.
 * @returns {Menu} le menu principal instancia
 * @example
 * const mainMenu = createMainMenu();
 */
export const createMainMenu = () => {
  const menu = new Menu('root')
    .submenu('Registrar', 'register')
    .submenu('Saldo', 'balance')
    .submenu('About', 'about');

  const register = new Menu('register')
    .text('Cliente', (ctx) => ctx.conversation.enter('customer'))
    .text('Usuario', (ctx) => ctx.conversation.enter('user'))
    .back('Back');

  const balance = new Menu('balance')
    .text('Consultar saldo', (ctx) => ctx.conversation.enter('checkBalance'))
    .text('Abonar', (ctx) => ctx.conversation.enter('pay'))
    .back('Back');

  const about = new Menu('about').back('Back');

  menu.register(register);
  menu.register(balance);
  menu.register(about);

  return menu;
};
