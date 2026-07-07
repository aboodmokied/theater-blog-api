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
import { FileInterceptor } from '@nestjs/platform-express';
import { join } from 'path';
import { unlink } from 'fs/promises';
import { PrismaService } from '../prisma/prisma.service';
import { multerOptions, imageMimes } from './multer.config';

@Controller('upload')
export class UploadController {
  constructor(private readonly prisma: PrismaService) {}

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
    @Body('postId') postId?: string,
  ) {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    if (!postId || !/^\d+$/.test(postId)) {
      throw new BadRequestException('postId is required');
    }

    const parsedPostId = parseInt(postId, 10);
    const post = await this.prisma.post.findUnique({ where: { id: parsedPostId } });
    if (!post) throw new BadRequestException('Referenced post not found');

    const mediaType = type || (imageMimes.includes(file.mimetype) ? 'image' : 'video');

    const media = await this.prisma.media.create({
      data: {
        url: `/uploads/${file.filename}`,
        type: mediaType,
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
