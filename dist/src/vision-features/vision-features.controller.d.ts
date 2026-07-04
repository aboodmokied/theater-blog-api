import { VisionFeaturesService } from './vision-features.service';
import { CreateVisionFeatureDto } from './dto/create-vision-feature.dto';
import { UpdateVisionFeatureDto } from './dto/update-vision-feature.dto';
export declare class VisionFeaturesController {
    private readonly visionFeaturesService;
    constructor(visionFeaturesService: VisionFeaturesService);
    create(createVisionFeatureDto: CreateVisionFeatureDto): import(".prisma/client").Prisma.Prisma__VisionFeatureClient<{
        id: string;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        icon: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        icon: string;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__VisionFeatureClient<{
        id: string;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        icon: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateVisionFeatureDto: UpdateVisionFeatureDto): import(".prisma/client").Prisma.Prisma__VisionFeatureClient<{
        id: string;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        icon: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__VisionFeatureClient<{
        id: string;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        icon: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
