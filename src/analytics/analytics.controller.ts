import { Controller, Get, Post, Body, Req } from '@nestjs/common';
import { Request } from 'express';
import { AnalyticsService } from './analytics.service';
import { HeartbeatDto } from './dto/heartbeat.dto';
import { createHash } from 'crypto';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('heartbeat')
  async heartbeat(@Body() dto: HeartbeatDto, @Req() req: Request) {
    const ipHash = dto.ipHash || this.hashIp(this.extractIp(req));
    const userAgent = dto.userAgent || req.headers['user-agent'] || 'unknown';

    return this.analyticsService.heartbeat(dto.visitorId, ipHash, userAgent);
  }

  @Get()
  async getAnalytics() {
    return this.analyticsService.getAnalytics();
  }

  private extractIp(req: Request): string {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string') return forwarded.split(',')[0].trim();
    return req.socket.remoteAddress || '127.0.0.1';
  }

  private hashIp(ip: string): string {
    return createHash('sha256').update(ip).digest('hex');
  }
}
