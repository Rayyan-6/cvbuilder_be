import { CV } from "src/cv/entities/cv.entity";
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('personal_info')
export class PersonalInfo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => CV, { onDelete: 'CASCADE' })
  @JoinColumn()
  cv: CV;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column({ nullable: true })
  phone: string;
}
