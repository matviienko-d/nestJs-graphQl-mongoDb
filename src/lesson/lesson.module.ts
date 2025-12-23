import { Module } from '@nestjs/common';
import { LessonResolver } from './lesson.resolver';
import { Lesson } from './lesson.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LessonService } from './lesson.service';
import { StudentService } from '../student/student.service';
import { StudentModule } from '../student/student.module';
import { Student } from '../student/student.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Lesson, Student]), StudentModule],
  providers: [LessonResolver, LessonService, StudentService],
})
export class LessonModule {}
