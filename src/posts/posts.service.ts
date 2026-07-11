import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { unlink } from 'fs/promises';
import { join } from 'path';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    files: { video?: Express.Multer.File[]; image?: Express.Multer.File[] },
    dto: CreatePostDto,
  ) {
    if (dto.type === 'video' && (!files?.video || files.video.length === 0)) {
      throw new BadRequestException('Video file is required when type is "video"');
    }

    const mediaEntries: { url: string; type: string }[] = [];

    if (files?.video?.[0]) {
      mediaEntries.push({ url: `/uploads/${files.video[0].filename}`, type: 'video' });
    }

    // Single cover image
    if (files?.image?.[0]) {
      mediaEntries.push({ url: `/uploads/${files.image[0].filename}`, type: 'image' });
    }

    return this.prisma.$transaction(async (tx) => {
      const post = await tx.post.create({
        data: {
          title: dto.title,
          content: dto.content,
          type: dto.type || 'video',
          published: dto.published === 'true' || dto.published === true || dto.published === '1',
          duration: dto.duration,
          timeAgo: dto.timeAgo,
          views: dto.views,
          tone: dto.tone,
        },
      });

      if (mediaEntries.length > 0) {
        await tx.media.createMany({
          data: mediaEntries.map((m) => ({
            url: m.url,
            type: m.type,
            postId: post.id,
          })),
        });
      }

      return tx.post.findUniqueOrThrow({
        where: { id: post.id },
        include: { media: true },
      });
    });
  }

  async findAll(type?: string, published?: string) {
    const where: any = {};

    if (type) where.type = type;
    if (published === 'true') where.published = true;
    if (published === 'false') where.published = false;

    return this.prisma.post.findMany({
      where,
      include: { media: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: { media: true },
    });

    if (!post) throw new NotFoundException('Post not found');

    return post;
  }

  async update(
    id: number,
    files: { video?: Express.Multer.File[]; image?: Express.Multer.File[] },
    dto: UpdatePostDto,
  ) {
    const existing = await this.prisma.post.findUnique({
      where: { id },
      include: { media: true },
    });

    if (!existing) throw new NotFoundException('Post not found');

    if (dto.type === 'video' && !files?.video?.length && !existing.media.some((m) => m.type === 'video')) {
      throw new BadRequestException('Video file is required when type is "video"');
    }

    return this.prisma.$transaction(async (tx) => {
      const updateData: any = {};
      if (dto.title !== undefined) updateData.title = dto.title;
      if (dto.content !== undefined) updateData.content = dto.content;
      if (dto.type !== undefined) updateData.type = dto.type;
      if (dto.published !== undefined) {
        updateData.published = dto.published === 'true' || dto.published === true || dto.published === '1';
      }
      if (dto.duration !== undefined) updateData.duration = dto.duration;
      if (dto.timeAgo !== undefined) updateData.timeAgo = dto.timeAgo;
      if (dto.views !== undefined) updateData.views = dto.views;
      if (dto.tone !== undefined) updateData.tone = dto.tone;

      // Replace video if a new one was uploaded
      if (files?.video?.[0]) {
        const existingVideo = existing.media.find((m) => m.type === 'video');
        if (existingVideo) {
          const filename = existingVideo.url.replace('/uploads/', '');
          try { await unlink(join(process.cwd(), 'uploads', filename)); } catch { /* ignore */ }
          await tx.media.delete({ where: { id: existingVideo.id } });
        }
        await tx.media.create({
          data: { url: `/uploads/${files.video[0].filename}`, type: 'video', postId: id },
        });
      }

      // Replace cover image if a new one was uploaded
      if (files?.image?.[0]) {
        const existingImage = existing.media.find((m) => m.type === 'image');
        if (existingImage) {
          const filename = existingImage.url.replace('/uploads/', '');
          try { await unlink(join(process.cwd(), 'uploads', filename)); } catch { /* ignore */ }
          await tx.media.delete({ where: { id: existingImage.id } });
        }
        await tx.media.create({
          data: { url: `/uploads/${files.image[0].filename}`, type: 'image', postId: id },
        });
      }

      return tx.post.update({
        where: { id },
        data: updateData,
        include: { media: true },
      });
    });
  }

  async remove(id: number) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: { media: true },
    });

    if (!post) throw new NotFoundException('Post not found');

    await this.prisma.$transaction(async (tx) => {
      for (const media of post.media) {
        const filename = media.url.replace('/uploads/', '');
        const filePath = join(process.cwd(), 'uploads', filename);
        try { await unlink(filePath); } catch { /* ignore */ }
      }

      await tx.post.delete({ where: { id } });
    });
  }
}
