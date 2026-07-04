import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { FeaturedStoriesService } from './featured-stories.service';
import { CreateFeaturedStoryDto } from './dto/create-featured-story.dto';
import { UpdateFeaturedStoryDto } from './dto/update-featured-story.dto';

@Controller('featured-stories')
export class FeaturedStoriesController {
  constructor(private readonly featuredStoriesService: FeaturedStoriesService) {}

  @Post()
  create(@Body() createFeaturedStoryDto: CreateFeaturedStoryDto) {
    return this.featuredStoriesService.create(createFeaturedStoryDto);
  }

  @Get()
  findAll() {
    return this.featuredStoriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.featuredStoriesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFeaturedStoryDto: UpdateFeaturedStoryDto) {
    return this.featuredStoriesService.update(id, updateFeaturedStoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.featuredStoriesService.remove(id);
  }
}
