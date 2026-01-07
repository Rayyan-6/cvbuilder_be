import { Module } from '@nestjs/common';
import { ResumeService } from './resume.service';
import { ResumeController } from './resume.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Resume } from './entities/resume.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Resume]),
  ],
  providers: [ResumeService],
  controllers: [ResumeController]
})
export class ResumeModule {}
