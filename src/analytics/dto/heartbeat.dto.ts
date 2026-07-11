import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class HeartbeatDto {
  @IsString()
  @IsNotEmpty()
  visitorId: string;

  @IsString()
  @IsOptional()
  ipHash?: string;

  @IsString()
  @IsOptional()
  userAgent?: string;
}
