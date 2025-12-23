import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { StudentService } from "./student.service";
import { Student } from './student.entity';
import { CreateStudentInput, StudentType, StudentsResponse } from './student.type';
import { FindManyOptions } from 'typeorm/find-options/FindManyOptions';
import { GetAndCountInput } from '../config/inputs/getAndCount.input';

@Resolver()
export class StudentResolver {
  constructor(private readonly studentService: StudentService) {}

  @Mutation(() => StudentType)
  async createStudent(@Args('input') createStudentInput: CreateStudentInput): Promise<Student> {
    return this.studentService.createStudent(createStudentInput);
  }

  @Query(() => StudentsResponse)
  async studentsMany(@Args('studentCount') studentCountArgs: GetAndCountInput): Promise<StudentsResponse> {
    const [students, count] = await this.studentService.getAllStudents(studentCountArgs);
    return { students, count };
  }

  @Query(() => StudentType)
  async getStudentById(@Args('id') id: string): Promise<Student> {
    return this.studentService.getStudentById(id);
  }
}

