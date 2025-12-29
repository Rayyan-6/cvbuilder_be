import { InjectRepository } from "@nestjs/typeorm";
import { PersonalInfo } from "./personalinfo.entity";
import { Repository } from "typeorm";
import { CV } from "src/cv/entities/cv.entity";
import { CreatePersonalInfoDto } from "./personalinfo.dto";
import { Injectable, NotFoundException } from "@nestjs/common";
import { UpdatePersonalInfoDto } from "./update-personalinfo.dto";

@Injectable()
export class PersonalInfoService {
  constructor(
    @InjectRepository(PersonalInfo)
    private repo: Repository<PersonalInfo>,
    @InjectRepository(CV)
    private cvRepo: Repository<CV>,
  ) {}

  async create(userId: string, dto: CreatePersonalInfoDto) {
    const cv = await this.cvRepo.findOne({ where: { user: { id: userId } } });
    if (!cv) throw new NotFoundException('CV not found');

    const personal = this.repo.create({ ...dto, cv });
    return this.repo.save(personal);
  }

  async findOneByUser(userId: string) {
    const cv = await this.cvRepo.findOne({ where: { user: { id: userId } }, relations: ['personalInfo'] });
    return cv!.personalInfo;
  }

  async update(id: string, dto: UpdatePersonalInfoDto) {
    await this.repo.update(id, dto);
    return this.repo.findOne({ where: { id } });
  }
}
