import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  UploadedFiles,
  UseInterceptors,
  ParseIntPipe,
  Req,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { Request } from 'express';
import { PostsService } from './posts.service';
import { AnalyticsService } from '../analytics/analytics.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { multerOptions } from '../upload/multer.config';
import { createHash } from 'crypto';

@Controller('posts')
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
    private readonly analyticsService: AnalyticsService,
  ) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'video', maxCount: 1 },
        { name: 'image', maxCount: 1 },
      ],
      multerOptions,
    ),
  )
  create(
    @UploadedFiles() files: { video?: Express.Multer.File[]; image?: Express.Multer.File[] },
    @Body() createPostDto: CreatePostDto,
  ) {
    return this.postsService.create(files, createPostDto);
  }

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('published') published?: string,
  ) {
    return this.postsService.findAll(type, published);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'video', maxCount: 1 },
        { name: 'image', maxCount: 1 },
      ],
      multerOptions,
    ),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() files: { video?: Express.Multer.File[]; image?: Express.Multer.File[] },
    @Body() updatePostDto: UpdatePostDto,
  ) {
    return this.postsService.update(id, files, updatePostDto);
  }

  @Post(':id/view')
  async incrementView(
    @Param('id', ParseIntPipe) id: number,
    @Body('visitorId') visitorId: string,
    @Req() req: Request,
  ) {
    if (!visitorId) {
      const ip = this.extractIp(req);
      visitorId = createHash('sha256').update(ip).digest('hex');
    }
    return this.analyticsService.incrementView(id, visitorId);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
  }

  private extractIp(req: Request): string {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string') return forwarded.split(',')[0].trim();
    return req.socket.remoteAddress || '127.0.0.1';
  }
}
