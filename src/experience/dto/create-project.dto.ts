import { IsString, IsOptional } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  heading: string;

  @IsOptional()
  @IsString()
  description?: string;
}