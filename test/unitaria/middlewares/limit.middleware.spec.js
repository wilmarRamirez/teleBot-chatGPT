import { describe, it } from 'node:test';
import assert from 'assert';
import { limiter } from '#middlewares/limit.middleware';

// Mock para req, res y next
const createMockReq = () => ({});
const createMockRes = () => {
  let statusCode = 200;
  let sentMessage = null;
  return {
    status: (code) => {
      statusCode = code;
      return {
        send: (msg) => {
          sentMessage = msg;
        },
      };
    },
    send: (msg) => {
      sentMessage = msg;
    },
    getStatus: () => statusCode,
    getSentMessage: () => sentMessage,
    headersSent: false,
  };
};

/**
 * Test: Verifica que el middleware de limitación de tasa no aplica límites si skip=true.
 * @example
 * limitMiddleware();
 */
const limitMiddleware = async () => {
  const req = createMockReq();
  const res = createMockRes();
  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };
  const middleware = limiter(true);
  await middleware(req, res, next);
  assert.strictEqual(nextCalled, true);
  assert.strictEqual(res.getSentMessage(), null);
};

describe('Rate Limiter Middleware', () => {
  it(
    'limiter middleware should skip rate limiting when skip=true',
    limitMiddleware
  );
});
