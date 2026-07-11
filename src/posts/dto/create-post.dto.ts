import { IsString, IsOptional, IsIn, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePostDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsIn(['video', 'article'])
  type?: string;

  @IsOptional()
  published?: any;

  @IsOptional()
  @IsString()
  duration?: string;

  @IsOptional()
  @IsString()
  timeAgo?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  views?: number;

  @IsOptional()
  @IsIn(['gold', 'neutral'])
  tone?: string;
}
