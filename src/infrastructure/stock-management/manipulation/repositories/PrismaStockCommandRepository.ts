import { Item as PrismaItem, Prisma, PrismaClient } from '@prisma/client';
import { IStockCommandRepository } from '@domain/stock-management/manipulation/repositories/IStockCommandRepository';
import { Stock } from '@domain/stock-management/common/entities/Stock';
import { StockItem } from '@domain/stock-management/common/entities/StockItem';
import { DependencyTelemetry, rootDependency, rootException } from '@utils/cloudLogger';
import { ErrorMessages, NotFoundError } from '@api/errors';
import { PrismaStockWithItems } from '../types/prisma';
import { getPrismaClient } from '@infrastructure/database/prismaClient';

const DEPENDENCY_NAME = process.env.DB_DATABASE;
const DEPENDENCY_TARGET = process.env.DB_HOST;
const DEPENDENCY_TYPE = 'MySQL';

export class PrismaStockCommandRepository implements IStockCommandRepository {
  private prisma: PrismaClient;

  constructor(prismaClient?: PrismaClient) {
    this.prisma = prismaClient ?? getPrismaClient();
  }

  async save(stock: Stock, userId: number): Promise<Stock> {
    let success = false;

    try {
      const createdStock = await this.prisma.stock.create({
        data: {
          label: stock.getLabelValue(),
          description: stock.getDescriptionValue(),
          category: this.normalizeCategory(stock.category),
          userId: userId,
          items: {
            create: stock.items.map(item => ({
              label: item.label,
              description: item.description,
              quantity: item.quantity,
              minimumStock: item.minimumStock,
            })),
          },
        },
        include: {
          items: true,
        },
      });

      success = true;
      return this.toDomain(createdStock);
    } catch (error) {
      rootException(error as Error);
      throw error;
    } finally {
      rootDependency({
        name: DEPENDENCY_NAME,
        data: `prisma.stock.create({ label: ${stock.getLabelValue()}, userId: ${userId}, items: ${stock.items.length} })`,
        duration: 0,
        success: success,
        resultCode: 0,
        target: DEPENDENCY_TARGET,
        dependencyTypeName: DEPENDENCY_TYPE,
      } as DependencyTelemetry);
    }
  }

  async findById(stockId: number): Promise<Stock | null> {
    let success = false;

    try {
      const stock = await this.prisma.stock.findUnique({
        where: { id: stockId },
        include: { items: true },
      });

      if (!stock) {
        return null;
      }

      success = true;
      return this.toDomain(stock);
    } catch (error) {
      rootException(error as Error);
      throw error;
    } finally {
      rootDependency({
        name: DEPENDENCY_NAME,
        data: `prisma.stock.findUnique({ where: {id: ${stockId}} })`,
        duration: 0,
        success: success,
        resultCode: 0,
        target: DEPENDENCY_TARGET,
        dependencyTypeName: DEPENDENCY_TYPE,
      } as DependencyTelemetry);
    }
  }

  async addItemToStock(
    stockId: number,
    item: {
      label: string;
      quantity: number;
      description?: string;
      minimumStock?: number;
      note?: string;
    }
  ): Promise<Stock> {
    let success = false;

    try {
      const stock = await this.findById(stockId);
      if (!stock) {
        throw new Error(`Stock with ID ${stockId} not found`);
      }

      stock.addItem({
        label: item.label,
        quantity: item.quantity,
        description: item.description,
        minimumStock: item.minimumStock,
        note: item.note,
      });

      await this.prisma.item.create({
        data: {
          label: item.label,
          description: item.description || '',
          note: item.note?.trim() || null,
          quantity: item.quantity,
          minimumStock: item.minimumStock || 1,
          stockId: stockId,
        },
      });

      success = true;

      const updatedStock = await this.findById(stockId);
      if (!updatedStock) {
        throw new Error(`Failed to retrieve updated stock with ID ${stockId}`);
      }
      return updatedStock;
    } catch (error) {
      rootException(error as Error);
      throw error;
    } finally {
      rootDependency({
        name: DEPENDENCY_NAME,
        data: `prisma.item.create({ label: ${item.label}, stockId: ${stockId} })`,
        duration: 0,
        success: success,
        resultCode: 0,
        target: DEPENDENCY_TARGET,
        dependencyTypeName: DEPENDENCY_TYPE,
      } as DependencyTelemetry);
    }
  }

  async updateItemQuantity(stockId: number, itemId: number, newQuantity: number): Promise<Stock> {
    let success = false;

    try {
      const stock = await this.findById(stockId);
      if (!stock) {
        throw new Error(`Stock with ID ${stockId} not found`);
      }

      stock.updateItemQuantity(itemId, newQuantity);

      await this.prisma.item.update({
        where: { id: itemId },
        data: { quantity: newQuantity },
      });

      success = true;

      const updatedStock = await this.findById(stockId);
      if (!updatedStock) {
        throw new Error(`Failed to retrieve updated stock with ID ${stockId}`);
      }
      return updatedStock;
    } catch (error) {
      rootException(error as Error);
      throw error;
    } finally {
      rootDependency({
        name: DEPENDENCY_NAME,
        data: `prisma.item.update({ where: {id: ${itemId}}, data: {quantity: ${newQuantity}} })`,
        duration: 0,
        success: success,
        resultCode: 0,
        target: DEPENDENCY_TARGET,
        dependencyTypeName: DEPENDENCY_TYPE,
      } as DependencyTelemetry);
    }
  }

