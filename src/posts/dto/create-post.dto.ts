import { IsString, IsOptional, IsIn } from 'class-validator';

export class CreatePostDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsIn(['video', 'article'])
  type: string;

  @IsOptional()
  published?: any;

  @IsOptional()
  @IsString()
  duration?: string;

  @IsOptional()
  @IsString()
  timeAgo?: string;

  @IsOptional()
  @IsString()
  views?: string;

  @IsOptional()
  @IsIn(['gold', 'neutral'])
  tone?: string;
}
