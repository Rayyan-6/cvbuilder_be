import { Controller, Post, Get, Patch, Body, Param, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { SelfInfoService } from './self-info.service';
import { CreateSelfInfoDto } from './dto/create-self-info.dto';
import { UpdateSelfInfoDto } from './dto/update-self-info.dto';

@Controller('cv/self-info')
@UseGuards(JwtAuthGuard)
export class SelfInfoController {
  constructor(private service: SelfInfoService) {}

  @Post()
  create(@Req() req, @Body() dto: CreateSelfInfoDto) {
    return this.service.create(req.user.userId, dto);
  }

  @Get()
  find(@Req() req) {
    return this.service.findOneByUser(req.user.userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSelfInfoDto) {
    return this.service.update(id, dto);
  }
}