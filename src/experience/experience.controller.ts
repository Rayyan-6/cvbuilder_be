import { Controller, Post, Get, Patch, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { ExperienceService } from './experience.service';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';

@Controller('cv/experience')
@UseGuards(JwtAuthGuard)
export class ExperienceController {
  constructor(private service: ExperienceService) {}

  @Post()
  create(@Req() req, @Body() dto: CreateExperienceDto) {
    return this.service.create(req.user.userId, dto);
  }

  @Get()
  findAll(@Req() req) {
    return this.service.findAllByUser(req.user.userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateExperienceDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.delete(id);
  }
}