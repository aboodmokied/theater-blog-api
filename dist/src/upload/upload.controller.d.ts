import { PrismaService } from '../prisma/prisma.service';
export declare class UploadController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    upload(file: Express.Multer.File, type?: string, videoCardId?: string, postId?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        url: string;
        type: string;
        postId: number | null;
        videoCardId: string | null;
    }>;
}
