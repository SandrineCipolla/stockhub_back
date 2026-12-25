import { PrismaClient } from '@prisma/client';

let sharedClient: PrismaClient | undefined;

/**
 * Applique DB_CONNECTION_LIMIT au pool Prisma, sauf si DATABASE_URL
 * fixe déjà `connection_limit`.
 */
function buildDatasourceUrl(): string | undefined {
  const url = process.env.DATABASE_URL;
  const limit = Number(process.env.DB_CONNECTION_LIMIT);

  if (!url || !Number.isInteger(limit) || limit <= 0 || /[?&]connection_limit=/.test(url)) {
    return undefined;
  }

  return `${url}${url.includes('?') ? '&' : '?'}connection_limit=${limit}`;
}

/**
 * Instance PrismaClient unique de l'application : chaque client ouvre son propre
 * pool de connexions, il ne faut donc pas en créer d'autres.
 */
export function getPrismaClient(): PrismaClient {
  if (!sharedClient) {
    const datasourceUrl = buildDatasourceUrl();
    sharedClient = new PrismaClient(datasourceUrl ? { datasourceUrl } : undefined);
  }

  return sharedClient;
}
