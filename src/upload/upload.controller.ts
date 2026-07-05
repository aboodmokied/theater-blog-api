import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  UseInterceptors,
  UploadedFile,
  Body,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { unlink } from 'fs/promises';
import { PrismaService } from '../prisma/prisma.service';

const imageMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const videoMimes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'];

const multerOptions = {
  storage: diskStorage({
    destination: (_req: any, _file: any, cb: any) => {
      const dir = process.env.UPLOAD_DIR || 'uploads';
      cb(null, join(process.cwd(), dir));
    },
    filename: (_req: any, file: any, cb: any) => {
      const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname)}`;
      cb(null, uniqueName);
    },
  }),
  limits: { fileSize: 200 * 1024 * 1024 },
  fileFilter: (_req: any, file: any, cb: any) => {
    if ([...imageMimes, ...videoMimes].includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new BadRequestException('Only image and video files are allowed'), false);
    }
  },
};

@Controller('upload')
export class UploadController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  @Get()
  async findAll(
    @Query('type') type?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const where = type ? { type } : {};
    const take = Math.min(Math.max(parseInt(limit || '10', 10) || 10, 1), 100);
    const skip = (Math.max(parseInt(page || '1', 10) || 1, 1) - 1) * take;

    const [data, total] = await Promise.all([
      this.prisma.media.findMany({ where, orderBy: { createdAt: 'desc' }, skip, take }),
      this.prisma.media.count({ where }),
    ]);

    return { data, total, page: skip / take + 1, limit: take, totalPages: Math.ceil(total / take) };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const media = await this.prisma.media.findUnique({ where: { id } });
    if (!media) throw new NotFoundException('Media not found');
    return media;
  }

  @Post()
  @UseInterceptors(FileInterceptor('file', multerOptions))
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

    const parsedPostId = postId && /^\d+$/.test(postId) ? parseInt(postId, 10) : null;

    if (parsedPostId) {
      const post = await this.prisma.post.findUnique({ where: { id: parsedPostId } });
      if (!post) throw new BadRequestException('Referenced post not found');
    }

    if (videoCardId) {
      const card = await this.prisma.videoCard.findUnique({ where: { id: videoCardId } });
      if (!card) throw new BadRequestException('Referenced video card not found');
    }

    const media = await this.prisma.media.create({
      data: {
        url: `/uploads/${file.filename}`,
        type: mediaType,
        videoCardId: videoCardId || null,
        postId: parsedPostId,
      },
    });

    return media;
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('file', multerOptions))
  async update(
    @Param('id') id: string,
    @UploadedFile() file?: Express.Multer.File,
    @Body() body?: Record<string, string>,
  ) {
    const existing = await this.prisma.media.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Media not found');

    const data: any = {};

    if (body) {
      if (body.type && body.type !== existing.type) data.type = body.type;
      if (body.videoCardId !== undefined) {
        if (body.videoCardId === '') {
          data.videoCardId = null;
        } else {
          const card = await this.prisma.videoCard.findUnique({ where: { id: body.videoCardId } });
          if (!card) throw new BadRequestException('Referenced video card not found');
          data.videoCardId = body.videoCardId;
        }
      }
      if (body.postId !== undefined) {
        if (body.postId === '') {
          data.postId = null;
        } else {
          if (!/^\d+$/.test(body.postId)) throw new BadRequestException('Invalid postId');
          const parsed = parseInt(body.postId, 10);
          const post = await this.prisma.post.findUnique({ where: { id: parsed } });
          if (!post) throw new BadRequestException('Referenced post not found');
          data.postId = parsed;
        }
      }
    }

    if (file) {
      data.url = `/uploads/${file.filename}`;
    }

    const updated = await this.prisma.media.update({ where: { id }, data });

    if (file) {
      const oldFilename = existing.url.replace('/uploads/', '');
      const oldPath = join(process.cwd(), 'uploads', oldFilename);
      try { await unlink(oldPath); } catch { /* file may not exist on disk */ }
    }

    return updated;
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const media = await this.prisma.media.findUnique({ where: { id } });
    if (!media) throw new NotFoundException('Media not found');

    const filename = media.url.replace('/uploads/', '');
    const filePath = join(process.cwd(), 'uploads', filename);

    await this.prisma.media.delete({ where: { id } });

    try {
      await unlink(filePath);
    } catch {
      // file may not exist on disk — that's fine
    }

    return { message: 'Media deleted successfully' };
  }
}
