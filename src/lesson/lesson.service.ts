import { InjectRepository } from "@nestjs/typeorm";
import { Lesson } from "./lesson.entity";
import { Repository } from "typeorm";
import { AssignStudentsInput, CreateLessonInput } from './lesson.type';
import { v4 as uuidv4 } from 'uuid';
import { NotFoundException } from "@nestjs/common";
import { Student } from '../student/student.entity';
import { StudentService } from '../student/student.service';

export class LessonService {
    constructor(
        @InjectRepository(Lesson)
        private lessonRepository: Repository<Lesson>,
        private studentService: StudentService,
    ) {}

    async createLesson(createLessonInput: CreateLessonInput): Promise<Lesson> {
        const lesson = this.lessonRepository.create({ ...createLessonInput, id: uuidv4() });
        return this.lessonRepository.save(lesson);
    }
    
    async getLessonById(id: string): Promise<Lesson> {
        const lesson = await this.lessonRepository.findOne({ where: { id } });
        if (!lesson) {
            throw new NotFoundException('Lesson not found');
        }
        return lesson;
    }

    async getAllLessons(take: number | undefined): Promise<Lesson[]> {
        const lessons = await this.lessonRepository.find({take});

        if (!lessons?.length) {
            throw new NotFoundException('Lessons not found');
        }

        return lessons;
    }

    async assignStudentsToLesson({ lessonId, studentIds }: AssignStudentsInput): Promise<Lesson> {
        const lesson = await this.lessonRepository.findOne({ where: { id: lessonId } });
        if (!lesson) {
            throw new NotFoundException('Lesson not found');
        }

        const knownStudentIds = studentIds.filter((async studentId => {
            return await this.studentService.getStudentById(studentId);
        }));

        console.warn('knownStudentIds', knownStudentIds)

        lesson.students = [...new Set([...(lesson.students), ...studentIds])];

        return this.lessonRepository.save(lesson);
    }
}
