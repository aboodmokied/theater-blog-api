import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VideoCardsService } from './video-cards.service';
import { CreateVideoCardDto } from './dto/create-video-card.dto';
import { UpdateVideoCardDto } from './dto/update-video-card.dto';

@Controller('video-cards')
export class VideoCardsController {
  constructor(private readonly videoCardsService: VideoCardsService) {}

  @Post()
  create(@Body() createVideoCardDto: CreateVideoCardDto) {
    return this.videoCardsService.create(createVideoCardDto);
  }

  @Get()
  findAll() {
    return this.videoCardsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.videoCardsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVideoCardDto: UpdateVideoCardDto) {
    return this.videoCardsService.update(id, updateVideoCardDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.videoCardsService.remove(id);
  }
}
