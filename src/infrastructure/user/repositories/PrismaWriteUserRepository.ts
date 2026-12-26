import { PrismaClient } from '@prisma/client';
import { IWriteUserRepository } from '@domain/user/repositories/IWriteUserRepository';
import { rootDatabase } from '@utils/logger';
import { getPrismaClient } from '@infrastructure/database/prismaClient';

export class PrismaWriteUserRepository implements IWriteUserRepository {
  private prisma: PrismaClient;

  constructor(prismaClient?: PrismaClient) {
    this.prisma = prismaClient ?? getPrismaClient();
  }

  async addUser(email: string): Promise<void> {
    await this.prisma.user.upsert({
      where: { email },
      create: { email },
      update: {},
    });
    rootDatabase.info(`User added successfully: ${email}`);
  }
}
