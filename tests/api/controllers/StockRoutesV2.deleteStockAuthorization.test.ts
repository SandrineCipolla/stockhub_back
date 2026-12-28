import express from 'express';
import request from 'supertest';

import configureStockRoutesV2 from '@api/routes/StockRoutesV2';
import { AuthorizationRepository } from '@authorization/repositories/AuthorizationRepository';
import { DeleteStockCommandHandler } from '@domain/stock-management/manipulation/use-cases/DeleteStockCommandHandler';

const OWNER_ID = 1;
const GUEST_ID = 2;
const STOCK_ID = 10;

const deleteStockAs = async (userId: number) => {
  jest
    .spyOn(AuthorizationRepository.prototype, 'findUserByEmail')
    .mockResolvedValue({ id: userId } as never);

  const app = express();
  app.use(express.json());
  app.use((req, _res, next) => {
    (req as express.Request & { userID: string }).userID = 'user-oid';
    next();
  });
  app.use(await configureStockRoutesV2());

  return request(app).delete(`/stocks/${STOCK_ID}`);
};

describe('DELETE /stocks/:stockId authorization', () => {
  let handleDelete: jest.SpyInstance;

  beforeEach(() => {
    jest
      .spyOn(AuthorizationRepository.prototype, 'findStockById')
      .mockResolvedValue({ id: STOCK_ID, userId: OWNER_ID } as never);
    handleDelete = jest
      .spyOn(DeleteStockCommandHandler.prototype, 'handle')
      .mockResolvedValue(undefined as never);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('when the user owns the stock', () => {
    it('should delete the stock and return 204', async () => {
      const response = await deleteStockAs(OWNER_ID);

      expect(response.status).toBe(204);
      expect(handleDelete).toHaveBeenCalledTimes(1);
    });
  });

  describe.each(['EDITOR', 'VIEWER', 'VIEWER_CONTRIBUTOR'])(
    'when the user is a %s collaborator',
    role => {
      it('should return 403 and keep the stock', async () => {
        jest
          .spyOn(AuthorizationRepository.prototype, 'findCollaboratorByUserAndStock')
          .mockResolvedValue({ role } as never);

        const response = await deleteStockAs(GUEST_ID);

        expect(response.status).toBe(403);
        expect(handleDelete).not.toHaveBeenCalled();
      });
    }
  );
});
