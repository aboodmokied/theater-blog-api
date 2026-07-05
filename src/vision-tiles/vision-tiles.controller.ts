import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VisionTilesService } from './vision-tiles.service';
import { CreateVisionTileDto } from './dto/create-vision-tile.dto';
import { UpdateVisionTileDto } from './dto/update-vision-tile.dto';

@Controller('vision-tiles')
export class VisionTilesController {
  constructor(private readonly visionTilesService: VisionTilesService) {}

  @Post()
  create(@Body() createVisionTileDto: CreateVisionTileDto) {
    return this.visionTilesService.create(createVisionTileDto);
  }

  @Get()
  findAll() {
    return this.visionTilesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.visionTilesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVisionTileDto: UpdateVisionTileDto) {
    return this.visionTilesService.update(id, updateVisionTileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.visionTilesService.remove(id);
  }
}
