const mockPrismaConstructor = jest.fn();

jest.mock('@prisma/client', () => ({ PrismaClient: mockPrismaConstructor }));

async function buildClient(url: string, limit: string) {
  process.env.DATABASE_URL = url;
  process.env.DB_CONNECTION_LIMIT = limit;

  await jest.isolateModulesAsync(async () => {
    const { getPrismaClient } = await import('@infrastructure/database/prismaClient');
    getPrismaClient();
  });

  return mockPrismaConstructor.mock.calls[0][0];
}

describe('getPrismaClient', () => {
  const initialEnv = { ...process.env };

  beforeEach(() => mockPrismaConstructor.mockClear());

  afterAll(() => {
    process.env = initialEnv;
  });

  it.each([
    ['mysql://db/stockhub', 'mysql://db/stockhub?connection_limit=5'],
    [
      'mysql://db/stockhub?sslaccept=strict',
      'mysql://db/stockhub?sslaccept=strict&connection_limit=5',
    ],
  ])('applies DB_CONNECTION_LIMIT to %s', async (url, datasourceUrl) => {
    expect(await buildClient(url, '5')).toEqual({ datasourceUrl });
  });

  it.each([
    ['mysql://db/stockhub?connection_limit=2', '5'],
    ['mysql://db/stockhub', ''],
    ['mysql://db/stockhub', 'abc'],
  ])('keeps DATABASE_URL untouched for %s and limit "%s"', async (url, limit) => {
    expect(await buildClient(url, limit)).toBeUndefined();
  });
});