  async updateItem(
    stockId: number,
    itemId: number,
    data: {
      label?: string;
      description?: string;
      minimumStock?: number;
      quantity?: number;
      note?: string;
    }
  ): Promise<Stock> {
    let success = false;

    try {
      const stock = await this.findById(stockId);
      if (!stock) {
        throw new Error(`Stock with ID ${stockId} not found`);
      }

      const updateData: {
        label?: string;
        description?: string;
        minimumStock?: number;
        quantity?: number;
        note?: string;
      } = {};
      if (data.label !== undefined) updateData.label = data.label;
      if (data.description !== undefined) updateData.description = data.description;
      if (data.minimumStock !== undefined) updateData.minimumStock = data.minimumStock;
      if (data.quantity !== undefined) updateData.quantity = data.quantity;
      if (data.note !== undefined) updateData.note = data.note;

      if (Object.keys(updateData).length > 0) {
        try {
          await this.prisma.item.update({
            where: { id: itemId },
            data: updateData,
          });
        } catch (prismaError) {
          if (
            prismaError instanceof Prisma.PrismaClientKnownRequestError &&
            prismaError.code === 'P2025'
          ) {
            throw new NotFoundError(`Item with ID ${itemId} not found`, ErrorMessages.UpdateItem);
          }
          throw prismaError;
        }
      }

      success = true;

      const updatedStock = await this.findById(stockId);
      if (!updatedStock) {
        throw new Error(`Failed to retrieve updated stock with ID ${stockId}`);
      }
      return updatedStock;
    } catch (error) {
      rootException(error as Error);
      throw error;
    } finally {
      rootDependency({
        name: DEPENDENCY_NAME,
        data: `prisma.item.update({ where: {id: ${itemId}}, data: ${JSON.stringify(data)} })`,
        duration: 0,
        success: success,
        resultCode: 0,
        target: DEPENDENCY_TARGET,
        dependencyTypeName: DEPENDENCY_TYPE,
      } as DependencyTelemetry);
    }
  }

  async updateStock(
    stockId: number,
    data: {
      label?: string;
      description?: string;
      category?: string;
    }
  ): Promise<Stock> {
    let success = false;

    try {
      const stock = await this.findById(stockId);
      if (!stock) {
        throw new Error(`Stock with ID ${stockId} not found`);
      }

      const updateData: {
        label?: string;
        description?: string;
        category?: string;
      } = {};

      if (data.label !== undefined) {
        updateData.label = data.label;
      }

      if (data.description !== undefined) {
        updateData.description = data.description;
      }

      if (data.category !== undefined) {
        updateData.category = this.normalizeCategory(data.category);
      }

      await this.prisma.stock.update({
        where: { id: stockId },
        data: updateData,
      });

      success = true;

      const updatedStock = await this.findById(stockId);
      if (!updatedStock) {
        throw new Error(`Failed to retrieve updated stock with ID ${stockId}`);
      }
      return updatedStock;
    } catch (error) {
      rootException(error as Error);
      throw error;
    } finally {
      rootDependency({
        name: DEPENDENCY_NAME,
        data: `prisma.stock.update({ where: {id: ${stockId}}, data: ${JSON.stringify(data)} })`,
        duration: 0,
        success: success,
        resultCode: 0,
        target: DEPENDENCY_TARGET,
        dependencyTypeName: DEPENDENCY_TYPE,
      } as DependencyTelemetry);
    }
  }

  async deleteStock(stockId: number): Promise<void> {
    let success = false;

    try {
      const stock = await this.findById(stockId);
      if (!stock) {
        throw new Error(`Stock with ID ${stockId} not found`);
      }

      // Items are deleted automatically via onDelete: Cascade
      await this.prisma.stock.delete({
        where: { id: stockId },
      });

      success = true;
    } catch (error) {
      rootException(error as Error);
      throw error;
    } finally {
      rootDependency({
        name: DEPENDENCY_NAME,
        data: `prisma.stock.delete({ where: {id: ${stockId}} }) with cascade`,
        duration: 0,
        success: success,
        resultCode: 0,
        target: DEPENDENCY_TARGET,
        dependencyTypeName: DEPENDENCY_TYPE,
      } as DependencyTelemetry);
    }
  }

  async deleteItem(stockId: number, itemId: number): Promise<void> {
    let success = false;

    try {
      await this.prisma.item.delete({
        where: { id: itemId, stockId: stockId },
      });

      success = true;
    } catch (error) {
      rootException(error as Error);
      throw error;
    } finally {
      rootDependency({
        name: DEPENDENCY_NAME,
        data: `prisma.item.delete({ where: {id: ${itemId}, stockId: ${stockId}} })`,
        duration: 0,
        success: success,
        resultCode: 0,
        target: DEPENDENCY_TARGET,
        dependencyTypeName: DEPENDENCY_TYPE,
      } as DependencyTelemetry);
    }
  }

  private normalizeCategory(category: string): string {
    const trimmed = category.trim();

    if (!trimmed) {
      throw new Error('Invalid category: category cannot be empty');
    }

    if (trimmed.length > 50) {
      throw new Error('Invalid category: category cannot exceed 50 characters');
    }

    return trimmed;
  }

  private toDomain(prismaStock: PrismaStockWithItems): Stock {
    const items =
      prismaStock.items?.map(
        (item: PrismaItem) =>
          new StockItem(
            item.id,
            item.label ?? '',
            item.quantity ?? 0,
            item.description ?? '',
            item.minimumStock,
            item.stockId ?? prismaStock.id,
            item.updatedAt,
            item.note
          )
      ) || [];

    return new Stock(
      prismaStock.id,
      prismaStock.label,
      prismaStock.description ?? '',
      prismaStock.category,
      items
    );
  }
}
