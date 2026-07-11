import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { PostsModule } from './posts/posts.module';
import { FeaturedStoriesModule } from './featured-stories/featured-stories.module';
import { VisionFeaturesModule } from './vision-features/vision-features.module';
import { VisionTilesModule } from './vision-tiles/vision-tiles.module';
import { UploadModule } from './upload/upload.module';
import { AnalyticsModule } from './analytics/analytics.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    PostsModule,
    FeaturedStoriesModule,
    VisionFeaturesModule,
    VisionTilesModule,
    UploadModule,
    AnalyticsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
