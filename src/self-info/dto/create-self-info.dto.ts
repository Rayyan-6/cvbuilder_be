import { IsString, IsEmail, IsOptional } from 'class-validator';

export class CreateSelfInfoDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  jobTitle?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  linkedin?: string;
}