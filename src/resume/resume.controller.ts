import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { ResumeService } from './resume.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('resume')
@UseGuards(JwtAuthGuard)
export class ResumeController {
  constructor(private resumeService: ResumeService) {}

  @Get()
  async getResume(@Req() req) {
    console.log('REQ USER:', req.user.userId)
    const userId = req.user.userId;
     if (!userId) throw new Error('User not authenticated');
    return this.resumeService.getUserById(userId);
  }

  @Patch()
  async updateResume(@Req() req, @Body() updates: any) {
    const userId = req.user.userId;
    return this.resumeService.update(userId, updates);
  }
}
