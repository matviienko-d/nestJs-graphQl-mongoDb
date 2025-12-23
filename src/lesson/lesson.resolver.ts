import { Args, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { AssignStudentsInput, CreateLessonInput, LessonType } from './lesson.type';
import { LessonService } from "./lesson.service";
import { Lesson } from "./lesson.entity";
import { StudentType } from '../student/student.type';
import { Student } from '../student/student.entity';
import { StudentService } from '../student/student.service';

@Resolver()
export class LessonResolver {
  constructor(
    private readonly lessonService: LessonService,
    private readonly studentService: StudentService
  ) {}
  @Query(() => LessonType)
  async lesson(@Args('id') id: string): Promise<Lesson> {
    return this.lessonService.getLessonById(id);
  }

  @Query(() => [LessonType])
  async allLessons(@Args('take') take?: number): Promise<Lesson[]> {
    return await this.lessonService.getAllLessons(take);
  }

  @Mutation(() => LessonType)
  async createLesson(
    @Args('createLessonInput') createLessonInput: CreateLessonInput,
  ): Promise<LessonType> {
    return await this.lessonService.createLesson(createLessonInput);
  }

  @Mutation(() => LessonType)
  async assignStudentsToLesson(@Args('assignStudentsInput') assignStudentsInput: AssignStudentsInput): Promise<Lesson> {
   return this.lessonService.assignStudentsToLesson(assignStudentsInput);
  }

  @ResolveField(() => [StudentType])
  async students(@Parent() lesson: Lesson): Promise<Student[]> {
    return this.studentService.getStudentsMany(lesson.students)
  }
}
