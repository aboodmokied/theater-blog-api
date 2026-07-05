import { PartialType } from '@nestjs/mapped-types';
import { CreateVisionFeatureDto } from './create-vision-feature.dto';

export class UpdateVisionFeatureDto extends PartialType(CreateVisionFeatureDto) {}
