import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Experience } from './experience.entity';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Experience, (experience) => experience.projects, { onDelete: 'CASCADE' })
  experience: Experience;

  @Column()
  heading: string;

  @Column({ type: 'text', nullable: true })
  description: string;
}