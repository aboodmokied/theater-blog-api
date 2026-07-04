import { PartialType } from '@nestjs/mapped-types';
import { CreateVisionTileDto } from './create-vision-tile.dto';

export class UpdateVisionTileDto extends PartialType(CreateVisionTileDto) {}
