import { PrismaClient } from '@prisma/client';
import {
  CachedAISuggestions,
  IPredictionRepository,
  PredictionResult,
} from '@domain/prediction/repositories/IPredictionRepository';
import { getPrismaClient } from '@infrastructure/database/prismaClient';

export class PrismaStockPredictionRepository implements IPredictionRepository {
  constructor(private readonly prisma: PrismaClient = getPrismaClient()) {}

  async save(prediction: Omit<PredictionResult, 'generatedAt'>): Promise<PredictionResult> {
    const saved = await this.prisma.stockPrediction.create({
      data: {
        itemId: prediction.itemId,
        daysUntilEmpty: prediction.daysUntilEmpty,
        avgDailyConsumption: prediction.avgDailyConsumption,
        trend: prediction.trend,
        recommendedRestock: prediction.recommendedRestock,
        simulatedFallback: prediction.simulatedFallback,
      },
    });

    return {
      itemId: saved.itemId,
      daysUntilEmpty: saved.daysUntilEmpty,
      avgDailyConsumption: saved.avgDailyConsumption,
      trend: saved.trend as PredictionResult['trend'],
      recommendedRestock: saved.recommendedRestock,
      simulatedFallback: saved.simulatedFallback,
      generatedAt: saved.generatedAt,
    };
  }

  async getLatest(itemId: number): Promise<PredictionResult | null> {
    const record = await this.prisma.stockPrediction.findFirst({
      where: { itemId },
      orderBy: { generatedAt: 'desc' },
    });

    if (!record) return null;

    return {
      itemId: record.itemId,
      daysUntilEmpty: record.daysUntilEmpty,
      avgDailyConsumption: record.avgDailyConsumption,
      trend: record.trend as PredictionResult['trend'],
      recommendedRestock: record.recommendedRestock,
      simulatedFallback: record.simulatedFallback,
      generatedAt: record.generatedAt,
    };
  }

  async saveAISuggestions(itemId: number, suggestions: object[]): Promise<void> {
    const latest = await this.prisma.stockPrediction.findFirst({
      where: { itemId },
      orderBy: { generatedAt: 'desc' },
    });

    if (!latest) return;

    await this.prisma.stockPrediction.update({
      where: { id: latest.id },
      data: { aiSuggestions: suggestions, aiGeneratedAt: new Date() },
    });
  }

  async getCachedAISuggestions(itemId: number): Promise<CachedAISuggestions | null> {
    const record = await this.prisma.stockPrediction.findFirst({
      where: { itemId, aiGeneratedAt: { not: null } },
      orderBy: { generatedAt: 'desc' },
    });

    if (!record?.aiSuggestions || !record.aiGeneratedAt) return null;

    return {
      data: record.aiSuggestions as object[],
      generatedAt: record.aiGeneratedAt,
    };
  }
}
