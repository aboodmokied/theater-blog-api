import { VideoCardsService } from './video-cards.service';
import { CreateVideoCardDto } from './dto/create-video-card.dto';
import { UpdateVideoCardDto } from './dto/update-video-card.dto';
export declare class VideoCardsController {
    private readonly videoCardsService;
    constructor(videoCardsService: VideoCardsService);
    create(createVideoCardDto: CreateVideoCardDto): import(".prisma/client").Prisma.Prisma__VideoCardClient<{
        media: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            url: string;
            type: string;
            postId: number | null;
            videoCardId: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        duration: string;
        timeAgo: string;
        views: string;
        tone: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        media: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            url: string;
            type: string;
            postId: number | null;
            videoCardId: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        duration: string;
        timeAgo: string;
        views: string;
        tone: string;
    })[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__VideoCardClient<{
        media: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            url: string;
            type: string;
            postId: number | null;
            videoCardId: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        duration: string;
        timeAgo: string;
        views: string;
        tone: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateVideoCardDto: UpdateVideoCardDto): import(".prisma/client").Prisma.Prisma__VideoCardClient<{
        media: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            url: string;
            type: string;
            postId: number | null;
            videoCardId: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        duration: string;
        timeAgo: string;
        views: string;
        tone: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__VideoCardClient<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        duration: string;
        timeAgo: string;
        views: string;
        tone: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
