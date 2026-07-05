import { IsString, IsIn } from 'class-validator';

export class CreateVideoCardDto {
  @IsString()
  title: string;

  @IsString()
  duration: string;

  @IsString()
  timeAgo: string;

  @IsString()
  views: string;

  @IsIn(['gold', 'neutral'])
  tone: string;
}
