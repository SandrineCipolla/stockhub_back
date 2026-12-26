import express from 'express';
import passport from 'passport';

const mockFindUnique = jest.fn();
const mockPrismaConstructor = jest.fn();

jest.mock('@prisma/client', () => ({
  ...jest.requireActual('@prisma/client'),
  PrismaClient: jest.fn().mockImplementation(() => {
    mockPrismaConstructor();
    return { user: { findUnique: mockFindUnique, upsert: jest.fn() } };
  }),
}));

type Done = (error: Error | null, user?: unknown, info?: unknown) => void;
type Verify = (req: express.Request, token: object, done: Done) => Promise<void>;

let mockVerify: Verify;

jest.mock('passport-azure-ad', () => ({
  __esModule: true,
  default: {
    BearerStrategy: jest.fn().mockImplementation((_options: object, verify: Verify) => {
      mockVerify = verify;
      return {};
    }),
  },
}));

import '@authentication/authBearerStrategy';
import configureStockRoutesV2 from '@api/routes/StockRoutesV2';
import { authenticationMiddleware } from '@authentication/authenticateMiddleware';

const token = { scp: 'access', emails: ['user@example.com'] };

async function verify(payload: object) {
  const done = jest.fn();
  await mockVerify({} as express.Request, payload, done);
  return done;
}

function respondWith(error: Error | null, user: unknown) {
  jest.spyOn(passport, 'authenticate').mockImplementation(((
    _strategy: string,
    _options: object,
    callback: Done
  ) => {
    return () => callback(error, user);
  }) as never);

  const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
  authenticationMiddleware({} as express.Request, res as unknown as express.Response, jest.fn());
  return res;
}

describe('Authentication', () => {
  beforeEach(() => {
    mockFindUnique.mockReset().mockResolvedValue({ id: 1 });
  });

  afterEach(() => jest.restoreAllMocks());

  it('shares one PrismaClient between startup and authenticated requests', async () => {
    await configureStockRoutesV2();

    for (let request = 0; request < 3; request++) {
      const done = await verify(token);
      expect(done).toHaveBeenCalledWith(null, expect.anything(), token);
    }

    expect(mockPrismaConstructor).toHaveBeenCalledTimes(1);
  });

  it('reports a database failure as an error, not as a rejected token', async () => {
    const failure = new Error('Too many connections');
    mockFindUnique.mockRejectedValue(failure);

    const done = await verify(token);

    expect(done).toHaveBeenCalledWith(failure, null);
  });

  it.each([
    ['without scope', { emails: ['user@example.com'] }],
    ['without email', { scp: 'access' }],
  ])('rejects a token %s without raising an error', async (_label, payload) => {
    const done = await verify(payload);

    expect(done).toHaveBeenCalledWith(null, false, expect.any(String));
  });

  it('answers 500 on a technical error without leaking its message', () => {
    const res = respondWith(new Error('Too many connections'), false);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Internal Server Error' });
  });

  it('answers 401 when the user is not authenticated', () => {
    const res = respondWith(null, false);

    expect(res.status).toHaveBeenCalledWith(401);
  });
});
