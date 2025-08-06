export const setupMenus = (conversation) => {
  const settingsClone = conversation
    .menu('register')
    .text('Cliente')
    .text('Usuario')
    .back('Back');

  const nameMenu = conversation.menu().text('Cancel', async (cancelCtx) => {
    cancelCtx.reply('Operación cancelada....');
    await cancelCtx.menu.nav('register', { immediate: true });
    await conversation.halt();
  });

  return { settingsClone, nameMenu };
};
