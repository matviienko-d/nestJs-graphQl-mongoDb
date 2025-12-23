import { Field, ID, InputType, ObjectType } from "@nestjs/graphql";
import { MinLength, IsDateString, IsUUID, isUUID } from 'class-validator';
import { StudentType } from '../student/student.type';

@ObjectType()
export class LessonType {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  name: string;

  @Field(() => String)
  startDate: string;

  @Field(() => String)
  endDate: string;

  @Field(() => [String], { nullable: true })
  students: string[];
}

@InputType()
export class CreateLessonInput {
  @Field(() => String)
  @MinLength(1)
  name: string;

  @Field(() => String)
  @IsDateString()
  startDate: string;

  @Field(() => String)
  @IsDateString()
  endDate: string;

  @Field(() => [ID], { defaultValue: [] })
  students: string[];
}

@InputType()
export class AssignStudentsInput {
  @Field(() => ID)
  lessonId: string;

  @Field(() => [ID])
  studentIds: string[];
}
