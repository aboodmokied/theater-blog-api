import { Module } from '@nestjs/common';
import { VideoCardsService } from './video-cards.service';
import { VideoCardsController } from './video-cards.controller';

@Module({
  controllers: [VideoCardsController],
  providers: [VideoCardsService],
})
export class VideoCardsModule {}
