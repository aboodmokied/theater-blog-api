import { IsOptional, IsString, IsIn } from 'class-validator';

export class UpdateUploadDto {
  @IsOptional()
  @IsString()
  @IsIn(['image', 'video'])
  type?: string;
}
