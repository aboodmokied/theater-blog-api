import { Module } from '@nestjs/common';
import { FeaturedStoriesService } from './featured-stories.service';
import { FeaturedStoriesController } from './featured-stories.controller';

@Module({
  controllers: [FeaturedStoriesController],
  providers: [FeaturedStoriesService],
})
export class FeaturedStoriesModule {}
