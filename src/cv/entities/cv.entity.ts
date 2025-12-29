import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { PersonalInfo } from 'src/personal Info/personalinfo.entity';

@Entity('cvs')
export class CV {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, (user) => user.cv, { onDelete: 'CASCADE' })
  @JoinColumn()
  user: User;

   @OneToOne(() => PersonalInfo, (personalInfo) => personalInfo.cv, { cascade: true })
  personalInfo: PersonalInfo;

  @Column({ default: false })
  isPublished: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
