import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async create(CreateTaskDto: CreateTaskDto) {
    const nuovoTask = this.taskRepository.create({
      titolo: CreateTaskDto.titolo,
      user: { id: CreateTaskDto.userId },
    });
    return await this.taskRepository.save(nuovoTask);
  }

  findAll() {
    return this.taskRepository.find();
  }

  async completeTask(id: number) {
    const task = await this.taskRepository.findOneBy({ id });

    // Se il task non esiste, fermati e dillo chiaramente
    if (!task) {
      throw new NotFoundException(`Il task con ID ${id} non esiste!`);
    }

    task.completo = true;
    return await this.taskRepository.save(task);
  }

  async remove(id: number) {
    const result = await this.taskRepository.delete(id);

    // Se non ha cancellato nulla (affected === 0), vuol dire che l'ID non c'era
    if (result.affected === 0) {
      throw new NotFoundException(
        `Impossibile cancellare: task ${id} non trovato`,
      );
    }

    return { deleted: true };
  }
}
