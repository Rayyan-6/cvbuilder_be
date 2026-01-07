import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Experience } from './entities/experience.entity';
import { Project } from './entities/project.entity';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { CV } from 'src/cv/entities/cv.entity';

@Injectable()
export class ExperienceService {
  constructor(
    @InjectRepository(Experience)
    private experienceRepo: Repository<Experience>,
    @InjectRepository(Project)
    private projectRepo: Repository<Project>,
    @InjectRepository(CV)
    private cvRepo: Repository<CV>,
  ) {}

  async create(userId: string, dto: CreateExperienceDto) {
    const cv = await this.cvRepo.findOne({ where: { user: { id: userId } } });
    if (!cv) throw new NotFoundException('CV not found');

    const experience = this.experienceRepo.create({
      ...dto,
      cv,
      projects: dto.projects?.map((p) => this.projectRepo.create(p)) || [],
    });

    return this.experienceRepo.save(experience);
  }

  async findAllByUser(userId: string) {
    const cv = await this.cvRepo.findOne({ where: { user: { id: userId } }, relations: ['experiences', 'experiences.projects'] });
    return cv?.experiences || [];
  }

  async update(id: string, dto: UpdateExperienceDto) {
  const experience = await this.experienceRepo.findOne({
    where: { id },
    relations: ['projects'],
  });

  if (!experience) throw new NotFoundException('Experience not found');

  // Merge top-level fields
  Object.assign(experience, dto);

  // Smart project handling
  if (dto.projects !== undefined) {
    // Remove only projects that have an ID (exist in DB)
    const projectsToRemove = experience.projects.filter(p => p.id);
    if (projectsToRemove.length > 0) {
      await this.projectRepo.remove(projectsToRemove);
    }

    // Replace with new array (new + updated)
    experience.projects = dto.projects.map(p =>
      this.projectRepo.create(p)
    );
  }

  return this.experienceRepo.save(experience);
}

  async delete(id: string) {
    const experience = await this.experienceRepo.findOne({ where: { id } });
    if (!experience) throw new NotFoundException('Experience not found');
    await this.experienceRepo.remove(experience);
  }
}