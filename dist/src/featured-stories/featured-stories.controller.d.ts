import { FeaturedStoriesService } from './featured-stories.service';
import { CreateFeaturedStoryDto } from './dto/create-featured-story.dto';
import { UpdateFeaturedStoryDto } from './dto/update-featured-story.dto';
export declare class FeaturedStoriesController {
    private readonly featuredStoriesService;
    constructor(featuredStoriesService: FeaturedStoriesService);
    create(createFeaturedStoryDto: CreateFeaturedStoryDto): import(".prisma/client").Prisma.Prisma__FeaturedStoryClient<{
        id: string;
        eyebrow: string;
        titleLine1: string;
        titleLine2: string;
        description: string;
        primaryCta: string;
        secondaryCta: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        eyebrow: string;
        titleLine1: string;
        titleLine2: string;
        description: string;
        primaryCta: string;
        secondaryCta: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__FeaturedStoryClient<{
        id: string;
        eyebrow: string;
        titleLine1: string;
        titleLine2: string;
        description: string;
        primaryCta: string;
        secondaryCta: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateFeaturedStoryDto: UpdateFeaturedStoryDto): import(".prisma/client").Prisma.Prisma__FeaturedStoryClient<{
        id: string;
        eyebrow: string;
        titleLine1: string;
        titleLine2: string;
        description: string;
        primaryCta: string;
        secondaryCta: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__FeaturedStoryClient<{
        id: string;
        eyebrow: string;
        titleLine1: string;
        titleLine2: string;
        description: string;
        primaryCta: string;
        secondaryCta: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
