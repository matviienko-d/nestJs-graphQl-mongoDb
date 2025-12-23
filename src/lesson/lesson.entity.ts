import { Column, Entity, ObjectIdColumn, PrimaryColumn } from "typeorm";
import { Student } from '../student/student.entity';

@Entity()
export class Lesson {
  @PrimaryColumn()
  _id: string;

  @ObjectIdColumn()
  id: string;

  @Column()
  name: string;

  @Column()
  startDate: string;

  @Column()
  endDate: string;

  @Column()
  students: string[]
}
