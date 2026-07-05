import { IsOptional, IsString, IsIn } from 'class-validator';

export class UpdateUploadDto {
  @IsOptional()
  @IsString()
  @IsIn(['image', 'video'])
  type?: string;

  @IsOptional()
  @IsString()
  videoCardId?: string;

  @IsOptional()
  @IsString()
  postId?: string;
}
