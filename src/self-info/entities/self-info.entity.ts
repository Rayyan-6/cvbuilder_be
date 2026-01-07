import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CV } from 'src/cv/entities/cv.entity';

@Entity('self_info')
export class SelfInfo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => CV, (cv) => cv.selfInfo, { onDelete: 'CASCADE' })
  @JoinColumn()
  cv: CV;

  @Column()
  name: string;

  @Column({ nullable: true })
  jobTitle: string;

  @Column({ nullable: true })
  city: string;

  @Column()
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  linkedin: string;
}