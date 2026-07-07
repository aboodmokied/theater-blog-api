import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { BadRequestException } from '@nestjs/common';

export const imageMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const videoMimes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'];

export const multerOptions = {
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
