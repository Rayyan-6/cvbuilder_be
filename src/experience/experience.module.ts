import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExperienceController } from './experience.controller';
import { ExperienceService } from './experience.service';
import { Experience } from './entities/experience.entity';
import { Project } from './entities/project.entity';
import { CV } from 'src/cv/entities/cv.entity'; // ← ADD THIS IMPORT

@Module({
  imports: [TypeOrmModule.forFeature([Experience, Project, CV])],
  controllers: [ExperienceController],
  providers: [ExperienceService],
})
export class ExperienceModule {}