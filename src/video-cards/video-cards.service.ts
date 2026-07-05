import { Injectable } from '@nestjs/common';
import { CreateVideoCardDto } from './dto/create-video-card.dto';
import { UpdateVideoCardDto } from './dto/update-video-card.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VideoCardsService {
  constructor(private readonly prisma: PrismaService) {}

  create(createVideoCardDto: CreateVideoCardDto) {
    return this.prisma.videoCard.create({ data: createVideoCardDto, include: { media: true } });
  }

  findAll() {
    return this.prisma.videoCard.findMany({ include: { media: true } });
  }

  findOne(id: string) {
    return this.prisma.videoCard.findUniqueOrThrow({ where: { id }, include: { media: true } });
  }

  update(id: string, updateVideoCardDto: UpdateVideoCardDto) {
    return this.prisma.videoCard.update({
      where: { id },
      data: updateVideoCardDto,
      include: { media: true },
    });
  }

  remove(id: string) {
    return this.prisma.videoCard.delete({ where: { id } });
  }
}
