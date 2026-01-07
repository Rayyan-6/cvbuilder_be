import { PartialType } from '@nestjs/mapped-types';
import { CreateSelfInfoDto } from './create-self-info.dto';

export class UpdateSelfInfoDto extends PartialType(CreateSelfInfoDto) {}