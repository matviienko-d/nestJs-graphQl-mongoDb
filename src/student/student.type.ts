import { Field, ID, InputType, ObjectType } from '@nestjs/graphql';
import { MinLength } from 'class-validator';

@ObjectType()
export class StudentType {
 @Field(() => String)
  name: string;

 @Field(() => String)
 id: string;

  @Field(() => String, { nullable: true })
  lastName?: string;
}

@ObjectType()
export class StudentsResponse {
  @Field(() => [StudentType])
  students: StudentType[];

  @Field(() => Number)
  count: number;
}

@InputType()
export class CreateStudentInput {
  @Field(() => String)
  @MinLength(1)
  name: string;

  @Field(() => String, { nullable: true })
  lastName?: string;
}
