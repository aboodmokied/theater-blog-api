import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  Body,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { PrismaService } from '../prisma/prisma.service';

const imageMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const videoMimes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'];

@Controller('upload')
export class UploadController {
  constructor(private readonly prisma: PrismaService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (_req, _file, cb) => {
          cb(null, join(process.cwd(), 'uploads'));
        },
        filename: (_req, file, cb) => {
          const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname)}`;
          cb(null, uniqueName);
        },
      }),
      limits: { fileSize: 200 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        if ([...imageMimes, ...videoMimes].includes(file.mimetype)) {
          cb(null, true);
        } else {
          cb(new BadRequestException('Only image and video files are allowed'), false);
        }
      },
    }),
  )
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body('type') type?: string,
    @Body('videoCardId') videoCardId?: string,
    @Body('postId') postId?: string,
  ) {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    const mediaType = type || (imageMimes.includes(file.mimetype) ? 'image' : 'video');

    const media = await this.prisma.media.create({
      data: {
        url: `/uploads/${file.filename}`,
        type: mediaType,
        videoCardId: videoCardId || null,
        postId: postId ? parseInt(postId, 10) : null,
      },
    });

    return media;
  }
}
