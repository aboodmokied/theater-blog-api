import { IsString } from 'class-validator';

export class CreateFeaturedStoryDto {
  @IsString()
  eyebrow: string;

  @IsString()
  titleLine1: string;

  @IsString()
  titleLine2: string;

  @IsString()
  description: string;

  @IsString()
  primaryCta: string;

  @IsString()
  secondaryCta: string;
}
