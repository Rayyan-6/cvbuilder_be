import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
} from 'typeorm';

@Entity('resumes')
@Unique(['userId'])
export class Resume {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', nullable: false})
  userId: string;

  @Column({ type: 'jsonb', nullable: true })
  personalInfo: {
    id: string,
    name: string;
    position: string;
    email: string;
    phone: string;
    address: string;
    driving_license: boolean;
    dob: string;
  };

  @Column({ type: 'jsonb', default: {} })
  sections: Record<string, Array<any>>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
