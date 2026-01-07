import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Resume } from './entities/resume.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ResumeService {
  constructor(
    @InjectRepository(Resume)
    private resumeRepo: Repository<Resume>,
  ) {}

  async getUserById(userId: string): Promise<Resume> {
    let resume = await this.resumeRepo.findOneBy({ userId });

    if (!resume) {
      resume = this.resumeRepo.create({
        userId,
        personalInfo: {
          id: 'p',
          name: '',
          position: '',
          email: '',
          phone: '',
          address: '',
          driving_license: false,
          dob: '',
        },
        sections: {},
      });
      await this.resumeRepo.save(resume);
    }
    return resume
  }

  async update(userId: string, updates: Partial<Resume>): Promise<Resume>{
    const resume = await this.getUserById(userId);
    if (updates.personalInfo) {
      resume.personalInfo = { ...resume.personalInfo, ...updates.personalInfo };
    }
    if (updates.sections) {
      // resume.sections = { ...resume.sections, ...updates.sections };
      resume.sections = updates.sections 
    }
    return this.resumeRepo.save(resume);
  }
}
