import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SelfInfo } from './entities/self-info.entity';
import { CreateSelfInfoDto } from './dto/create-self-info.dto';
import { UpdateSelfInfoDto } from './dto/update-self-info.dto';
import { CV } from 'src/cv/entities/cv.entity';

@Injectable()
export class SelfInfoService {
  constructor(
    @InjectRepository(SelfInfo)
    private repo: Repository<SelfInfo>,
    @InjectRepository(CV)
    private cvRepo: Repository<CV>,
  ) {}

  async create(userId: string, dto: CreateSelfInfoDto) {
    const cv = await this.cvRepo.findOne({ where: { user: { id: userId } } });
    if (!cv) throw new NotFoundException('CV not found');

    const selfInfo = this.repo.create({ ...dto, cv });
    return this.repo.save(selfInfo);
  }

  async findOneByUser(userId: string) {
    const cv = await this.cvRepo.findOne({ where: { user: { id: userId } }, relations: ['selfInfo'] });
    return cv?.selfInfo || null;
  }

  async update(id: string, dto: UpdateSelfInfoDto) {
    const selfInfo = await this.repo.findOne({ where: { id } });
    if (!selfInfo) throw new NotFoundException('SelfInfo not found');

    Object.assign(selfInfo, dto);
    return this.repo.save(selfInfo);
  }
}