import { PartialType } from '@nestjs/mapped-types';
import { CreateVideoCardDto } from './create-video-card.dto';

export class UpdateVideoCardDto extends PartialType(CreateVideoCardDto) {}
