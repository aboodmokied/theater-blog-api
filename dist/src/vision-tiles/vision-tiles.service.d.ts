import { CreateVisionTileDto } from './dto/create-vision-tile.dto';
import { UpdateVisionTileDto } from './dto/update-vision-tile.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class VisionTilesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createVisionTileDto: CreateVisionTileDto): import(".prisma/client").Prisma.Prisma__VisionTileClient<{
        id: string;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        badge: string | null;
        size: string;
        cta: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        badge: string | null;
        size: string;
        cta: string | null;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__VisionTileClient<{
        id: string;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        badge: string | null;
        size: string;
        cta: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateVisionTileDto: UpdateVisionTileDto): import(".prisma/client").Prisma.Prisma__VisionTileClient<{
        id: string;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        badge: string | null;
        size: string;
        cta: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__VisionTileClient<{
        id: string;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        badge: string | null;
        size: string;
        cta: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
