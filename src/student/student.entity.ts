import { Column, Entity, ObjectIdColumn, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  _id: string;

  @ObjectIdColumn()
  id: string

  @Column()
  name: string

  @Column({nullable: true})
  lastName: string
}
