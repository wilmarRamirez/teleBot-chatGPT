import { describe, it } from 'node:test';
import assert from 'assert';
import { cors } from '#middlewares/cors.middleware';

/**
 * Crea un mock del objeto de respuesta con métodos para manejar headers.
 * @returns {{ header: Function, getHeaders: Function }} Un objeto simulado de respuesta con métodos para manejar headers.
 * @example
 * createMockResponse(); // Crea un mock de respuesta con métodos para manejar headers.
 */
const createMockResponse = () => {
  const responseHeaders = {};
  return {
    header: (headerName, headerValue) => {
      responseHeaders[headerName] = headerValue;
    },
    getHeaders: () => responseHeaders,
  };
};

/**
 * Test: Verifica que el middleware CORS agrega los headers por defecto.
 * @example
 * shouldAddDefaultCorsHeaders();
 */
const shouldAddDefaultCorsHeaders = () => {
  const res = createMockResponse();
  let wasNextCalled = false;
  const next = () => {
    wasNextCalled = true;
  };
  cors({})(null, res, next);
  const headers = res.getHeaders();
  assert.strictEqual(headers['Access-Control-Allow-Origin'], '*');
  assert.strictEqual(
    headers['Access-Control-Allow-Methods'],
    'GET, POST, PUT, DELETE'
  );
  assert.strictEqual(
    headers['Access-Control-Allow-Headers'],
    'Content-Type, Authorization'
  );
  assert.strictEqual(wasNextCalled, true);
};

/**
 * Test: Verifica que el middleware no agrega headers si skip=true.
 * @example
 * shouldNotAddHeadersWhenSkipIsTrue();
 */
const shouldNotAddHeadersWhenSkipIsTrue = () => {
  const res = createMockResponse();
  let wasNextCalled = false;
  const next = () => {
    wasNextCalled = true;
  };
  cors({ skip: true })(null, res, next);
  const headers = res.getHeaders();
  assert.deepStrictEqual(headers, {});
  assert.strictEqual(wasNextCalled, true);
};

/**
 * Test: Verifica que el middleware permite personalizar origin y métodos.
 * @example
 * shouldAllowCustomOriginAndMethods();
 */
const shouldAllowCustomOriginAndMethods = () => {
  const res = createMockResponse();
  let wasNextCalled = false;
  const next = () => {
    wasNextCalled = true;
  };
  cors({ origin: 'https://test.com', methods: ['get', 'post'] })(
    null,
    res,
    next
  );
  const headers = res.getHeaders();
  assert.strictEqual(
    headers['Access-Control-Allow-Origin'],
    'https://test.com'
  );
  assert.strictEqual(headers['Access-Control-Allow-Methods'], 'GET, POST');
  assert.strictEqual(wasNextCalled, true);
};

/**
 * Test: Verifica que el middleware permite personalizar los headers.
 * @example
 * shouldAllowCustomHeaders();
 */
const shouldAllowCustomHeaders = () => {
  const res = createMockResponse();
  let wasNextCalled = false;
  const next = () => {
    wasNextCalled = true;
  };
  cors({ headers: ['X-Custom', 'Authorization'] })(null, res, next);
  const headers = res.getHeaders();
  assert.strictEqual(
    headers['Access-Control-Allow-Headers'],
    'X-Custom, Authorization'
  );
  assert.strictEqual(wasNextCalled, true);
};

describe('CORS Middleware', () => {
  it('should add default CORS headers', shouldAddDefaultCorsHeaders);
  it(
    'should not add headers when skip option is true',
    shouldNotAddHeadersWhenSkipIsTrue
  );
  it(
    'should allow custom origin and methods',
    shouldAllowCustomOriginAndMethods
  );
  it('should allow custom headers', shouldAllowCustomHeaders);
});
