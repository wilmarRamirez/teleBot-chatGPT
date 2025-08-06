export const setupMenusMock = () => ({
  settingsClone: { id: 'settingsClone' },
  nameMenu: { id: 'nameMenu' },
});

export const createContextMock = (userId = 12345) => {
  const calls = { reply: [], editMessageReplyMarkup: [] };
  return {
    from: { id: userId, 'first_name': 'TestName' },
    reply: (msg, opts) => {
      calls.reply.push({ msg, opts });
    },
    editMessageReplyMarkup: (opts) => {
      calls.editMessageReplyMarkup.push(opts);
    },
    calls,
  };
};

let callCount = 0;
// Mock de conversation con método external
export const conversationMock = {
  external: (fn) => fn({ session: {} }),
  halt: async () => {
    /* */
  },
  form: {
    text: () => {
      callCount++;
      return callCount === 1 ? 'abc' : '123456'; // Primero inválido, luego válido
    },
  },
  menu: (id) => ({
    id: id === 'register' ? 'settingsClone' : 'nameMenu',
    text(label, handler) {
      if (label === 'Cancel' && typeof handler === 'function') {
        handler({
          reply: async () => {
            /* */
          },
          menu: {
            nav: async () => {
              /* */
            },
          },
        });
      }
      return this;
    },
    back() {
      return this;
    },
  }),
};
