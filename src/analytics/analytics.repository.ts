import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async upsertVisitorSession(data: {
    visitorId: string;
    ipHash: string;
    userAgent: string;
  }) {
    const existing = await this.prisma.visitorSession.findFirst({
      where: { visitorId: data.visitorId, endedAt: null },
      orderBy: { startedAt: 'desc' },
    });

    if (existing) {
      return this.prisma.visitorSession.update({
        where: { id: existing.id },
        data: { lastSeenAt: new Date(), ipHash: data.ipHash, userAgent: data.userAgent },
      });
    }

    return this.prisma.visitorSession.create({
      data: {
        visitorId: data.visitorId,
        ipHash: data.ipHash,
        userAgent: data.userAgent,
      },
    });
  }

  async endVisitorSession(visitorId: string) {
    const active = await this.prisma.visitorSession.findFirst({
      where: { visitorId, endedAt: null },
      orderBy: { startedAt: 'desc' },
    });

    if (active) {
      return this.prisma.visitorSession.update({
        where: { id: active.id },
        data: { endedAt: new Date() },
      });
    }
  }

  async getOnlineVisitorsCount(): Promise<number> {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const result = await this.prisma.$queryRaw<Array<{ count: bigint }>>`
      SELECT COUNT(DISTINCT "visitorId")::bigint AS count
      FROM "VisitorSession"
      WHERE "lastSeenAt" >= ${fiveMinutesAgo}
        AND "endedAt" IS NULL
    `;
    return Number(result[0]?.count ?? 0);
  }

  async getTodayVisitorsCount(): Promise<number> {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const result = await this.prisma.$queryRaw<Array<{ count: bigint }>>`
      SELECT COUNT(DISTINCT "visitorId")::bigint AS count
      FROM "VisitorSession"
      WHERE "startedAt" >= ${startOfDay}
    `;
    return Number(result[0]?.count ?? 0);
  }

  async getTotalVisitorsCount(): Promise<number> {
    const result = await this.prisma.$queryRaw<Array<{ count: bigint }>>`
      SELECT COUNT(DISTINCT "visitorId")::bigint AS count
      FROM "VisitorSession"
    `;
    return Number(result[0]?.count ?? 0);
  }

  async getTotalViews(): Promise<number> {
    const result = await this.prisma.post.aggregate({
      _sum: { views: true },
    });
    return result._sum.views ?? 0;
  }

  async getTotalPosts(): Promise<number> {
    return this.prisma.post.count({ where: { published: true } });
  }

  async getMostViewedPosts(limit = 10) {
    return this.prisma.post.findMany({
      where: { published: true },
      orderBy: { views: 'desc' },
      take: limit,
      include: {
        media: { where: { type: 'image' }, take: 1 },
      },
    });
  }

  async getRecentVisitors(limit = 10) {
    return this.prisma.visitorSession.findMany({
      orderBy: { startedAt: 'desc' },
      take: limit,
      select: {
        id: true,
        visitorId: true,
        startedAt: true,
        lastSeenAt: true,
        endedAt: true,
      },
    });
  }

  async getViewsPerDay(days = 14) {
    const result = await this.prisma.$queryRaw<
      Array<{ date: string; count: bigint }>
    >`
      SELECT
        DATE("createdAt")::text AS date,
        COUNT(*)::bigint AS count
      FROM "VisitorSession"
      WHERE "createdAt" >= NOW() - (${days} || ' days')::interval
      GROUP BY DATE("createdAt")
      ORDER BY date ASC
    `;
    return result.map((r) => ({ date: r.date, count: Number(r.count) }));
  }

  async getVisitorsPerDay(days = 14) {
    const result = await this.prisma.$queryRaw<
      Array<{ date: string; count: bigint }>
    >`
      SELECT
        DATE("startedAt")::text AS date,
        COUNT(DISTINCT "visitorId")::bigint AS count
      FROM "VisitorSession"
      WHERE "startedAt" >= NOW() - (${days} || ' days')::interval
      GROUP BY DATE("startedAt")
      ORDER BY date ASC
    `;
    return result.map((r) => ({ date: r.date, count: Number(r.count) }));
  }
}
