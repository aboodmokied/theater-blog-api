import { Injectable } from '@nestjs/common';
import { CreateFeaturedStoryDto } from './dto/create-featured-story.dto';
import { UpdateFeaturedStoryDto } from './dto/update-featured-story.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FeaturedStoriesService {
  constructor(private readonly prisma: PrismaService) {}

  create(createFeaturedStoryDto: CreateFeaturedStoryDto) {
    return this.prisma.featuredStory.create({ data: createFeaturedStoryDto });
  }

  findAll() {
    return this.prisma.featuredStory.findMany();
  }

  findOne(id: string) {
    return this.prisma.featuredStory.findUniqueOrThrow({ where: { id } });
  }

  update(id: string, updateFeaturedStoryDto: UpdateFeaturedStoryDto) {
    return this.prisma.featuredStory.update({
      where: { id },
      data: updateFeaturedStoryDto,
    });
  }

  remove(id: string) {
    return this.prisma.featuredStory.delete({ where: { id } });
  }
}
