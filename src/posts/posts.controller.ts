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
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { multerOptions } from '../upload/multer.config';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'video', maxCount: 1 },
        { name: 'images', maxCount: 10 },
      ],
      multerOptions,
    ),
  )
  create(
    @UploadedFiles() files: { video?: Express.Multer.File[]; images?: Express.Multer.File[] },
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
        { name: 'images', maxCount: 10 },
      ],
      multerOptions,
    ),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() files: { video?: Express.Multer.File[]; images?: Express.Multer.File[] },
    @Body() updatePostDto: UpdatePostDto,
  ) {
    return this.postsService.update(id, files, updatePostDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
  }
}
