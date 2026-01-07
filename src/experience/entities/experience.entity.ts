import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { CV } from 'src/cv/entities/cv.entity';
import { Project } from './project.entity';

@Entity('experiences')
export class Experience {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => CV, (cv) => cv.experiences, { onDelete: 'CASCADE' })
  cv: CV;

  @Column()
  company: string;

  @Column()
  jobTitle: string;

  @Column()
  startDate: string;

  @Column({ nullable: true })
  endDate: string;

  @Column({ default: false })
  isCurrent: boolean;

  @Column({ type: 'text', nullable: true })
  description: string;

  @OneToMany(() => Project, (project) => project.experience, { cascade: true, eager: true })
  projects: Project[];
}