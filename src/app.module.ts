import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { FeaturedStoriesModule } from './featured-stories/featured-stories.module';
import { VideoCardsModule } from './video-cards/video-cards.module';
import { VisionFeaturesModule } from './vision-features/vision-features.module';
import { VisionTilesModule } from './vision-tiles/vision-tiles.module';
import { UploadModule } from './upload/upload.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    FeaturedStoriesModule,
    VideoCardsModule,
    VisionFeaturesModule,
    VisionTilesModule,
    UploadModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
