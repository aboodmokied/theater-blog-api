import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AnalyticsRepository } from './analytics.repository';

@Injectable()
export class AnalyticsService {
  private readonly viewCooldowns = new Map<string, number>();
  private static readonly COOLDOWN_MS = 30 * 60 * 1000;

  constructor(
    private readonly prisma: PrismaService,
    private readonly repository: AnalyticsRepository,
  ) {}

  async trackVisitorSession(data: {
    visitorId: string;
    ipHash: string;
    userAgent: string;
  }) {
    return this.repository.upsertVisitorSession(data);
  }

  async heartbeat(visitorId: string, ipHash: string, userAgent: string) {
    return this.repository.upsertVisitorSession({ visitorId, ipHash, userAgent });
  }

  async incrementView(postId: number, visitorId: string): Promise<{ views: number }> {
    const cooldownKey = `${visitorId}:${postId}`;
    const now = Date.now();
    const lastView = this.viewCooldowns.get(cooldownKey);

    if (lastView && now - lastView < AnalyticsService.COOLDOWN_MS) {
      const post = await this.prisma.post.findUniqueOrThrow({
        where: { id: postId },
      });
      return { views: post.views };
    }

    this.viewCooldowns.set(cooldownKey, now);

    const post = await this.prisma.post.update({
      where: { id: postId },
      data: { views: { increment: 1 } },
    });

    return { views: post.views };
  }

  async getAnalytics() {
    const [
      onlineVisitors,
      todayVisitors,
      totalVisitors,
      totalViews,
      totalPosts,
      mostViewedPosts,
      recentVisitors,
      viewsPerDay,
      visitorsPerDay,
    ] = await Promise.all([
      this.repository.getOnlineVisitorsCount(),
      this.repository.getTodayVisitorsCount(),
      this.repository.getTotalVisitorsCount(),
      this.repository.getTotalViews(),
      this.repository.getTotalPosts(),
      this.repository.getMostViewedPosts(10),
      this.repository.getRecentVisitors(10),
      this.repository.getViewsPerDay(14),
      this.repository.getVisitorsPerDay(14),
    ]);

    return {
      onlineVisitors,
      todayVisitors,
      totalVisitors,
      totalViews,
      totalPosts,
      mostViewedPosts,
      recentVisitors,
      viewsPerDay,
      visitorsPerDay,
    };
  }
}
