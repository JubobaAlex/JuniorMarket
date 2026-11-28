import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

const MAX_HISTORY = 50;

@Injectable()
export class ViewedService {
  constructor(private readonly prisma: PrismaService) {}

  async addBatch(userId: number, productIds: number[]): Promise<void> {
    if (productIds.length === 0) return;

    const existing = await this.prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true },
    });
    const validIds = existing.map((p) => p.id);
    if (validIds.length === 0) return;

    await this.prisma.$executeRaw`
      INSERT INTO "RecentlyViewed" ("userId", "productId", "viewedAt")
      VALUES ${Prisma.join(
        validIds.map((id) => Prisma.sql`(${userId}, ${id}, NOW())`),
      )}
      ON CONFLICT ("userId", "productId")
      DO UPDATE SET "viewedAt" = NOW()
    `;

    await this.prisma.$executeRaw`
      DELETE FROM "RecentlyViewed"
      WHERE "userId" = ${userId}
        AND "id" NOT IN (
          SELECT "id" FROM "RecentlyViewed"
          WHERE "userId" = ${userId}
          ORDER BY "viewedAt" DESC
          LIMIT ${MAX_HISTORY}
        )
    `;
  }

  async list(userId: number, limit = 20) {
    return this.prisma.recentlyViewed.findMany({
      where: { userId },
      orderBy: { viewedAt: 'desc' },
      take: limit,
      include: {
        product: {
          select: {
            id: true,
            title: true,
            price: true,
            imageUrl: true,
          },
        },
      },
    });
  }
}