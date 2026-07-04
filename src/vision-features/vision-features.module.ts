import { Module } from '@nestjs/common';
import { VisionFeaturesService } from './vision-features.service';
import { VisionFeaturesController } from './vision-features.controller';

@Module({
  controllers: [VisionFeaturesController],
  providers: [VisionFeaturesService],
})
export class VisionFeaturesModule {}
