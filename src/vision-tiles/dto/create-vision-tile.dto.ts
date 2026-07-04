import { IsString, IsIn, IsOptional } from 'class-validator';

export class CreateVisionTileDto {
  @IsIn(['small', 'large'])
  size: string;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsString()
  badge?: string;

  @IsOptional()
  @IsString()
  cta?: string;
}
