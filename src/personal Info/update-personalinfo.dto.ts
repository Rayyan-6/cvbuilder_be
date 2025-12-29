import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonalInfoDto } from './personalinfo.dto';

export class UpdatePersonalInfoDto extends PartialType(CreatePersonalInfoDto) {}
