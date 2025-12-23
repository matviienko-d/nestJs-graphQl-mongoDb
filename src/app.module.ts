import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { LessonModule } from './lesson/lesson.module';
import { StudentModule } from './student/student.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lesson } from './lesson/lesson.entity';
import { Student } from './student/student.entity';
import { DataSource } from 'typeorm';

const dataSource = new DataSource({
  type: 'mongodb',
  url: 'mongodb://localhost:27017/graphql',
  entities: [Lesson, Student],
  synchronize: true,
});

export default dataSource;

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mongodb',
      url: 'mongodb://localhost:27017/graphql',
      entities: [Lesson, Student],
      synchronize: true,
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
    driver: ApolloDriver,
    autoSchemaFile: true,
  }), LessonModule, StudentModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
