import { InjectRepository } from "@nestjs/typeorm";
import { Student } from "./student.entity";
import { In, Repository } from 'typeorm';
import { CreateStudentInput, StudentType } from './student.type';
import { v4 } from  'uuid'
import { FindManyOptions } from 'typeorm/find-options/FindManyOptions';
import { NotFoundException } from '@nestjs/common';

export class StudentService {
    constructor(
        @InjectRepository(Student)
        private studentRepository: Repository<Student>,
    ) {}

    async createStudent(createStudentInput: CreateStudentInput): Promise<Student> {
        const student = this.studentRepository.create({ ...createStudentInput, id: v4() });
        return this.studentRepository.save(student);
    }

    async getAllStudents(findArgs: FindManyOptions): Promise<[Student[], number]> {
        const students = await this.studentRepository.find(findArgs);
        console.log(findArgs);
        return this.studentRepository.findAndCount({take: findArgs.take, skip: 0});
    }

    async getStudentById(id: string): Promise<Student> {
        const student = await this.studentRepository.findOne({where: { id }});
        if (!student) {
            throw new NotFoundException(`Student with id ${id} not found`);
        }
        return student
    }

    async getStudentsMany(studentIds: string[]): Promise<Student[]> {
        const students = await this.studentRepository.findBy({ id: In(studentIds) });
        console.log(students);
        return this.studentRepository.findBy({ id: In(studentIds) })
    }
}

