import { beforeEach, describe, it, mock } from 'node:test';
import { UrlBuilder } from '#utils/url.utils';
import assert from 'node:assert';

const urlBuilder = new UrlBuilder('https://api.example.com');
const urlResponse = [
  'https://api.example.com/users/123?app=myApp',
  'https://api.example.com/users?app=myApp',
  'https://api.example.com/users',
  'https://api.example.com/users/123',
  'https://api.example.com/users?app=myApp&&where=id==12345678901234567890',
  'https://api.example.com/users?&where=id==12345678901234567890',
  'https://api.example.com/users?app=myApp&where=name=="John"',
  'https://api.example.com/users?&where=name=="John"',
  'https://api.example.com/users?&where=prueba%larga=== ejemplo',
  'https://api.example.com/users?app=app&&where=prueba%larga=== ejemplo',
];

const buildUrlCaseGet = () => {
  mock.method(urlBuilder, 'buildGetUrl', () => urlResponse[0]);
  const url = urlBuilder.buildUrl({
    method: 'get',
    reports: 'users',
    ID: '123',
    app: 'myApp',
  });

  assert.strictEqual(url, urlResponse[0]);
};

const buildUrlCasePost = () => {
  const testCases = [
    {
      input: { method: 'post', reports: 'users', ID: '123', app: 'myApp' },
      expected: urlResponse[1],
    },
    {
      input: {
        method: 'post',
        reports: 'users',
        ID: '123',
      },
      expected: urlResponse[2],
    },
  ];
  testCases.forEach(({ input, expected }) => {
    const url = urlBuilder.buildUrl(input);
    assert.strictEqual(url, expected);
  });
};

const buildUrlCaseDefault = () => {
  mock.method(urlBuilder, 'buildGetUrl', () => urlResponse[0]);

  const testCases = [
    {
      input: { method: 'patch', reports: 'users', ID: '123', app: 'myApp' },
      expected: urlResponse[0],
    },
    {
      input: {
        method: 'patch',
        reports: 'users',
        ID: '123',
      },
      expected: urlResponse[3],
    },
  ];

  testCases.forEach(({ input, expected }) => {
    const url = urlBuilder.buildUrl(input);
    assert.strictEqual(url, expected);
  });
};

const buildGetUrlWithID = () => {
  const testCases = [
    {
      input: { reports: 'users', ID: '123', app: 'myApp' },
      expected: urlResponse[0],
    },
    {
      input: { reports: 'users', ID: '123' },
      expected: urlResponse[3],
    },
    {
      input: { reports: 'users', condition: 'prueba%larga=== ejemplo' },
      expected: urlResponse[8],
    },
    {
      input: {
        reports: 'users',
        condition: 'prueba%larga=== ejemplo',
        app: 'app',
      },
      expected: urlResponse[9],
    },
  ];

  testCases.forEach(({ input, expected }) => {
    const url = urlBuilder.buildGetUrl(input);
    assert.strictEqual(url, expected);
  });
};

const buildGetUrlWithoutID = () => {
  mock.method(urlBuilder, 'buildGetParamsUrl', () => urlResponse[0]);
  const url = urlBuilder.buildGetUrl({
    reports: 'users',
    params: { fields: 'name', value: 'John' },
    app: 'myApp',
  });

  assert.strictEqual(url, urlResponse[0]);
};

const buildParamsUrlWithParams = () => {
  mock.method(urlBuilder, 'buildGetParamsUrl', () => urlResponse[0]);
  const url = urlBuilder.buildParamsUrl({
    reports: 'users',
    params: { fields: 'name', value: 'John' },
    app: 'myApp',
  });

  assert.strictEqual(url, urlResponse[0]);
};

const buildParamsUrlWithoutParams = () => {
  const testCases = [
    { input: { reports: 'users', app: 'myApp' }, expected: urlResponse[1] },
    { input: { reports: 'users' }, expected: urlResponse[2] },
  ];

  testCases.forEach(({ input, expected }) => {
    const url = urlBuilder.buildParamsUrl(input);
    assert.strictEqual(url, expected);
  });
};

const buildGetParamsUrlWithParams = () => {
  const testCases = [
    {
      input: {
        reports: 'users',
        params: { fields: 'id', value: '12345678901234567890' },
        app: 'myApp',
      },
      expected: urlResponse[4],
    },
    {
      input: {
        reports: 'users',
        params: { fields: 'id', value: '12345678901234567890' },
      },
      expected: urlResponse[5],
    },
  ];

  testCases.forEach(({ input, expected }) => {
    const url = urlBuilder.buildGetParamsUrl(input);
    assert.strictEqual(url, expected);
  });
};

const postUrl = () => {
  const testCases = [
    {
      input: {
        method: 'post',
        reports: 'users',
        params: { fields: 'name', value: 'John' },
        app: 'myApp',
      },
      expected: urlResponse[6],
    },
    {
      input: {
        method: 'post',
        reports: 'users',
        params: { fields: 'name', value: 'John' },
      },
      expected: urlResponse[7],
    },
  ];

  testCases.forEach(({ input, expected }) => {
    const url = urlBuilder.buildGetParamsUrl(input);
    assert.strictEqual(url, expected);
  });
};

describe('- UrlBuilder', () => {
  beforeEach(() => {
    mock.restoreAll();
  });

  describe('-- function buildUrl', () => {
    it('--- should build a case GET URL ', buildUrlCaseGet);
    it('--- should build a case POST URL ', buildUrlCasePost);
    it('--- should build a case Default URL ', buildUrlCaseDefault);
  });

  describe('-- function buildGetUrl', () => {
    it('--- should buildGetUrl with ID', buildGetUrlWithID);
    it('--- should buildGetUrl with params', buildGetUrlWithoutID);
  });

  describe('-- function buildParamsUrl', () => {
    it('--- should buildParamsUrl with params', buildParamsUrlWithParams);
    it('--- should buildParamsUrl without params', buildParamsUrlWithoutParams);
  });

  describe('-- function buildParamsUrl', () => {
    it(
      '--- should buildParamsUrl with params BigInt value',
      buildGetParamsUrlWithParams
    );
    it('--- should buildParamsUrl without params', postUrl);
  });
});
