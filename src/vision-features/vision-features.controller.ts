import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VisionFeaturesService } from './vision-features.service';
import { CreateVisionFeatureDto } from './dto/create-vision-feature.dto';
import { UpdateVisionFeatureDto } from './dto/update-vision-feature.dto';

@Controller('vision-features')
export class VisionFeaturesController {
  constructor(private readonly visionFeaturesService: VisionFeaturesService) {}

  @Post()
  create(@Body() createVisionFeatureDto: CreateVisionFeatureDto) {
    return this.visionFeaturesService.create(createVisionFeatureDto);
  }

  @Get()
  findAll() {
    return this.visionFeaturesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.visionFeaturesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVisionFeatureDto: UpdateVisionFeatureDto) {
    return this.visionFeaturesService.update(id, updateVisionFeatureDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.visionFeaturesService.remove(id);
  }
}
