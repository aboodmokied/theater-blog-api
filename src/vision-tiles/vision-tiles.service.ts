import { Injectable } from '@nestjs/common';
import { CreateVisionTileDto } from './dto/create-vision-tile.dto';
import { UpdateVisionTileDto } from './dto/update-vision-tile.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VisionTilesService {
  constructor(private readonly prisma: PrismaService) {}

  create(createVisionTileDto: CreateVisionTileDto) {
    return this.prisma.visionTile.create({ data: createVisionTileDto });
  }

  findAll() {
    return this.prisma.visionTile.findMany();
  }

  findOne(id: string) {
    return this.prisma.visionTile.findUniqueOrThrow({ where: { id } });
  }

  update(id: string, updateVisionTileDto: UpdateVisionTileDto) {
    return this.prisma.visionTile.update({
      where: { id },
      data: updateVisionTileDto,
    });
  }

  remove(id: string) {
    return this.prisma.visionTile.delete({ where: { id } });
  }
}
