import { Injectable } from '@nestjs/common';
import { CreateVisionFeatureDto } from './dto/create-vision-feature.dto';
import { UpdateVisionFeatureDto } from './dto/update-vision-feature.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VisionFeaturesService {
  constructor(private readonly prisma: PrismaService) {}

  create(createVisionFeatureDto: CreateVisionFeatureDto) {
    return this.prisma.visionFeature.create({ data: createVisionFeatureDto });
  }

  findAll() {
    return this.prisma.visionFeature.findMany();
  }

  findOne(id: string) {
    return this.prisma.visionFeature.findUniqueOrThrow({ where: { id } });
  }

  update(id: string, updateVisionFeatureDto: UpdateVisionFeatureDto) {
    return this.prisma.visionFeature.update({
      where: { id },
      data: updateVisionFeatureDto,
    });
  }

  remove(id: string) {
    return this.prisma.visionFeature.delete({ where: { id } });
  }
}
