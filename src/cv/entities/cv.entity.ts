import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { PersonalInfo } from 'src/personal Info/personalinfo.entity';
import { Experience } from 'src/experience/entities/experience.entity';
import { SelfInfo } from 'src/self-info/entities/self-info.entity';

@Entity('cvs')
export class CV {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, (user) => user.cv, { onDelete: 'CASCADE' })
  @JoinColumn()
  user: User;

   @OneToOne(() => PersonalInfo, (personalInfo) => personalInfo.cv, { cascade: true })
  personalInfo: PersonalInfo;

  @OneToMany(() => Experience, (experience) => experience.cv, { cascade: true })
experiences: Experience[];
@OneToOne(() => SelfInfo, (selfInfo) => selfInfo.cv, { cascade: true })
selfInfo: SelfInfo;

  @Column({ default: false })
  isPublished: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
