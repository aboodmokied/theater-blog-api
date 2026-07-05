import { IsString, IsIn } from 'class-validator';

export class CreateVisionFeatureDto {
  @IsIn(['archive', 'academy'])
  icon: string;

  @IsString()
  title: string;

  @IsString()
  description: string;
}
