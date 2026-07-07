import { IsString, IsOptional, IsIn, IsBoolean } from 'class-validator';

export class CreatePostDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsIn(['video', 'article'])
  type: string;

  @IsOptional()
  @IsBoolean()
  published?: boolean;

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
