import { IsString, IsNotEmpty } from 'class-validator';

export class TrackViewDto {
  @IsString()
  @IsNotEmpty()
  visitorId: string;
}
