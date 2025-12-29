import { InjectRepository } from "@nestjs/typeorm";
import { PersonalInfo } from "./personalinfo.entity";
import { Repository } from "typeorm";
import { CV } from "src/cv/entities/cv.entity";
import { CreatePersonalInfoDto } from "./personalinfo.dto";
import { UpdatePersonalInfoDto } from "./update-personalinfo.dto";
import { JwtAuthGuard } from "src/auth/jwt-auth.guard";
import { PersonalInfoService } from "./personalinfo.service";
import { Body, Controller, Get, Patch, Post, Param, UseGuards, Req } from '@nestjs/common';


@Controller('cv/personal-info')
@UseGuards(JwtAuthGuard)
export class PersonalInfoController {
  constructor(private service: PersonalInfoService) {}

  @Post()
  create(@Req() req, @Body() dto: CreatePersonalInfoDto) {
    return this.service.create(req.user.userId, dto);
  }

  @Get()
  find(@Req() req) {
    return this.service.findOneByUser(req.user.userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePersonalInfoDto) {
    return this.service.update(id, dto);
  }
}
