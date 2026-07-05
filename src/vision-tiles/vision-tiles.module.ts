import { Module } from '@nestjs/common';
import { VisionTilesService } from './vision-tiles.service';
import { VisionTilesController } from './vision-tiles.controller';

@Module({
  controllers: [VisionTilesController],
  providers: [VisionTilesService],
})
export class VisionTilesModule {}
